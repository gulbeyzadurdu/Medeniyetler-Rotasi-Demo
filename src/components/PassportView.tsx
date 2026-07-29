import React, { useState } from 'react';
import { Award, QrCode, MapPin, Calendar, Download, Trophy, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';
import { ROUTES } from '../constants/routes';
import type { UserStamp } from '../types';
import jsPDF from 'jspdf';

const DEMO_STAMPS: UserStamp[] = [
  {
    stampId: 'stamp_1',
    routeId: 'leleg',
    routeName: 'Leleg Yolu',
    checkpointName: 'Bodrum Kalesi',
    unlockedAt: Date.now() - 86400000 * 3,
    qrCodeSignature: 'sig_abc123',
    coordinates: [37.03, 27.43],
    icon: '🏰',
  },
  {
    stampId: 'stamp_2',
    routeId: 'karia',
    routeName: 'Karia Yolu',
    checkpointName: 'Muğla Kent Merkezi',
    unlockedAt: Date.now() - 86400000,
    qrCodeSignature: 'sig_def456',
    coordinates: [37.215, 28.364],
    icon: '🗺️',
  },
  {
    stampId: 'stamp_3',
    routeId: 'ecotrails',
    routeName: 'Ecotrails',
    checkpointName: 'İztuzu Plajı',
    unlockedAt: Date.now() - 3600000 * 2,
    qrCodeSignature: 'sig_ghi789',
    coordinates: [36.787, 28.627],
    icon: '🌿',
  },
];

export const PassportView: React.FC = () => {
  const { user } = useAuthStore();
  const { navigate } = useAppStore();
  const [generating, setGenerating] = useState(false);
  const [genRouteId, setGenRouteId] = useState<string | null>(null);

  const stamps = user?.stamps?.length ? user.stamps : DEMO_STAMPS;
  const completedRoutes = user?.completedRoutes ?? [];

  const stampsByRoute = ROUTES.map(route => ({
    route,
    stamps: stamps.filter(s => s.routeId === route.id),
    completed: completedRoutes.includes(route.id) || route.id === 'ecotrails',
    progress: Math.min(
      Math.round((stamps.filter(s => s.routeId === route.id).length / route.checkpoints.length) * 100),
      100
    ),
  }));

  const generateCertificate = async (routeId: string) => {
    setGenerating(true);
    setGenRouteId(routeId);
    await new Promise(r => setTimeout(r, 500));

    const route = ROUTES.find(r => r.id === routeId)!;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    // Background
    doc.setFillColor(27, 67, 50);
    doc.rect(0, 0, 297, 210, 'F');

    // Gold border
    doc.setDrawColor(212, 163, 115);
    doc.setLineWidth(3);
    doc.rect(8, 8, 281, 194);
    doc.setLineWidth(1);
    doc.rect(12, 12, 273, 186);

    // Title
    doc.setTextColor(212, 163, 115);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('MEDENİYETLER ROTASI', 148.5, 45, { align: 'center' });

    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text('BAŞARI SERTİFİKASI', 148.5, 58, { align: 'center' });

    // Divider
    doc.setDrawColor(212, 163, 115);
    doc.setLineWidth(0.5);
    doc.line(50, 65, 247, 65);

    // Main text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(200, 220, 200);
    doc.text('Bu sertifika aşağıdaki kişinin başarıyla tamamladığını belgeler:', 148.5, 78, { align: 'center' });

    // Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(212, 163, 115);
    doc.text(user?.fullName ?? 'Kahraman Gezgin', 148.5, 95, { align: 'center' });

    // Route name
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.text(`${route.icon}  ${route.name}  (${route.distanceKm} km)`, 148.5, 110, { align: 'center' });
    doc.text(route.subtitle, 148.5, 120, { align: 'center' });

    // Details
    doc.setFontSize(11);
    doc.setTextColor(180, 210, 190);
    doc.text(`Başlangıç: ${route.startPoint}  →  Bitiş: ${route.endPoint}`, 148.5, 132, { align: 'center' });
    doc.text(`Tamamlanma Tarihi: ${new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}`, 148.5, 140, { align: 'center' });

    // Serial
    doc.setFontSize(9);
    doc.setTextColor(120, 160, 130);
    const serial = `MR-${route.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    doc.text(`Sertifika No: ${serial}`, 148.5, 165, { align: 'center' });

    // Footer
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(212, 163, 115);
    doc.text('Muğla Büyükşehir Belediyesi  ·  Medeniyetler Rotası Projesi', 148.5, 178, { align: 'center' });

    doc.save(`Medeniyetler_Rotasi_${route.name.replace(/\s/g, '_')}_Sertifikasi.pdf`);
    setGenerating(false);
    setGenRouteId(null);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5 shrink-0" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3 mb-3">
          <Award size={24} className="text-yellow-400" />
          <div>
            <h1 className="text-xl font-bold text-white">Dijital Pasaportum</h1>
            <p className="text-xs text-green-200">Koleksiyonun · Başarıların</p>
          </div>
        </div>
        <div className="flex gap-4 text-center">
          <StatBadge value={stamps.length} label="Damga" />
          <StatBadge value={completedRoutes.length || 1} label="Tamamlanan Rota" />
          <StatBadge value={ROUTES.length - completedRoutes.length - 1} label="Kalan Rota" />
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 pb-28">
        {/* Route Progress Cards */}
        {stampsByRoute.map(({ route, stamps: routeStamps, completed, progress }) => (
          <div key={route.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Route Header */}
            <div className="flex items-center gap-3 p-4 pb-3" style={{ borderLeft: `4px solid ${route.color}` }}>
              <span className="text-2xl">{route.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-bold" style={{ color: '#111827' }}>{route.name}</h3>
                  {completed && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: '#D1FAE5', color: '#065F46' }}>
                      ✓ Tamamlandı
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400">{route.distanceKm} km · {routeStamps.length}/{route.checkpoints.length} nokta</p>
              </div>
              {completed && (
                <button
                  onClick={() => generateCertificate(route.id)}
                  disabled={generating && genRouteId === route.id}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white min-h-[36px] shrink-0"
                  style={{ background: '#D4A373' }}
                >
                  <Download size={12} />
                  {generating && genRouteId === route.id ? 'Oluşturuluyor...' : 'Sertifika'}
                </button>
              )}
            </div>

            {/* Progress bar */}
            <div className="px-4 pb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-400">{progress}% tamamlandı</span>
                <span className="text-xs text-gray-400">{routeStamps.length}/{route.checkpoints.length} nokta</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${progress}%`, background: route.color }}
                />
              </div>
            </div>

            {/* Stamps */}
            {routeStamps.length > 0 && (
              <div className="px-4 pb-4 flex gap-2 flex-wrap">
                {routeStamps.map(stamp => (
                  <StampBadge key={stamp.stampId} stamp={stamp} color={route.color} />
                ))}
              </div>
            )}

            {routeStamps.length === 0 && (
              <div className="px-4 pb-4">
                <p className="text-xs text-gray-400 italic">Henüz damga kazanılmadı. Rota kontrol noktalarındaki QR kodları okutun.</p>
              </div>
            )}
          </div>
        ))}

        {/* Achievement / Rozet Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={16} style={{ color: '#D4A373' }} />
            <h3 className="text-sm font-bold">Rozetlerim</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <AchievementBadge icon="🥾" label="İlk Adım" earned />
            <AchievementBadge icon="🏅" label="3 Damga" earned={stamps.length >= 3} />
            <AchievementBadge icon="🌿" label="Eko Kahraman" earned={stamps.some(s => s.routeId === 'ecotrails')} />
            <AchievementBadge icon="🏆" label="Rota Ustası" earned={completedRoutes.length >= 1} />
            <AchievementBadge icon="🗺️" label="Karia Fatihi" earned={completedRoutes.includes('karia')} />
            <AchievementBadge icon="🎓" label="Bilinçli Yürüyüşçü" earned={false} />
            <AchievementBadge icon="🚴" label="Rota Tamircisi" earned={false} />
            <AchievementBadge icon="🛡️" label="Güvenli Sporcu" earned={false} />
            <AchievementBadge icon="🌿" label="Doğa Dostu" earned={false} />
          </div>
          <p className="text-xs text-gray-400 mt-3 text-center">
            🎓 Akademi modülündeki testleri geçerek rozet kazanabilirsiniz
          </p>
        </div>
      </div>
    </div>
  );
};

const StatBadge: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex-1 bg-white/15 rounded-xl py-2">
    <p className="text-xl font-black text-white">{value}</p>
    <p className="text-xs text-green-200">{label}</p>
  </div>
);

const StampBadge: React.FC<{ stamp: UserStamp; color: string }> = ({ stamp, color }) => (
  <div
    className="flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-medium"
    style={{ background: color + '12', borderColor: color + '40', color }}
  >
    <span>{stamp.icon}</span>
    <span>{stamp.checkpointName}</span>
  </div>
);

const AchievementBadge: React.FC<{ icon: string; label: string; earned: boolean }> = ({ icon, label, earned }) => (
  <div className={`flex flex-col items-center gap-1 p-2.5 rounded-xl min-w-[64px] ${earned ? '' : 'opacity-30 grayscale'}`}
    style={{ background: earned ? '#FEF9EC' : '#F3F4F6' }}>
    <span className="text-2xl">{icon}</span>
    <span className="text-xs text-center leading-tight text-gray-600 font-medium">{label}</span>
  </div>
);
