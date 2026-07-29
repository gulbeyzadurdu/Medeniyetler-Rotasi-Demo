import React, { useState } from 'react';
import { ChevronLeft, Bell, BellOff, AlertTriangle, CloudRain, Thermometer, Trophy, Radio } from 'lucide-react';

interface Props { onClose: () => void; }

interface NotifSetting {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  enabled: boolean;
  required?: boolean;
}

export const NotificationSettingsModal: React.FC<Props> = ({ onClose }) => {
  const [settings, setSettings] = useState<NotifSetting[]>([
    {
      id: 'weather_warn',
      icon: <AlertTriangle size={18} style={{ color: '#F4A261' }} />,
      title: 'Hava Durumu Uyarıları',
      desc: 'Yağış, fırtına ve aşırı sıcak uyarıları — her 15 dakikada kontrol',
      enabled: true,
      required: true,
    },
    {
      id: 'weather_rain',
      icon: <CloudRain size={18} style={{ color: '#3B82F6' }} />,
      title: 'Yağış Olasılığı Bildirimi',
      desc: 'Yağış ihtimali %70\'i aştığında bildirim gönderilir',
      enabled: true,
    },
    {
      id: 'heat',
      icon: <Thermometer size={18} style={{ color: '#E63946' }} />,
      title: 'Aşırı Sıcaklık Uyarısı',
      desc: 'Sıcaklık 35°C üzerine çıktığında su tüketim uyarısı',
      enabled: true,
    },
    {
      id: 'stamp',
      icon: <Trophy size={18} style={{ color: '#D4A373' }} />,
      title: 'Damga & Başarı Bildirimleri',
      desc: 'Kontrol noktası kazanıldığında ve rota tamamlandığında',
      enabled: true,
    },
    {
      id: 'sos_confirm',
      icon: <Radio size={18} style={{ color: '#E63946' }} />,
      title: 'SOS Onay Bildirimi',
      desc: 'SOS gönderildiğinde ve ekip yanıt verdiğinde bildirim',
      enabled: true,
      required: true,
    },
    {
      id: 'marketing',
      icon: <Bell size={18} style={{ color: '#2A9D8F' }} />,
      title: 'Etkinlik & Kampanya Bildirimleri',
      desc: 'Saha etkinlikleri, yeni rotalar ve yerel ekonomi fırsatları',
      enabled: false,
    },
  ]);

  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => {
    setSettings(prev => prev.map(s =>
      s.id === id && !s.required ? { ...s, enabled: !s.enabled } : s
    ));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => onClose(), 800);
  };

  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ChevronLeft size={18} className="text-white" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-white">Bildirim Ayarları</h1>
            <p className="text-xs text-green-200">Hangi bildirimleri almak istediğinizi seçin</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3 pb-28">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-800">
          🔒 <strong>Zorunlu</strong> işaretli bildirimler güvenliğiniz için kapatılamaz.
        </div>

        {settings.map(s => (
          <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: '#F9FAFB' }}>
                {s.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold" style={{ color: '#111827' }}>{s.title}</p>
                  {s.required && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                      style={{ background: '#FEF2F2', color: '#E63946' }}>Zorunlu</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{s.desc}</p>
              </div>
              <button
                onClick={() => toggle(s.id)}
                disabled={s.required}
                className="shrink-0 w-12 h-6 rounded-full relative transition-colors duration-200 ml-2 mt-1"
                style={{
                  background: s.enabled ? '#1B4332' : '#D1D5DB',
                  opacity: s.required ? 0.7 : 1,
                }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                  style={{ transform: s.enabled ? 'translateX(26px)' : 'translateX(2px)' }}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 pb-8 pt-3 bg-white border-t border-gray-100">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-xl text-white font-bold text-sm min-h-[52px] transition"
          style={{ background: saved ? '#22C55E' : '#1B4332' }}
        >
          {saved ? '✓ Kaydedildi!' : 'Ayarları Kaydet'}
        </button>
      </div>
    </div>
  );
};
