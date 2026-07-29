import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppScreen,
  LiveTrackingSession,
  GPSLocation,
  WeatherData,
  WeatherAlertData,
  RouteId,
  NetworkStatus,
} from '../types';
import { ROUTES } from '../constants/routes';

interface AppStore {
  // Navigation
  currentScreen: AppScreen;
  selectedRouteId: string | null;
  navigate: (screen: AppScreen, routeId?: string) => void;

  // Live Tracking
  trackingSession: LiveTrackingSession | null;
  startTracking: (routeId: RouteId, userId: string) => void;
  stopTracking: () => void;
  updateLocation: (loc: GPSLocation) => void;
  updateBattery: (level: number) => void;
  updateNetwork: (status: NetworkStatus) => void;
  tickElapsed: () => void;

  // Weather
  weather: WeatherData | null;
  weatherAlert: WeatherAlertData | null;
  setWeather: (data: WeatherData) => void;
  setWeatherAlert: (alert: WeatherAlertData | null) => void;

  // SOS
  sosActive: boolean;
  setSosActive: (v: boolean) => void;

  // Offline mode
  isOffline: boolean;
  setOffline: (v: boolean) => void;

  // Bottom nav
  activeTab: 'home' | 'map' | 'sos' | 'passport' | 'market';
  setActiveTab: (tab: AppStore['activeTab']) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentScreen: 'splash',
      selectedRouteId: null,
      navigate: (screen, routeId) =>
        set({ currentScreen: screen, selectedRouteId: routeId ?? null }),

      trackingSession: null,
      startTracking: (routeId, userId) => {
        const route = ROUTES.find(r => r.id === routeId);
        const session: LiveTrackingSession = {
          sessionId: `sess_${Date.now()}`,
          userId,
          routeId,
          routeName: route?.name ?? routeId,
          startTime: Date.now(),
          elapsedSeconds: 0,
          totalDistanceMeters: 0,
          currentLocation: {
            latitude: route?.centerCoords[0] ?? 37.0,
            longitude: route?.centerCoords[1] ?? 28.35,
            altitude: null,
            accuracy: 10,
            speed: null,
            timestamp: Date.now(),
          },
          batteryLevel: 85,
          networkStatus: 'ONLINE',
          isTrackingActive: true,
        };
        set({ trackingSession: session });
      },
      stopTracking: () => set({ trackingSession: null }),
      updateLocation: (loc) =>
        set(state => ({
          trackingSession: state.trackingSession
            ? { ...state.trackingSession, currentLocation: loc }
            : null,
        })),
      updateBattery: (level) =>
        set(state => ({
          trackingSession: state.trackingSession
            ? { ...state.trackingSession, batteryLevel: level }
            : null,
        })),
      updateNetwork: (status) =>
        set(state => ({
          trackingSession: state.trackingSession
            ? { ...state.trackingSession, networkStatus: status }
            : null,
        })),
      tickElapsed: () =>
        set(state => ({
          trackingSession: state.trackingSession
            ? { ...state.trackingSession, elapsedSeconds: state.trackingSession.elapsedSeconds + 1 }
            : null,
        })),

      weather: null,
      weatherAlert: null,
      setWeather: (data) => set({ weather: data }),
      setWeatherAlert: (alert) => set({ weatherAlert: alert }),

      sosActive: false,
      setSosActive: (v) => set({ sosActive: v }),

      isOffline: false,
      setOffline: (v) => set({ isOffline: v }),

      activeTab: 'home',
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: 'medeniyetler-app',
      partialize: (state) => ({
        selectedRouteId: state.selectedRouteId,
        activeTab: state.activeTab,
      }),
    }
  )
);
