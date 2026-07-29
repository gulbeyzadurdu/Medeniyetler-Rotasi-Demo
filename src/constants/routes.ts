import type { RouteData } from '../types';

export const ROUTES: RouteData[] = [
  {
    id: 'leleg',
    name: 'Leleg Yolu',
    subtitle: 'Bodrum Yarımadası Antik Yolları',
    distanceKm: 185,
    type: ['hiking', 'cycling'],
    difficulty: 'hard',
    color: '#A855F7',
    icon: '🏛️',
    description: 'Antik Leleg uygarlığının taş döşeli yolları boyunca Bodrum yarımadasını baştan başa kat eden çetin bir keşif rotası.',
    highlights: ['Antik Leleg kentleri', 'Bodrum sırtları', 'Deniz manzaraları', 'Orman geçişleri'],
    checkpoints: [
      { id: 'leleg_cp1', name: 'Bodrum Kalesi', coordinates: [37.0300, 27.4310], order: 1 },
      { id: 'leleg_cp2', name: 'Pedasa Antik Kenti', coordinates: [37.0850, 27.3900], order: 2 },
      { id: 'leleg_cp3', name: 'Myndos Kapısı', coordinates: [37.0200, 27.3800], order: 3 },
      { id: 'leleg_cp4', name: 'Bözüyük Tepesi', coordinates: [37.1100, 27.4500], order: 4 },
    ],
    geojsonPath: null,
    bounds: [[36.95, 27.30], [37.20, 27.60]],
    centerCoords: [37.04, 27.43],
    estimatedDays: 5,
    startPoint: 'Bodrum',
    endPoint: 'Milas',
  },
  {
    id: 'karia',
    name: 'Karia Yolu',
    subtitle: "Türkiye'nin En Uzun Antik Yürüyüş Rotası",
    distanceKm: 820,
    type: ['hiking'],
    difficulty: 'expert',
    color: '#F97316',
    icon: '🗺️',
    description: "820 km uzunluğuyla Türkiye'nin en uzun yürüyüş rotası. Antik Karia medeniyetinin izinde sahil, dağ ve ova etaplarını kapsıyor.",
    highlights: ["Antik Karia kentleri", "Bodrum-Fethiye hattı", "Sahil ve dağ etapları", "Köy geceleme noktaları"],
    checkpoints: [
      { id: 'karia_cp1', name: 'Milas Çarşısı', coordinates: [37.3150, 27.7862], order: 1 },
      { id: 'karia_cp2', name: 'Muğla Kent Merkezi', coordinates: [37.2153, 28.3636], order: 2 },
      { id: 'karia_cp3', name: 'Marmaris Limanı', coordinates: [36.8554, 28.2717], order: 3 },
      { id: 'karia_cp4', name: 'Köyceğiz Gölü', coordinates: [36.9660, 28.6860], order: 4 },
      { id: 'karia_cp5', name: 'Fethiye Limanı', coordinates: [36.6220, 29.1080], order: 5 },
    ],
    geojsonPath: null,
    bounds: [[36.50, 27.30], [37.50, 29.20]],
    centerCoords: [37.00, 28.25],
    estimatedDays: 30,
    startPoint: 'Milas',
    endPoint: 'Fethiye',
  },
  {
    id: 'ecotrails',
    name: 'Ecotrails',
    subtitle: 'Köyceğiz-Dalyan Biyoçeşitlilik Rotası',
    distanceKm: 470,
    type: ['hiking', 'cycling'],
    difficulty: 'medium',
    color: '#22C55E',
    icon: '🌿',
    description: 'Köyceğiz-Dalyan-Dalaman doğa koridorunda biyoçeşitlilik alanlarını birbirine bağlayan ekoloji odaklı yürüyüş ve bisiklet güzergahı.',
    highlights: ['İztuzu Plajı', 'Caretta caretta koruma alanı', 'Köyceğiz Gölü', 'Sıcak su kaynakları'],
    checkpoints: [
      { id: 'eco_cp1', name: 'Köyceğiz Gölü Kıyısı', coordinates: [36.9660, 28.6860], order: 1 },
      { id: 'eco_cp2', name: 'Dalyan Kanalı', coordinates: [36.8330, 28.6360], order: 2 },
      { id: 'eco_cp3', name: 'İztuzu Plajı', coordinates: [36.7870, 28.6270], order: 3 },
      { id: 'eco_cp4', name: 'Dalaman Çayı', coordinates: [36.7740, 28.7940], order: 4 },
    ],
    geojsonPath: null,
    bounds: [[36.70, 28.55], [37.10, 29.00]],
    centerCoords: [36.90, 28.75],
    estimatedDays: 14,
    startPoint: 'Köyceğiz',
    endPoint: 'Dalaman',
  },
  {
    id: 'antik_pedal',
    name: 'Antik Pedal',
    subtitle: 'Antik Kentler Arası Dağ Bisikleti',
    distanceKm: 320,
    type: ['cycling'],
    difficulty: 'hard',
    color: '#EF4444',
    icon: '🚴',
    description: 'Muğla\'nın antik kentlerini birbirine bağlayan dağ bisikleti rotası. Tarihi harabelerin arasında zorlu ve ödüllendirici bir pedal deneyimi.',
    highlights: ['Kaunos antik kenti', 'Lydai harabeleri', 'Fethiye körfezi manzarası', 'Kayaköy'],
    checkpoints: [
      { id: 'ap_cp1', name: 'Fethiye Ören Yeri', coordinates: [36.6220, 29.1080], order: 1 },
      { id: 'ap_cp2', name: 'Kayaköy Hayalet Köy', coordinates: [36.5650, 29.0670], order: 2 },
      { id: 'ap_cp3', name: 'Lydai Antik Kenti', coordinates: [36.7000, 29.0500], order: 3 },
      { id: 'ap_cp4', name: 'Göcek Körfezi', coordinates: [36.7400, 28.9300], order: 4 },
    ],
    geojsonPath: null,
    bounds: [[36.50, 28.85], [36.85, 29.30]],
    centerCoords: [36.68, 29.10],
    estimatedDays: 10,
    startPoint: 'Fethiye',
    endPoint: 'Seydikemer',
  },
  {
    id: 'marmaris',
    name: 'Marmaris Bisiklet Rotaları',
    subtitle: 'Orman İçi ve Kıyı Pedallama',
    distanceKm: 150,
    type: ['cycling'],
    difficulty: 'easy',
    color: '#EAB308',
    icon: '🌊',
    description: 'Marmaris ormanları ve kıyı şeridini boydan boya keşfeden aile dostu bisiklet güzergahları. Her seviyeye uygun parkurlar.',
    highlights: ['Marmaris Milli Parkı', 'Cennet Adası', 'Kumlubük koyu', 'Orman içi patikalar'],
    checkpoints: [
      { id: 'mar_cp1', name: 'Marmaris Limanı', coordinates: [36.8554, 28.2717], order: 1 },
      { id: 'mar_cp2', name: 'Marmaris Milli Parkı', coordinates: [36.8000, 28.2000], order: 2 },
      { id: 'mar_cp3', name: 'Kumlubük Koyu', coordinates: [36.7700, 28.1500], order: 3 },
      { id: 'mar_cp4', name: 'Cennet Adası', coordinates: [36.8200, 28.2400], order: 4 },
    ],
    geojsonPath: null,
    bounds: [[36.70, 28.10], [36.95, 28.40]],
    centerCoords: [36.85, 28.27],
    estimatedDays: 3,
    startPoint: 'Marmaris',
    endPoint: 'Marmaris',
  },
];

