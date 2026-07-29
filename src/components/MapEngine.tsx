import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Layers, Wifi, WifiOff, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';
import { ROUTES, POI_CATEGORIES, MUGLA_CENTER } from '../constants/routes';

// Leaflet dynamically imported to avoid SSR issues
let L: typeof import('leaflet') | null = null;

const MOCK_POIS = [
  { id: 'p1', category: 'water', name: 'Kazıklı Çeşmesi', coordinates: [37.05, 27.50] as [number, number], routeId: 'leleg' },
  { id: 'p2', category: 'camp', name: 'Bodrum Kamp Alanı', coordinates: [37.03, 27.43] as [number, number], routeId: 'leleg' },
  { id: 'p3', category: 'ruins', name: 'Pedasa Antik Kenti', coordinates: [37.085, 27.39] as [number, number], routeId: 'leleg' },
  { id: 'p4', category: 'medical', name: 'Marmaris Devlet Hastanesi', coordinates: [36.855, 28.272] as [number, number], routeId: 'karia' },
  { id: 'p5', category: 'water', name: 'Köyceğiz Gölü Çeşmesi', coordinates: [36.966, 28.686] as [number, number], routeId: 'ecotrails' },
  { id: 'p6', category: 'shelter', name: 'Dalaman Yağmur Sığınağı', coordinates: [36.77, 28.79] as [number, number], routeId: 'ecotrails' },
  { id: 'p7', category: 'dead_zone', name: 'GSM Çekmez Alan', coordinates: [36.80, 28.15] as [number, number], routeId: 'marmaris' },
  { id: 'p8', category: 'bike_repair', name: 'Fethiye Bisiklet Atölyesi', coordinates: [36.622, 29.108] as [number, number], routeId: 'antik_pedal' },
  { id: 'p9', category: 'ruins', name: 'Kayaköy', coordinates: [36.565, 29.067] as [number, number], routeId: 'antik_pedal' },
  { id: 'p10', category: 'restaurant', name: 'Köy Kahvesi', coordinates: [37.215, 28.364] as [number, number], routeId: 'karia' },
];

interface MapEngineProps {
  selectedRouteId?: string | null;
  fullscreen?: boolean;
}

