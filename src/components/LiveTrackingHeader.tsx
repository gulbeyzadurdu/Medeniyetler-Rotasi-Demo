import React, { useEffect, useState } from 'react';
import { X, Radio, Share2, Battery, Signal, Clock } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const pad = (n: number) => String(n).padStart(2, '0');

const formatElapsed = (secs: number) => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${pad(h)}h:${pad(m)}m:${pad(s)}s`;
};

export const LiveTrackingHeader: React.FC = () => {
  const { trackingSession, stopTracking, navigate } = useAppStore();
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!trackingSession?.isTrackingActive) return;
    const timer = setInterval(() => {
      useAppStore.getState().tickElapsed();
    }, 1000);
    return () => clearInterval(timer);
  }, [trackingSession?.isTrackingActive]);

  if (!trackingSession?.isTrackingActive) return null;

  const { elapsedSeconds, currentLocation, batteryLevel, networkStatus, routeName, sessionId } = trackingSession;
  const shareUrl = `https://rotalar.mugla.gov.tr/live?session=${sessionId}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'Canlı Konumum',
        text: `${routeName} rotasındayım, canlı takip için:`,
        url: shareUrl,
      });
    } else {
      setShowShare(true);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl).catch(() => { });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStop = () => {
    stopTracking();
    navigate('home');
  };

  const netColor =
    networkStatus === 'ONLINE' ? '#22C55E' :
    networkStatus === 'OFFLINE_READY' ? '#F59E0B' : '#EF4444';

  const batColor = batteryLevel > 50 ? '#22C55E' : batteryLevel > 20 ? '#F59E0B' : '#EF4444';

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-[2000] px-4 py-3 safe-area-top"
        style={{ background: '#1B4332' }}
      >
        <div className="flex items-center gap-3">
          {/* Live pulse */}
          <div className="blink-green shrink-0">
            <Radio size={16} className="text-green-400" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-green-400 uppercase tracking-wider">🟢 Canlı Takip Aktif</span>
              <span className="text-xs text-green-200 truncate">{routeName}</span>
            </div>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <div className="flex items-center gap-1">
                <Clock size={11} className="text-green-300" />
                <span className="text-xs font-mono text-white font-bold">{formatElapsed(elapsedSeconds)}</span>
              </div>
              {currentLocation.altitude !== null && (
                <span className="text-xs text-green-200">
                  ↑ {Math.round(currentLocation.altitude)}m
                </span>
              )}
              <div className="flex items-center gap-1">
                <Battery size={11} style={{ color: batColor }} />
                <span className="text-xs" style={{ color: batColor }}>{batteryLevel}%</span>
              </div>
              <div className="flex items-center gap-1">
                <Signal size={11} style={{ color: netColor }} />
                <span className="text-xs" style={{ color: netColor }}>
                  {networkStatus === 'ONLINE' ? 'Çevrimiçi' : networkStatus === 'OFFLINE_READY' ? 'Çevrimdışı' : 'Sinyal Yok'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleShare}
              className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
            >
              <Share2 size={15} className="text-white" />
            </button>
            <button
              onClick={handleStop}
              className="w-9 h-9 rounded-xl bg-red-500/80 flex items-center justify-center"
            >
              <X size={15} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShare && (
        <div className="fixed inset-0 z-[3000] flex items-end justify-center bg-black/50" onClick={() => setShowShare(false)}>
          <div className="bg-white w-full max-w-md rounded-t-3xl p-6 slide-up" onClick={e => e.stopPropagation()}>
            <h3 className="text-base font-bold mb-4">📍 Konum Linki Paylaş</h3>
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600 break-all mb-4 font-mono">
              {shareUrl}
            </div>
            <button
              onClick={handleCopy}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm min-h-[48px]"
              style={{ background: copied ? '#22C55E' : '#1B4332' }}
            >
              {copied ? '✓ Kopyalandı!' : 'Linki Kopyala'}
            </button>
          </div>
        </div>
      )}

      {/* Spacer to push content below the header */}
      <div style={{ height: 80 }} />
    </>
  );
};
