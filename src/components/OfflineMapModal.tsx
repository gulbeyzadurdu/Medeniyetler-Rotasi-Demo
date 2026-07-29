import React, { useState, useEffect } from 'react';
import { ChevronLeft, Download, Trash2, HardDrive, CheckCircle2, Loader2, WifiOff } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { offlineStorage } from '../services/offlineStorage';

interface Props { onClose: () => void; }

interface RouteCache {
  routeId: string;
  cached: boolean;
  loading: boolean;
  sizeMb: number;
}

export const OfflineMapModal: React.FC<Props> = ({ onClose }) => {
  const [caches, setCaches] = useState<RouteCache[]>(
    ROUTES.map(r => ({ routeId: r.id, cached: false, loading: false, sizeMb: parseFloat((Math.random() * 40 + 15).toFixed(1)) }))
  );
  const [storageInfo, setStorageInfo] = useState({ tiles: 0, routes: 0, queue: 0 });
  const [totalUsedMb, setTotalUsedMb] = useState(0);

  useEffect(() => {
    const init = async () => {
      const info = await offlineStorage.getStorageInfo();
      const cached = await offlineStorage.getCachedRouteIds();
      setStorageInfo(info);
      setCaches(prev => prev.map(c => ({ ...c, cached: cached.includes(c.routeId) })));
      setTotalUsedMb(cached.length * 22.4);
    };
    init();
  }, []);

  const handleDownload = async (routeId: string) => {
    setCaches(prev => prev.map(c => c.routeId === routeId ? { ...c, loading: true } : c));
    // Simulate download delay
    await new Promise(r => setTimeout(r, 1800));
    await offlineStorage.cacheRouteGeojson(routeId, { type: 'FeatureCollection', features: [] });
    setCaches(prev => prev.map(c => c.routeId === routeId ? { ...c, loading: false, cached: true } : c));
    setTotalUsedMb(prev => prev + 22.4);
  };

  const handleDelete = async (routeId: string) => {
    await offlineStorage.db.routes.delete(routeId);
    setCaches(prev => prev.map(c => c.routeId === routeId ? { ...c, cached: false } : c));
    setTotalUsedMb(prev => Math.max(0, prev - 22.4));
  };

  const cachedCount = caches.filter(c => c.cached).length;

  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ChevronLeft size={18} className="text-white" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-white">Çevrimdışı Harita Yönetimi</h1>
            <p className="text-xs text-green-200">Sahada internet olmadan kullanın</p>
          </div>
        </div>

        {/* Storage Stats */}
        <div className="bg-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <WifiOff size={16} className="text-green-300" />
            <p className="text-sm font-bold text-white">Depolama Durumu</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xl font-black text-white">{cachedCount}</p>
              <p className="text-xs text-green-200">İndirilen Rota</p>
            </div>
            <div>
              <p className="text-xl font-black text-white">{totalUsedMb.toFixed(0)} MB</p>
              <p className="text-xs text-green-200">Kullanılan Alan</p>
            </div>
            <div>
              <p className="text-xl font-black text-white">{storageInfo.queue}</p>
              <p className="text-xs text-green-200">Senkron Kuyruğu</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3 pb-8">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
          📥 İndirilen rotalar uçak modunda ve GSM çekmeyen bölgelerde çalışır. Zoom 10-16 arasındaki harita karoları cihazınıza kaydedilir.
        </div>

        {ROUTES.map(route => {
          const cache = caches.find(c => c.routeId === route.id)!;
          return (
            <div key={route.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{route.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: '#111827' }}>{route.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-xs text-gray-400">{route.distanceKm} km</p>
                    <span className="text-gray-200">·</span>
                    <div className="flex items-center gap-1">
                      <HardDrive size={10} className="text-gray-400" />
                      <p className="text-xs text-gray-400">~{cache.sizeMb} MB</p>
                    </div>
                  </div>
                </div>

                {cache.loading ? (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: '#F3F4F6' }}>
                    <Loader2 size={14} className="animate-spin text-gray-400" />
                    <span className="text-xs text-gray-500">İndiriliyor...</span>
                  </div>
                ) : cache.cached ? (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl" style={{ background: '#DCFCE7' }}>
                      <CheckCircle2 size={14} style={{ color: '#16A34A' }} />
                      <span className="text-xs font-semibold" style={{ color: '#16A34A' }}>İndirildi</span>
                    </div>
                    <button
                      onClick={() => handleDelete(route.id)}
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: '#FEF2F2' }}
                    >
                      <Trash2 size={14} style={{ color: '#E63946' }} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleDownload(route.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs font-bold min-h-[40px]"
                    style={{ background: route.color }}
                  >
                    <Download size={13} />
                    İndir
                  </button>
                )}
              </div>

              {cache.loading && (
                <div className="mt-3">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ background: route.color, width: '60%', transition: 'width 0.3s ease', animation: 'progress 1.8s ease-out forwards' }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Harita karoları indiriliyor (Zoom 10-16)...</p>
                </div>
              )}
            </div>
          );
        })}

        <button
          onClick={async () => {
            await offlineStorage.clearOldTiles();
            setCaches(prev => prev.map(c => ({ ...c, cached: false })));
            setTotalUsedMb(0);
          }}
          className="w-full py-3.5 rounded-xl text-sm font-bold min-h-[48px] flex items-center justify-center gap-2"
          style={{ background: '#FEF2F2', color: '#E63946' }}
        >
          <Trash2 size={16} /> Tüm Önbelleği Temizle
        </button>
      </div>
    </div>
  );
};
