import React, { useEffect, useState } from 'react';
import { Home, Map, AlertTriangle, Award, ShoppingBag, ChevronLeft, WifiOff, Lock } from 'lucide-react';
import { useAppStore } from './store/useAppStore';
import { useAuthStore } from './store/useAuthStore';

// Screens
import { AuthModal } from './components/AuthModal';
import { KVKKConsentModal } from './components/KVKKConsentModal';
import { MedicalProfileForm } from './components/MedicalProfileForm';
import { HomeScreen } from './components/HomeScreen';
import { MapEngine } from './components/MapEngine';
import { RouteDetailScreen } from './components/RouteDetailScreen';
import { SOSModal } from './components/SOSModal';
import { PassportView } from './components/PassportView';
import { MarketplaceScreen } from './components/MarketplaceScreen';
import { LiveTrackingHeader } from './components/LiveTrackingHeader';
import { OfflineMapModal } from './components/OfflineMapModal';
import { NotificationSettingsModal } from './components/NotificationSettingsModal';
import { AboutAppModal } from './components/AboutAppModal';

// Routes list screen (inline lightweight component)
import { ROUTES } from './constants/routes';

const SplashScreen: React.FC = () => (
  <div className="min-h-screen flex flex-col items-center justify-center"
    style={{ background: 'linear-gradient(160deg, #1B4332 0%, #2d6a4f 50%, #1a3a2a 100%)' }}>
    <div className="text-7xl mb-6 animate-bounce">🏛️</div>
    <h1 className="text-4xl font-black text-white tracking-wide">MEDENİYETLER</h1>
    <h2 className="text-2xl font-bold text-yellow-400 tracking-widest mt-1">ROTASI</h2>
    <p className="text-green-300 text-sm mt-3">Muğla · Türkiye</p>
    <div className="mt-10 flex gap-1.5">
      {[0, 1, 2].map(i => (
        <div key={i} className="w-2 h-2 rounded-full bg-white/40 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </div>
  </div>
);

const SettingsScreen: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { navigate } = useAppStore();
  const [showOffline, setShowOffline] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="min-h-screen pb-24" style={{ background: '#FCFDF9' }}>
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold text-white">
            {user?.fullName?.[0]?.toUpperCase() ?? '👤'}
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">{user?.fullName}</h1>
            <p className="text-xs text-green-200">{user?.email ?? user?.phoneNumber ?? 'Misafir Kullanıcı'}</p>
          </div>
        </div>
      </div>
      <div className="px-5 py-5 space-y-3">
        <SettingItem icon="🩺" label="Tıbbi Profilim" onClick={() => navigate('medical')} />
        <SettingItem icon="🔒" label="KVKK & Gizlilik Ayarları" onClick={() => navigate('kvkk')} />
        <SettingItem icon="📵" label="Çevrimdışı Harita Yönetimi" onClick={() => setShowOffline(true)} />
        <SettingItem icon="🔔" label="Bildirim Ayarları" onClick={() => setShowNotif(true)} />
        <SettingItem icon="ℹ️" label="Uygulama Hakkında v1.0.0" onClick={() => setShowAbout(true)} />
        <button
          onClick={() => { logout(); navigate('auth'); }}
          className="w-full py-3.5 rounded-xl font-bold text-sm min-h-[48px] mt-4"
          style={{ background: '#FEF2F2', color: '#E63946' }}
        >
          Çıkış Yap
        </button>
      </div>

      {showOffline && <OfflineMapModal onClose={() => setShowOffline(false)} />}
      {showNotif && <NotificationSettingsModal onClose={() => setShowNotif(false)} />}
      {showAbout && <AboutAppModal onClose={() => setShowAbout(false)} />}
    </div>
  );
};

const SettingItem: React.FC<{ icon: string; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="w-full bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-3 text-left min-h-[52px]">
    <span className="text-xl">{icon}</span>
    <span className="flex-1 text-sm font-medium" style={{ color: '#111827' }}>{label}</span>
    <ChevronLeft size={16} className="text-gray-300 rotate-180" />
  </button>
);

const RoutesListScreen: React.FC = () => {
  const { navigate } = useAppStore();
  return (
    <div className="min-h-screen pb-24" style={{ background: '#FCFDF9' }}>
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <h1 className="text-xl font-bold text-white">🗺️ Tüm Rotalar</h1>
        <p className="text-xs text-green-200 mt-1">Muğla bölgesindeki 5 ana güzergah</p>
      </div>
      <div className="px-5 py-4 space-y-3">
        {ROUTES.map(route => (
          <button
            key={route.id}
            onClick={() => navigate('route_detail', route.id)}
            className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 text-left min-h-[72px]"
            style={{ borderLeft: `4px solid ${route.color}` }}
          >
            <span className="text-3xl">{route.icon}</span>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm" style={{ color: '#111827' }}>{route.name}</h3>
              <p className="text-xs text-gray-400 truncate">{route.subtitle}</p>
              <div className="flex gap-3 mt-1">
                <span className="text-xs text-gray-500">{route.distanceKm} km</span>
                <span className="text-xs text-gray-500">{route.estimatedDays} gün</span>
              </div>
            </div>
            <ChevronLeft size={16} className="text-gray-300 rotate-180 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

const MapScreen: React.FC = () => {
  const { selectedRouteId } = useAppStore();
  return (
    <div style={{ height: '100vh', paddingBottom: 80 }}>
      <MapEngine selectedRouteId={selectedRouteId} fullscreen />
    </div>
  );
};

// Guest Guard — misafir kullanıcıları kısıtlı ekranlardan yönlendirir
const GuestGuard: React.FC<{ children: React.ReactNode; feature: string }> = ({ children, feature }) => {
  const { authMethod } = useAuthStore();
  const { navigate } = useAppStore();

  if (authMethod === 'GUEST') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-24"
        style={{ background: '#FCFDF9' }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
          style={{ background: '#FEF2F2' }}>
          <Lock size={36} style={{ color: '#E63946' }} />
        </div>
        <h2 className="text-xl font-black text-center mb-2" style={{ color: '#111827' }}>
          Bu Özellik Kısıtlı
        </h2>
        <p className="text-sm text-gray-500 text-center mb-2 leading-relaxed">
          <span className="font-semibold" style={{ color: '#E63946' }}>{feature}</span> özelliğini
          kullanabilmek için hesap oluşturmanız gerekmektedir.
        </p>
        <p className="text-xs text-gray-400 text-center mb-8">
          Misafir modunda yalnızca harita ve rota görüntüleme kullanılabilir.
        </p>
        <button
          onClick={() => navigate('auth')}
          className="w-full max-w-xs py-4 rounded-xl text-white font-bold text-sm min-h-[52px]"
          style={{ background: '#1B4332' }}
        >
          Hesap Oluştur / Giriş Yap
        </button>
        <button
          onClick={() => navigate('home')}
          className="mt-3 text-sm font-medium"
          style={{ color: '#9CA3AF' }}
        >
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return <>{children}</>;
};
const TABS = [
  { id: 'home', label: 'Ana Sayfa', icon: Home },
  { id: 'map', label: 'Harita', icon: Map },
  { id: 'sos', label: 'Acil Durum', icon: AlertTriangle },
  { id: 'passport', label: 'Pasaport', icon: Award },
  { id: 'market', label: 'Pazar', icon: ShoppingBag },
] as const;

const BottomNav: React.FC<{ onSOS: () => void }> = ({ onSOS }) => {
  const { activeTab, setActiveTab, navigate } = useAppStore();
  const { authMethod } = useAuthStore();
  const isGuest = authMethod === 'GUEST';

  const handleTab = (id: typeof TABS[number]['id']) => {
    if (id === 'sos') {
      if (isGuest) { navigate('sos'); return; } // GuestGuard içinde gösterilecek
      onSOS();
      return;
    }
    setActiveTab(id);
    if (id === 'home') navigate('home');
    else if (id === 'map') navigate('map');
    else if (id === 'passport') navigate('passport');
    else if (id === 'market') navigate('marketplace');
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[1500] flex items-center justify-around px-2 pb-2 pt-2 bg-white border-t border-gray-100 shadow-2xl"
      style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const isSOS = id === 'sos';
        const isActive = activeTab === id;
        const isRestricted = isGuest && (id === 'sos' || id === 'passport');
        return (
          <button
            key={id}
            onClick={() => handleTab(id)}
            className={`flex flex-col items-center justify-center gap-1 min-w-[48px] min-h-[48px] rounded-xl transition ${isSOS ? 'mb-2' : ''}`}
            style={{
              background: isSOS ? '#E63946' : isActive ? '#1B433210' : 'transparent',
              transform: isSOS ? 'scale(1.15)' : 'scale(1)',
              opacity: isRestricted ? 0.5 : 1,
            }}
          >
            <div className="relative">
              <Icon
                size={isSOS ? 22 : 20}
                style={{ color: isSOS ? '#fff' : isActive ? '#1B4332' : '#9CA3AF' }}
              />
              {isRestricted && (
                <div className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                  style={{ background: '#E63946' }}>
                  <Lock size={7} className="text-white" />
                </div>
              )}
            </div>
            <span
              className="text-[9px] font-semibold leading-none"
              style={{ color: isSOS ? '#fff' : isActive ? '#1B4332' : '#9CA3AF' }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default function App() {
  const { currentScreen, navigate, trackingSession } = useAppStore();
  const { isAuthenticated, authMethod } = useAuthStore();
  const [showSOS, setShowSOS] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Splash → Auth routing
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        navigate(isAuthenticated ? 'home' : 'auth');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen, isAuthenticated]);

  // Network status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const showBottomNav = !['splash', 'auth', 'kvkk', 'medical'].includes(currentScreen);
  const showTrackingHeader = !!trackingSession?.isTrackingActive && showBottomNav;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'auth': return <AuthModal />;
      case 'kvkk': return <KVKKConsentModal />;
      case 'medical': return <MedicalProfileForm />;
      case 'home': return <HomeScreen />;
      case 'map': return <MapScreen />;
      case 'routes': return <RoutesListScreen />;
      case 'route_detail': return <RouteDetailScreen />;
      case 'sos':
        return (
          <GuestGuard feature="SOS Acil Durum">
            <HomeScreen />
          </GuestGuard>
        );
      case 'passport':
        return (
          <GuestGuard feature="Dijital Pasaport & Sertifika">
            <PassportView />
          </GuestGuard>
        );
      case 'marketplace': return <MarketplaceScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden" style={{ maxWidth: 430, margin: '0 auto' }}>
      {/* Offline Banner */}
      {isOffline && showBottomNav && (
        <div className="fixed top-0 left-0 right-0 z-[2500] flex items-center justify-center gap-2 py-2 text-xs font-bold text-white"
          style={{ maxWidth: 430, margin: '0 auto', background: '#991B1B' }}>
          <WifiOff size={13} /> Çevrimdışı — Önbellek Kullanılıyor
        </div>
      )}

      {/* Live Tracking Header */}
      {showTrackingHeader && <LiveTrackingHeader />}

      {/* Screen Content */}
      <div style={{ paddingTop: showTrackingHeader ? 0 : 0 }}>
        {renderScreen()}
      </div>

      {/* Bottom Nav */}
      {showBottomNav && <BottomNav onSOS={() => setShowSOS(true)} />}

      {/* SOS Modal (global, always on top) */}
      {showSOS && <SOSModal onClose={() => setShowSOS(false)} />}
    </div>
  );
}