export const MapEngine: React.FC<MapEngineProps> = ({ selectedRouteId, fullscreen = false }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<import('leaflet').Map | null>(null);
  const routeLayers = useRef<import('leaflet').Layer[]>([]);
  const poiLayers = useRef<import('leaflet').Layer[]>([]);
  const userMarker = useRef<import('leaflet').Marker | null>(null);

  const [activeFilter, setActiveFilter] = useState<string[]>(Object.keys(POI_CATEGORIES));
  const [showRoutes, setShowRoutes] = useState(true);
  const [showLegend, setShowLegend] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  const { trackingSession } = useAppStore();
  const { user } = useAuthStore();

  useEffect(() => {
    let mounted = true;
    const initMap = async () => {
      if (!mapRef.current || mapInstance.current) return;

      const leaflet = await import('leaflet');
      await import('leaflet/dist/leaflet.css');
      L = leaflet;

      if (!mounted || !mapRef.current) return;

      const map = leaflet.map(mapRef.current, {
        center: MUGLA_CENTER,
        zoom: 9,
        zoomControl: false,
        attributionControl: true,
      });

      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      mapInstance.current = map;
      if (mounted) setMapReady(true);
    };

    initMap();
    return () => { mounted = false; };
  }, []);

  // Draw routes
  useEffect(() => {
    if (!mapReady || !mapInstance.current || !L) return;
    const map = mapInstance.current;

    routeLayers.current.forEach(l => map.removeLayer(l));
    routeLayers.current = [];

    if (!showRoutes) return;

    ROUTES.forEach(route => {
      if (selectedRouteId && route.id !== selectedRouteId) return;

      const isActive = !selectedRouteId;
      const opacity = selectedRouteId === route.id ? 1 : 0.75;

      // Draw approximate route as polyline through checkpoints
      if (route.checkpoints.length > 1) {
        const coords = route.checkpoints.map(cp => [cp.coordinates[0], cp.coordinates[1]] as [number, number]);
        const line = L!.polyline(coords, {
          color: route.color,
          weight: selectedRouteId === route.id ? 5 : 3,
          opacity,
          dashArray: route.type.includes('cycling') ? '8 4' : undefined,
        }).addTo(map);

        line.bindPopup(`
          <div style="font-family:Inter,sans-serif;min-width:200px">
            <div style="font-weight:700;font-size:14px;color:#111827">${route.icon} ${route.name}</div>
            <div style="font-size:12px;color:#6B7280;margin-top:2px">${route.subtitle}</div>
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">
              <span style="background:#F3F4F6;padding:2px 8px;border-radius:9999px;font-size:11px">${route.distanceKm} km</span>
              <span style="background:#F3F4F6;padding:2px 8px;border-radius:9999px;font-size:11px">${route.estimatedDays} gün</span>
            </div>
          </div>
        `);

        routeLayers.current.push(line);

        // Checkpoint markers
        route.checkpoints.forEach((cp, idx) => {
          const cpIcon = L!.divIcon({
            html: `<div style="background:${route.color};border:2px solid white;width:${idx === 0 || idx === route.checkpoints.length - 1 ? 14 : 10}px;height:${idx === 0 || idx === route.checkpoints.length - 1 ? 14 : 10}px;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
            className: '',
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          });

          const marker = L!.marker(cp.coordinates, { icon: cpIcon }).addTo(map);
          marker.bindPopup(`
            <div style="font-family:Inter,sans-serif">
              <div style="font-weight:600;font-size:13px">${cp.name}</div>
              <div style="font-size:11px;color:#6B7280">${route.name} · Kontrol Noktası ${cp.order}</div>
            </div>
          `);
          routeLayers.current.push(marker);
        });
      }
    });

    // Fit to selected route
    if (selectedRouteId) {
      const route = ROUTES.find(r => r.id === selectedRouteId);
      if (route) {
        map.fitBounds(route.bounds as [[number, number], [number, number]], { padding: [40, 40] });
      }
    }
  }, [mapReady, showRoutes, selectedRouteId]);

  // Draw POIs
  useEffect(() => {
    if (!mapReady || !mapInstance.current || !L) return;
    const map = mapInstance.current;

    poiLayers.current.forEach(l => map.removeLayer(l));
    poiLayers.current = [];

    MOCK_POIS.forEach(poi => {
      if (!activeFilter.includes(poi.category)) return;
      if (selectedRouteId && poi.routeId !== selectedRouteId) return;

      const cat = POI_CATEGORIES[poi.category as keyof typeof POI_CATEGORIES];
      const icon = L!.divIcon({
        html: `<div style="font-size:20px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.3))">${cat.icon}</div>`,
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L!.marker(poi.coordinates, { icon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family:Inter,sans-serif">
          <div style="font-weight:600;font-size:13px">${cat.icon} ${poi.name}</div>
          <div style="font-size:11px;color:${cat.color};font-weight:500;margin-top:2px">${cat.label}</div>
        </div>
      `);
      poiLayers.current.push(marker);
    });
  }, [mapReady, activeFilter, selectedRouteId]);

  // Update user location marker
  useEffect(() => {
    if (!mapReady || !mapInstance.current || !L || !trackingSession) return;
    const map = mapInstance.current;
    const { latitude, longitude } = trackingSession.currentLocation;

    if (userMarker.current) {
      userMarker.current.setLatLng([latitude, longitude]);
    } else {
      const icon = L.divIcon({
        html: `<div style="width:16px;height:16px;background:#2A9D8F;border:3px solid white;border-radius:50%;box-shadow:0 0 0 4px rgba(42,157,143,0.3)"></div>`,
        className: '',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      userMarker.current = L.marker([latitude, longitude], { icon }).addTo(map);
      userMarker.current.bindPopup(`<div style="font-family:Inter,sans-serif"><b>📍 ${user?.fullName ?? 'Konumunuz'}</b></div>`);
    }
  }, [mapReady, trackingSession, user]);

  const handleZoom = (dir: 'in' | 'out') => {
    if (!mapInstance.current) return;
    dir === 'in' ? mapInstance.current.zoomIn() : mapInstance.current.zoomOut();
  };

  const handleCenter = () => {
    if (!mapInstance.current) return;
    if (trackingSession) {
      const { latitude, longitude } = trackingSession.currentLocation;
      mapInstance.current.setView([latitude, longitude], 14);
    } else {
      mapInstance.current.setView(MUGLA_CENTER, 9);
    }
  };

  return (
    <div className="relative w-full" style={{ height: fullscreen ? '100vh' : '100%' }}>
      <div ref={mapRef} className="w-full h-full" />

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-[1000]">
        <button onClick={() => handleZoom('in')} className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <ZoomIn size={18} style={{ color: '#1B4332' }} />
        </button>
        <button onClick={() => handleZoom('out')} className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <ZoomOut size={18} style={{ color: '#1B4332' }} />
        </button>
        <button onClick={handleCenter} className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Navigation size={18} style={{ color: trackingSession ? '#2A9D8F' : '#1B4332' }} />
        </button>
        <button
          onClick={() => setShowRoutes(!showRoutes)}
          className="w-10 h-10 rounded-xl shadow-lg flex items-center justify-center"
          style={{ background: showRoutes ? '#1B4332' : '#fff' }}
        >
          <Layers size={18} style={{ color: showRoutes ? '#fff' : '#6B7280' }} />
        </button>
        <button
          onClick={() => setShowLegend(!showLegend)}
          className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-sm"
        >
          <MapPin size={18} style={{ color: '#6B7280' }} />
        </button>
      </div>

      {/* Legend Panel */}
      {showLegend && (
        <div className="absolute top-4 left-4 bg-white rounded-2xl shadow-xl p-4 z-[1000] max-w-[200px]">
          <p className="text-xs font-bold mb-2" style={{ color: '#111827' }}>POI Kategorileri</p>
          {Object.entries(POI_CATEGORIES).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => {
                setActiveFilter(prev =>
                  prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
                );
              }}
              className="flex items-center gap-2 py-1 w-full text-left"
            >
              <span className={`text-sm transition ${activeFilter.includes(key) ? 'opacity-100' : 'opacity-30'}`}>{cat.icon}</span>
              <span className={`text-xs transition ${activeFilter.includes(key) ? 'text-gray-700' : 'text-gray-300'}`}>{cat.label}</span>
            </button>
          ))}

          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs font-bold mb-1.5" style={{ color: '#111827' }}>Rotalar</p>
            {ROUTES.map(r => (
              <div key={r.id} className="flex items-center gap-2 py-1">
                <div className="w-5 h-1.5 rounded-full" style={{ background: r.color }} />
                <span className="text-xs text-gray-600">{r.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Network status indicator */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        {trackingSession?.networkStatus === 'NO_SIGNAL' ? (
          <div className="flex items-center gap-1.5 bg-red-900 text-white px-3 py-1.5 rounded-full text-xs font-medium">
            <WifiOff size={12} /> Sinyal Yok
          </div>
        ) : trackingSession?.networkStatus === 'OFFLINE_READY' ? (
          <div className="flex items-center gap-1.5 bg-amber-600 text-white px-3 py-1.5 rounded-full text-xs font-medium">
            <WifiOff size={12} /> Çevrimdışı
          </div>
        ) : null}
      </div>
    </div>
  );
};
