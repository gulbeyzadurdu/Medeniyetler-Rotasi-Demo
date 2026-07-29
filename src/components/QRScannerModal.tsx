import React, { useRef, useEffect, useState } from 'react';
import { Camera, X, Flashlight, ScanLine } from 'lucide-react';
import jsQR from 'jsqr';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';
import { ROUTE_MAP } from '../constants/routes';
import type { RouteId } from '../types';

interface QRScannerModalProps {
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animRef = useRef<number | null>(null);

  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);

  const { canStartTracking, user } = useAuthStore();
  const { startTracking, navigate } = useAppStore();

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      // Önce arka kamerayla dene, desteklenmiyorsa varsayılan kameraya düş
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setScanning(true);
        scanFrame();
      }
    } catch {
      setError('Kamera erişimi sağlanamadı. Tarayıcı izinlerini kontrol edin.');
    }
  };

  const stopCamera = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
  };

  const scanFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code?.data) {
      handleQRResult(code.data);
      return;
    }

    animRef.current = requestAnimationFrame(scanFrame);
  };

  const handleQRResult = (data: string) => {
    setScanning(false);
    setResult(data);
    stopCamera();

    // Parse: medeniyetler://route/{routeId} or just routeId
    let routeId = data;
    if (data.startsWith('medeniyetler://route/')) {
      routeId = data.replace('medeniyetler://route/', '');
    }

    const route = ROUTE_MAP[routeId];
    if (route && canStartTracking() && user) {
      startTracking(routeId as RouteId, user.userId);
      setTimeout(() => {
        onClose();
        navigate('map');
      }, 1500);
    }
  };

  // Demo: simulate QR scan with route selection
  const handleDemoScan = (routeId: string) => {
    if (!canStartTracking()) {
      setError('Canlı takip için KVKK izinlerini tamamlamalısınız.');
      return;
    }
    if (!user) return;
    startTracking(routeId as RouteId, user.userId);
    onClose();
    navigate('map');
  };

  return (
    <div className="fixed inset-0 z-[4000] bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 absolute top-0 left-0 right-0 z-10">
        <div>
          <h2 className="text-white font-bold text-base">QR Kiosk Tarayıcı</h2>
          <p className="text-gray-400 text-xs">Rota başlangıç totemindeki QR kodu okutun</p>
        </div>
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <X size={20} className="text-white" />
        </button>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" muted playsInline />
        <canvas ref={canvasRef} className="hidden" />

        {/* Scan frame overlay */}
        {scanning && (
          <div className="relative z-10 w-64 h-64">
            <div className="absolute inset-0 border-2 border-white/30 rounded-2xl" />
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-400 rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-400 rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-400 rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-400 rounded-br-xl" />
            <div className="absolute inset-x-0 top-1/2 flex justify-center">
              <div className="w-full h-0.5 bg-green-400/60" style={{ animation: 'slideUpDown 2s ease-in-out infinite' }} />
            </div>
            <ScanLine size={32} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-green-400 opacity-60" />
          </div>
        )}

        {error && (
          <div className="absolute bottom-20 left-4 right-4 bg-red-900/90 rounded-xl p-3 z-10 text-center">
            <p className="text-white text-sm">{error}</p>
          </div>
        )}

        {result && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/60">
            <div className="bg-white rounded-2xl p-6 mx-6 text-center">
              <div className="text-4xl mb-2">✅</div>
              <p className="font-bold text-green-800">QR Okundu!</p>
              <p className="text-xs text-gray-500 mt-1">Takip başlatılıyor...</p>
            </div>
          </div>
        )}
      </div>

      {/* Demo Mode */}
      <div className="bg-gray-900 px-4 py-5 space-y-3">
        <p className="text-center text-xs text-gray-400">— Demo: Rota Seçerek Takip Başlat —</p>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(ROUTE_MAP).map(route => (
            <button
              key={route.id}
              onClick={() => handleDemoScan(route.id)}
              className="flex items-center gap-2 p-3 rounded-xl border border-white/10 min-h-[52px]"
              style={{ background: route.color + '20' }}
            >
              <span className="text-lg">{route.icon}</span>
              <span className="text-xs text-white font-medium text-left leading-tight">{route.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