export const ROUTE_MAP: Record<string, RouteData> = Object.fromEntries(
  ROUTES.map(r => [r.id, r])
);

export const POI_CATEGORIES = {
  water: { icon: '💧', label: 'Su Pınarı', color: '#3B82F6' },
  camp: { icon: '⛺', label: 'Kamp Alanı', color: '#8B5CF6' },
  bike_repair: { icon: '🔧', label: 'Bisiklet Tamir', color: '#F59E0B' },
  medical: { icon: '🏥', label: 'Sağlık Noktası', color: '#EF4444' },
  ruins: { icon: '🏛️', label: 'Antik Eser', color: '#D4A373' },
  dead_zone: { icon: '📵', label: 'GSM Çekmez Bölge', color: '#991B1B' },
  shelter: { icon: '🛖', label: 'Sığınak', color: '#6B7280' },
  restaurant: { icon: '🍽️', label: 'Lokanta', color: '#10B981' },
} as const;

export const MUGLA_CENTER: [number, number] = [37.0, 28.35];
export const MUGLA_BOUNDS: [[number, number], [number, number]] = [[36.40, 27.20], [37.60, 29.40]];

export const WEATHER_THRESHOLDS = {
  rain_probability: 70,
  wind_kmh: 45,
  heat_celsius: 35,
} as const;

export const SOS_COUNTDOWN_SECONDS = 3;
export const WEATHER_CHECK_INTERVAL_MS = 15 * 60 * 1000;
export const GPS_ACTIVE_INTERVAL_MS = 5000;
export const GPS_IDLE_INTERVAL_MS = 30000;
