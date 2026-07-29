import React, { useState } from 'react';
import { MapPin, Clock, Ruler, ChevronRight, QrCode, Navigation, Mountain } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';
import { ROUTES } from '../constants/routes';
import { WeatherWidget } from './WeatherWidget';
import { QRScannerModal } from './QRScannerModal';
import { FieldRulesModal } from './FieldRulesModal';
import { EquipmentChecklist } from './EquipmentChecklist';
import { AcademyScreen } from './AcademyScreen';
import type { RouteData } from '../types';

const DIFF_LABELS: Record<string, { label: string; color: string }> = {
  easy: { label: 'Kolay', color: '#22C55E' },
  medium: { label: 'Orta', color: '#F59E0B' },
  hard: { label: 'Zor', color: '#F97316' },
  expert: { label: 'Uzman', color: '#E63946' },
};

export const HomeScreen: React.FC = () => {
  const { user } = useAuthStore();
  const { navigate, trackingSession } = useAppStore();
  const [showQR, setShowQR] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showAcademy, setShowAcademy] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'hiking' | 'cycling'>('all');
  const isGuest = user?.userId?.startsWith('guest_');

  const filteredRoutes = ROUTES.filter(r =>
    filterType === 'all' ? true : r.type.includes(filterType)
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar';

  return (
    <div className="min-h-screen pb-28" style={{ background: '#FCFDF9' }}>
      {/* Hero Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: 'linear-gradient(160deg, #1B4332 0%, #2d6a4f 100%)' }}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-green-200 text-sm">{greeting},</p>
            <h1 className="text-xl font-bold text-white mt-0.5">{user?.fullName ?? 'Gezgin'} 👋</h1>
            <p className="text-xs text-green-300 mt-1">Muğla · 5 Rota · 1945 km keşif seni bekliyor</p>
          </div>
          <button
            onClick={() => navigate('settings')}
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg"
          >
            {user?.fullName?.[0]?.toUpperCase() ?? '👤'}
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <QuickStat icon="🏆" value={user?.stamps?.length ?? 3} label="Damga" />
          <QuickStat icon="✅" value={user?.completedRoutes?.length ?? 1} label="Tamamlanan" />
          <QuickStat icon="📍" value={5} label="Toplam Rota" />
        </div>

        {/* QR / Start Tracking CTA */}
        <button
          onClick={() => isGuest ? navigate('auth') : setShowQR(true)}
          className="w-full flex items-center justify-between bg-white/15 rounded-2xl p-4 border border-white/20 active:scale-98 transition"
          style={{ opacity: isGuest ? 0.7 : 1 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <QrCode size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-sm">QR Kiosk ile Takip Başlat</p>
              <p className="text-green-200 text-xs">
                {isGuest ? '🔒 Giriş yapmanız gerekiyor' : 'Rota totemindeki kodu okut'}
              </p>
            </div>
          </div>
          <ChevronRight size={18} className="text-green-300" />
        </button>
      </div>

      <div className="px-5 py-4 space-y-5">
        {/* Weather */}
        <WeatherWidget />

        {/* Active Tracking Banner */}
        {trackingSession?.isTrackingActive && (
          <button
            onClick={() => navigate('map')}
            className="w-full flex items-center gap-3 p-4 rounded-2xl border-2 fade-in"
            style={{ background: '#F0FDF4', borderColor: '#1B4332' }}
          >
            <div className="w-3 h-3 bg-green-500 rounded-full blink-green" />
            <div className="flex-1 text-left">
              <p className="text-sm font-bold" style={{ color: '#1B4332' }}>
                🟢 Canlı Takip: {trackingSession.routeName}
              </p>
              <p className="text-xs text-green-600">Haritaya git →</p>
            </div>
            <Navigation size={18} style={{ color: '#1B4332' }} />
          </button>
        )}

        {/* Quick Access — New Modules */}
        <div className="grid grid-cols-3 gap-2">
          <QuickAccessCard icon="🌿" label="Saha Kuralları" color="#1B4332" onClick={() => setShowRules(true)} />
          <QuickAccessCard icon="🎒" label="Ekipman Rehberi" color="#D4A373" onClick={() => setShowChecklist(true)} />
          <QuickAccessCard icon="🎓" label="Akademi" color="#A855F7" onClick={() => setShowAcademy(true)} />
        </div>

        {/* Route Filter */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold" style={{ color: '#111827' }}>Rotalar</h2>
            <button onClick={() => navigate('routes')} className="text-xs font-medium" style={{ color: '#1B4332' }}>
              Tümünü Gör →
            </button>
          </div>
          <div className="flex gap-2 mb-3">
            {(['all', 'hiking', 'cycling'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                className="px-4 py-2 rounded-full text-xs font-semibold border transition min-h-[36px]"
                style={{
                  background: filterType === f ? '#1B4332' : '#fff',
                  color: filterType === f ? '#fff' : '#6B7280',
                  borderColor: filterType === f ? '#1B4332' : '#E5E7EB',
                }}
              >
                {f === 'all' ? '🗺️ Tümü' : f === 'hiking' ? '🥾 Yürüyüş' : '🚴 Bisiklet'}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredRoutes.map(route => (
              <RouteCard
                key={route.id}
                route={route}
                onClick={() => navigate('route_detail', route.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {showQR && <QRScannerModal onClose={() => setShowQR(false)} />}
      {showRules && <FieldRulesModal onClose={() => setShowRules(false)} />}
      {showChecklist && <EquipmentChecklist onClose={() => setShowChecklist(false)} />}
      {showAcademy && <AcademyScreen onClose={() => setShowAcademy(false)} />}
    </div>
  );
};

const RouteCard: React.FC<{ route: RouteData; onClick: () => void }> = ({ route, onClick }) => {
  const diff = DIFF_LABELS[route.difficulty];
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-left active:scale-98 transition"
    >
      <div className="h-1.5" style={{ background: route.color }} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl shrink-0">{route.icon}</span>
            <div className="min-w-0">
              <h3 className="font-bold text-sm truncate" style={{ color: '#111827' }}>{route.name}</h3>
              <p className="text-xs text-gray-400 truncate">{route.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: diff.color + '20', color: diff.color }}>
              {diff.label}
            </span>
            <ChevronRight size={14} className="text-gray-300" />
          </div>
        </div>

        <div className="flex gap-4 mt-3 flex-wrap">
          <InfoChip icon={<Ruler size={11} />} label={`${route.distanceKm} km`} />
          <InfoChip icon={<Clock size={11} />} label={`${route.estimatedDays} gün`} />
          <InfoChip icon={<MapPin size={11} />} label={`${route.checkpoints.length} kontrol noktası`} />
          <InfoChip
            icon={<Mountain size={11} />}
            label={route.type.map(t => t === 'hiking' ? '🥾 Yürüyüş' : '🚴 Bisiklet').join(' · ')}
          />
        </div>
      </div>
    </button>
  );
};

const QuickStat: React.FC<{ icon: string; value: number; label: string }> = ({ icon, value, label }) => (
  <div className="bg-white/10 rounded-xl p-3 text-center">
    <p className="text-lg">{icon}</p>
    <p className="text-base font-black text-white">{value}</p>
    <p className="text-xs text-green-200">{label}</p>
  </div>
);

const InfoChip: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex items-center gap-1 text-xs text-gray-500">
    <span className="text-gray-400">{icon}</span>
    {label}
  </div>
);

const QuickAccessCard: React.FC<{ icon: string; label: string; color: string; onClick: () => void }> = ({
  icon, label, color, onClick
}) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm min-h-[72px] transition active:scale-95"
  >
    <span className="text-2xl">{icon}</span>
    <span className="text-xs font-semibold text-center leading-tight" style={{ color }}>{label}</span>
  </button>
);
