import React from 'react';
import { ChevronLeft, Shield, Heart, Map } from 'lucide-react';

interface Props { onClose: () => void; }

const FEATURES = [
  { icon: '🗺️', text: '5 Ana Rota — 1945 km keşif güzergahı' },
  { icon: '📍', text: 'Canlı GPS takibi ve QR kiosk entegrasyonu' },
  { icon: '🆘', text: 'SOS acil durum — 3500 Hz dijital düdük & flaşör' },
  { icon: '🌦️', text: 'Meteoroloji erken uyarı sistemi' },
  { icon: '📵', text: 'Çevrimdışı saha modu (IndexedDB)' },
  { icon: '🏛️', text: 'Dijital pasaport & PDF başarı sertifikası' },
  { icon: '🔒', text: 'KVKK uyumlu şifreli tıbbi veri yönetimi' },
  { icon: '🛒', text: 'Sertifikalı yerel ekonomi pazar yeri' },
];

const TECH_STACK = [
  { name: 'React 18', role: 'UI Framework' },
  { name: 'TypeScript', role: 'Tip Güvenliği' },
  { name: 'Vite', role: 'Build Aracı' },
  { name: 'Tailwind CSS', role: 'Stil' },
  { name: 'Zustand', role: 'Global State' },
  { name: 'Leaflet', role: 'Harita Motoru' },
  { name: 'Dexie.js', role: 'IndexedDB / Offline' },
  { name: 'jsPDF', role: 'PDF Sertifika' },
  { name: 'jsQR', role: 'QR Kod Tarayıcı' },
  { name: 'Web Audio API', role: '3500 Hz Dijital Düdük' },
];

export const AboutAppModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6 text-center" style={{ background: 'linear-gradient(160deg, #1B4332 0%, #2d6a4f 100%)' }}>
        <div className="flex items-center gap-3 mb-5">
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ChevronLeft size={18} className="text-white" />
          </button>
          <span className="text-sm font-medium text-green-200">Uygulama Hakkında</span>
        </div>
        <div className="text-6xl mb-3">🏛️</div>
        <h1 className="text-2xl font-black text-white">Medeniyetler Rotası</h1>
        <p className="text-sm font-medium mt-1" style={{ color: '#D4A373' }}>Muğla · Türkiye</p>
        <div className="flex items-center justify-center gap-3 mt-4">
          <span className="px-3 py-1.5 rounded-full text-xs font-bold text-white bg-white/20">v1.0.0</span>
          <span className="px-3 py-1.5 rounded-full text-xs font-bold text-white bg-white/20">PWA</span>
          <span className="px-3 py-1.5 rounded-full text-xs font-bold text-white bg-white/20">Offline-First</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-8">
        {/* Mission */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-sm font-bold mb-2" style={{ color: '#111827' }}>🎯 Misyon</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Muğla bölgesindeki 5 ana rota üzerinde doğa sporcularına <strong>kesintisiz canlı takip</strong>,
            meteorolojik güvenlik, SOS acil durum, KVKK uyumlu tıbbi veri yönetimi ve
            yerel ekonomi entegrasyonu sağlayan mobil uygulama.
          </p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-sm font-bold mb-3" style={{ color: '#111827' }}>✨ Özellikler</p>
          <div className="space-y-2.5">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-lg shrink-0 leading-tight">{f.icon}</span>
                <p className="text-sm text-gray-600 leading-snug">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-sm font-bold mb-3" style={{ color: '#111827' }}>⚙️ Teknoloji Altyapısı</p>
          <div className="grid grid-cols-2 gap-2">
            {TECH_STACK.map(t => (
              <div key={t.name} className="bg-gray-50 rounded-xl p-2.5">
                <p className="text-xs font-bold" style={{ color: '#1B4332' }}>{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-sm font-bold" style={{ color: '#111827' }}>📜 Yasal</p>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Shield size={14} className="text-green-700 shrink-0 mt-0.5" />
            <p>KVKK 6698 sayılı kanun kapsamında kişisel veriler korunmaktadır. Tıbbi veriler yalnızca cihazınızda şifreli olarak saklanır.</p>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Heart size={14} className="text-red-500 shrink-0 mt-0.5" />
            <p>Muğla Büyükşehir Belediyesi — Medeniyetler Rotası Projesi desteğiyle geliştirilmiştir.</p>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Map size={14} className="text-blue-500 shrink-0 mt-0.5" />
            <p>Harita verileri © OpenStreetMap katkıcıları. Vektör karolar CC BY-SA lisansı ile kullanılmaktadır.</p>
          </div>
        </div>

        {/* Version info */}
        <div className="text-center space-y-1 pt-2 pb-4">
          <p className="text-xs text-gray-400">Sürüm 1.0.0 · Temmuz 2026</p>
          <p className="text-xs text-gray-300">Build: PWA · React 18 · TypeScript</p>
          <p className="text-xs font-medium" style={{ color: '#D4A373' }}>
            Doğal güzellikler. Antik miras. Eşsiz rotalar.
          </p>
        </div>
      </div>
    </div>
  );
};
