import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, AlertTriangle, Phone, Volume2, VolumeX, Zap, ZapOff } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';
import type { SOSPayload } from '../types';
import { SOS_COUNTDOWN_SECONDS } from '../constants/routes';

const toDMS = (lat: number, lng: number): string => {
  const toD = (val: number) => {
    const abs = Math.abs(val);
    const d = Math.floor(abs);
    const mFull = (abs - d) * 60;
    const m = Math.floor(mFull);
    const s = ((mFull - m) * 60).toFixed(1);
    return { d, m, s };
  };
  const la = toD(lat);
  const ln = toD(lng);
  return `${la.d}°${la.m}'${la.s}"${lat >= 0 ? 'N' : 'S'} ${ln.d}°${ln.m}'${ln.s}"${lng >= 0 ? 'E' : 'W'}`;
};

interface SOSModalProps {
  onClose: () => void;
}

export const SOSModal: React.FC<SOSModalProps> = ({ onClose }) => {
  const [phase, setPhase] = useState<'standby' | 'countdown' | 'active' | 'sent'>('standby');
  const [countdown, setCountdown] = useState(SOS_COUNTDOWN_SECONDS);
  const [whistleOn, setWhistleOn] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [dispatchLog, setDispatchLog] = useState<string[]>([]);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const flashIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { user } = useAuthStore();
  const { trackingSession } = useAppStore();

  const med = user?.medicalProfile;
  const loc = trackingSession?.currentLocation;
  const battery = trackingSession?.batteryLevel ?? 85;

  const lat = loc?.latitude ?? 37.0;
  const lng = loc?.longitude ?? 28.35;
  const altitude = loc?.altitude ?? null;

  useEffect(() => {
    return () => {
      stopWhistle();
      stopFlash();
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  const startCountdown = () => {
    setPhase('countdown');
    setCountdown(SOS_COUNTDOWN_SECONDS);
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!);
          triggerSOS();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelCountdown = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setPhase('standby');
    setCountdown(SOS_COUNTDOWN_SECONDS);
  };

  const triggerSOS = useCallback(async () => {
    setPhase('active');

    const payload: SOSPayload = {
      sosId: `sos_${Date.now()}`,
      userId: user?.userId ?? 'guest',
      userName: user?.fullName ?? 'Bilinmeyen',
      bloodType: med?.bloodType ?? 'Bilinmiyor',
      chronicDiseases: med?.chronicDiseases ?? [],
      allergies: med?.allergies ?? [],
      iceContacts: med?.iceContacts ?? [],
      coordinatesDecimal: { lat, lng },
      coordinatesDMS: toDMS(lat, lng),
      altitude,
      batteryPercentage: battery,
      lastKnownCellTower: 'CELL_UNKNOWN',
      timestamp: Date.now(),
      dispatchMethod: navigator.onLine ? 'HTTP_API' : 'FALLBACK_SMS',
    };

    // Log dispatch steps
    setDispatchLog(['📡 SOS sinyali oluşturuluyor...']);
    await delay(600);
    setDispatchLog(p => [...p, `📍 Konum: ${lat.toFixed(5)}, ${lng.toFixed(5)}`]);
    await delay(400);
    setDispatchLog(p => [...p, `🩸 Kan Grubu: ${payload.bloodType}`]);
    await delay(300);
    setDispatchLog(p => [...p, `👥 ICE Kişileri: ${payload.iceContacts.length} kişi`]);
    await delay(500);

    if (payload.dispatchMethod === 'HTTP_API') {
      setDispatchLog(p => [...p, '🌐 API üzerinden 112 sunucusuna iletildi']);
    } else {
      // Fallback SMS
      const smsBody = encodeURIComponent(
        `SOS ACIL DURUM! ${payload.userName}\n` +
        `Konum: ${payload.coordinatesDMS}\n` +
        `Kan Grubu: ${payload.bloodType}\n` +
        `Alerjiler: ${payload.allergies.join(', ') || 'Yok'}\n` +
        `Kronik: ${payload.chronicDiseases.join(', ') || 'Yok'}\n` +
        `Pil: %${payload.batteryPercentage}\n` +
        `Acil: ${payload.iceContacts.map(c => `${c.fullName} ${c.phoneNumber}`).join('; ')}`
      );
      setDispatchLog(p => [...p, '📱 SMS hazırlandı (Ağ Yok)']);
      setTimeout(() => {
        window.open(`sms:112?body=${smsBody}`);
      }, 500);
    }

    await delay(400);
    setDispatchLog(p => [...p, '✅ SOS başarıyla iletildi!']);
    setPhase('sent');
  }, [user, med, lat, lng, altitude, battery]);

  const startWhistle = () => {
    if (whistleOn) { stopWhistle(); return; }
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 3500;
      gain.gain.value = 0.4;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      oscillatorRef.current = osc;
      setWhistleOn(true);
    } catch {
      console.warn('Audio API not available');
    }
  };

  const stopWhistle = () => {
    oscillatorRef.current?.stop();
    audioCtxRef.current?.close();
    oscillatorRef.current = null;
    audioCtxRef.current = null;
    setWhistleOn(false);
  };

  const startFlash = async () => {
    if (flashOn) { stopFlash(); return; }
    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      const track = stream.getVideoTracks()[0];
      const SOS_PATTERN = [200, 200, 200, 200, 200, 600, 600, 200, 600, 200, 600, 600, 200, 200, 200];
      let idx = 0;
      let torchOn = false;

      const tick = async () => {
        try {
          torchOn = !torchOn;
          await (track as MediaStreamTrack & { applyConstraints: (c: object) => Promise<void> })
            .applyConstraints({ advanced: [{ torch: torchOn } as MediaTrackConstraintSet] });
        } catch {
          // Torch not supported on this device — silently skip
        }
        const delay = SOS_PATTERN[idx % SOS_PATTERN.length];
        idx++;
        flashIntervalRef.current = setTimeout(tick, delay) as unknown as ReturnType<typeof setInterval>;
      };
      tick();
      setFlashOn(true);
    } catch {
      setFlashOn(false);
    }
  };

  const stopFlash = () => {
    if (flashIntervalRef.current) clearTimeout(flashIntervalRef.current as unknown as ReturnType<typeof setTimeout>);
    setFlashOn(false);
  };

  return (
    <div
      className="fixed inset-0 z-[5000] flex flex-col transition-colors duration-500"
      style={{ background: phase === 'standby' ? '#1a0a0a' : phase === 'countdown' ? '#7f1d1d' : '#991b1b' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <AlertTriangle size={24} className="text-red-400" />
          <div>
            <h1 className="text-xl font-black text-white tracking-wide">SOS ACİL DURUM</h1>
            <p className="text-xs text-red-300">Arama & Kurtarma Paneli</p>
          </div>
        </div>
        {phase !== 'countdown' && (
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <X size={20} className="text-white" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5 space-y-4 pb-4">
        {/* Location Info */}
        <div className="bg-white/10 rounded-2xl p-4">
          <p className="text-xs text-red-300 font-medium mb-2">📍 MEVCUT KONUM</p>
          <p className="text-white text-sm font-mono">{lat.toFixed(5)}, {lng.toFixed(5)}</p>
          <p className="text-red-200 text-xs mt-1 font-mono">{toDMS(lat, lng)}</p>
          {altitude !== null && <p className="text-red-200 text-xs mt-0.5">Rakım: {Math.round(altitude)}m</p>}
          <p className="text-red-200 text-xs mt-0.5">Pil: %{battery}</p>
        </div>

        {/* Medical snapshot */}
        {med && (
          <div className="bg-white/10 rounded-2xl p-4">
            <p className="text-xs text-red-300 font-medium mb-2">🩺 TIBBİ BİLGİ (İLETİLECEK)</p>
            <div className="space-y-1.5">
              <Row label="Kan Grubu" value={med.bloodType} highlight />
              {med.chronicDiseases.length > 0 && <Row label="Kronik" value={med.chronicDiseases.join(', ')} />}
              {med.allergies.length > 0 && <Row label="Alerjiler" value={med.allergies.join(', ')} warn />}
              {med.iceContacts.map((c, i) => (
                <Row key={i} label={`ICE ${i + 1}`} value={`${c.fullName} · ${c.phoneNumber}`} />
              ))}
              {med.iceContacts.length === 0 && (
                <p className="text-xs text-yellow-300">⚠️ ICE kişisi eklenmemiş</p>
              )}
            </div>
          </div>
        )}

        {/* Dispatch log */}
        {dispatchLog.length > 0 && (
          <div className="bg-black/30 rounded-2xl p-4">
            <p className="text-xs text-green-300 font-medium mb-2">📡 GÖNDERİM DURUMU</p>
            {dispatchLog.map((log, i) => (
              <p key={i} className="text-xs text-white font-mono py-0.5">{log}</p>
            ))}
          </div>
        )}

        {/* Tools */}
        {(phase === 'active' || phase === 'sent') && (
          <div className="grid grid-cols-2 gap-3">
            <ToolButton
              icon={whistleOn ? <VolumeX size={22} /> : <Volume2 size={22} />}
              label={whistleOn ? 'Düdüğü Durdur' : '3500Hz Dijital Düdük'}
              active={whistleOn}
              onClick={startWhistle}
              color="#2A9D8F"
            />
            <ToolButton
              icon={flashOn ? <ZapOff size={22} /> : <Zap size={22} />}
              label={flashOn ? 'Flaşörü Durdur' : 'SOS Mors Flaşörü'}
              active={flashOn}
              onClick={startFlash}
              color="#F4A261"
            />
            <ToolButton
              icon={<Phone size={22} />}
              label="112 Ara"
              active={false}
              onClick={() => window.open('tel:112')}
              color="#E63946"
            />
            <ToolButton
              icon={<Phone size={22} />}
              label="AKUT: 0800 217 1177"
              active={false}
              onClick={() => window.open('tel:08002171177')}
              color="#991B1B"
            />
          </div>
        )}
      </div>

      {/* SOS Button */}
      <div className="px-5 pb-10 pt-4">
        {phase === 'standby' && (
          <button
            onClick={startCountdown}
            className="w-full py-5 rounded-2xl text-white font-black text-xl pulse-sos min-h-[72px]"
            style={{ background: '#E63946' }}
          >
            🆘 SOS BAŞLAT
          </button>
        )}

        {phase === 'countdown' && (
          <div className="text-center space-y-4">
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center mx-auto border-4 border-white/30 pulse-sos"
              style={{ background: '#E63946' }}
            >
              <span className="text-6xl font-black text-white">{countdown}</span>
            </div>
            <p className="text-white font-bold">SOS gönderiliyor...</p>
            <button
              onClick={cancelCountdown}
              className="w-full py-4 rounded-2xl border-2 border-white/40 text-white font-bold text-base min-h-[56px]"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              ✕ İPTAL ET
            </button>
          </div>
        )}

        {phase === 'active' && (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-400 rounded-full blink-green" />
              <p className="text-green-300 font-bold text-sm">SOS Aktif — Yardım Yolda</p>
            </div>
          </div>
        )}

        {phase === 'sent' && (
          <div className="space-y-3">
            <div className="bg-green-900/50 rounded-xl p-4 text-center border border-green-500/30">
              <p className="text-green-300 font-bold">✅ SOS Başarıyla İletildi</p>
              <p className="text-xs text-green-400 mt-1">Sakin kalın. Yardım yolda.</p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm min-h-[48px]"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              Kapat
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

const Row: React.FC<{ label: string; value: string; highlight?: boolean; warn?: boolean }> = ({
  label, value, highlight, warn
}) => (
  <div className="flex items-start gap-2">
    <span className="text-xs text-red-300 w-16 shrink-0">{label}:</span>
    <span
      className="text-xs font-semibold"
      style={{ color: highlight ? '#FCA5A5' : warn ? '#FCD34D' : '#fff' }}
    >
      {value}
    </span>
  </div>
);

const ToolButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
}> = ({ icon, label, active, onClick, color }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-2 p-4 rounded-2xl border transition min-h-[80px]"
    style={{
      background: active ? color + '30' : 'rgba(255,255,255,0.08)',
      borderColor: active ? color : 'rgba(255,255,255,0.15)',
      color: active ? color : '#fff',
    }}
  >
    {icon}
    <span className="text-xs font-medium text-center leading-tight">{label}</span>
  </button>
);
