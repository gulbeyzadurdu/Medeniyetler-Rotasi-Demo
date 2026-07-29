import React, { useState } from 'react';
import { ChevronLeft, MapPin, Clock, Ruler, Info, Navigation } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';
import { ROUTE_MAP } from '../constants/routes';
import { QRScannerModal } from './QRScannerModal';
import { FieldRulesModal } from './FieldRulesModal';
import { EquipmentChecklist } from './EquipmentChecklist';
import type { RouteId } from '../types';

const DIFF_LABELS: Record<string, { label: string; color: string }> = {
  easy: { label: 'Kolay', color: '#22C55E' },
  medium: { label: 'Orta', color: '#F59E0B' },
  hard: { label: 'Zor', color: '#F97316' },
  expert: { label: 'Uzman', color: '#E63946' },
};

export const RouteDetailScreen: React.FC = () => {
  const { selectedRouteId, navigate, startTracking } = useAppStore();
  const { user, canStartTracking } = useAuthStore();
  const [showQR, setShowQR] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);

  const route = selectedRouteId ? ROUTE_MAP[selectedRouteId] : null;
  if (!route) return null;

  const diff = DIFF_LABELS[route.difficulty];
  const canTrack = canStartTracking();

  const handleStartTracking = () => {
    if (!canTrack) {
      navigate('kvkk');
      return;
    }
    if (user) {
      startTracking(route.id as RouteId, user.userId);
      navigate('map');
    }
  };

  return (
    <div className="min-h-screen pb-24" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6 relative" style={{ background: `linear-gradient(160deg, ${route.color}dd 0%, ${route.color}99 100%)` }}>
        <button onClick={() => navigate('routes')} className="mb-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div className="text-5xl mb-3">{route.icon}</div>
        <h1 className="text-2xl font-black text-white">{route.name}</h1>
        <p className="text-sm text-white/80 mt-1">{route.subtitle}</p>

        <div className="flex gap-3 mt-4 flex-wrap">
          <Chip label={`${route.distanceKm} km`} icon={<Ruler size={12} />} />
          <Chip label={`${route.estimatedDays} gün`} icon={<Clock size={12} />} />
          <Chip label={diff.label} color={diff.color} />
          {route.type.map(t => <Chip key={t} label={t === 'hiking' ? '🥾 Yürüyüş' : '🚴 Bisiklet'} />)}
        </div>
      </div>

      <div className="px-5 py-5 space-y-4">
        {/* Description */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-2">
            <Info size={16} style={{ color: route.color }} />
            <h3 className="text-sm font-bold">Hakkında</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{route.description}</p>
        </div>

        {/* Route Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="text-sm font-bold mb-3">📍 Rota Bilgisi</h3>
          <div className="grid grid-cols-2 gap-3">
            <InfoRow icon="🚀" label="Başlangıç" value={route.startPoint} />
            <InfoRow icon="🏁" label="Bitiş" value={route.endPoint} />
            <InfoRow icon="📌" label="Kontrol Noktası" value={`${route.checkpoints.length} nokta`} />
            <InfoRow icon="📅" label="Tahmini Süre" value={`${route.estimatedDays} gün`} />
          </div>
        </div>

        {/* Highlights */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="text-sm font-bold mb-3">⭐ Öne Çıkan Noktalar</h3>
          <div className="space-y-2">
            {route.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: route.color }} />
                <span className="text-sm text-gray-700">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            onClick={() => setShowRules(true)}
            className="flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold min-h-[48px]"
            style={{ borderColor: '#1B4332', color: '#1B4332', background: '#F0FDF4' }}
          >
            🌿 Saha Kuralları
          </button>
          <button
            onClick={() => setShowChecklist(true)}
            className="flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold min-h-[48px]"
            style={{ borderColor: '#D4A373', color: '#92400E', background: '#FFFBF5' }}
          >
            🎒 Ekipman Listesi
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="text-sm font-bold mb-3">🗺️ Kontrol Noktaları</h3>
          <div className="space-y-3">
            {route.checkpoints.map((cp, i) => (
              <div key={cp.id} className="flex items-start gap-3">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: route.color }}
                >
                  {cp.order}
                </div>
                <div className="flex-1 pt-0.5">
                  <p className="text-sm font-semibold">{cp.name}</p>
                  <p className="text-xs text-gray-400">{cp.coordinates[0].toFixed(4)}°N, {cp.coordinates[1].toFixed(4)}°E</p>
                </div>
                {i < route.checkpoints.length - 1 && (
                  <div className="absolute ml-3.5 mt-7 w-px h-5" style={{ background: route.color + '40' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="fixed bottom-20 left-0 right-0 px-5 pb-4 pt-2 bg-white/90 backdrop-blur border-t border-gray-100">
        <div className="flex gap-3">
          <button
            onClick={() => navigate('map', route.id)}
            className="flex-1 py-3.5 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-2 min-h-[48px]"
            style={{ borderColor: route.color, color: route.color }}
          >
            <MapPin size={16} />
            Haritada Gör
          </button>
          <button
            onClick={handleStartTracking}
            className="flex-1 py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 min-h-[48px]"
            style={{ background: canTrack ? route.color : '#9CA3AF' }}
          >
            <Navigation size={16} />
            {canTrack ? 'Takibi Başlat' : 'İzin Gerekli'}
          </button>
        </div>
        {!canTrack && (
          <p className="text-xs text-center text-gray-400 mt-2">
            Canlı takip için KVKK izinlerini tamamlayın →
          </p>
        )}
      </div>

      {showQR && <QRScannerModal onClose={() => setShowQR(false)} />}
      {showRules && <FieldRulesModal routeId={route.id} onClose={() => setShowRules(false)} />}
      {showChecklist && (
        <EquipmentChecklist
          routeType={route.type.includes('cycling') ? 'cycling' : 'hiking'}
          onClose={() => setShowChecklist(false)}
        />
      )}
    </div>
  );
};

const Chip: React.FC<{ label: string; icon?: React.ReactNode; color?: string }> = ({ label, icon, color }) => (
  <div className="flex items-center gap-1.5 bg-white/25 rounded-full px-3 py-1.5">
    {icon && <span className="text-white/80">{icon}</span>}
    <span className="text-xs text-white font-medium" style={color ? { color } : {}}>{label}</span>
  </div>
);

const InfoRow: React.FC<{ icon: string; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-gray-50 rounded-xl p-3">
    <p className="text-xs text-gray-400 mb-0.5">{icon} {label}</p>
    <p className="text-sm font-semibold" style={{ color: '#111827' }}>{value}</p>
  </div>
);
