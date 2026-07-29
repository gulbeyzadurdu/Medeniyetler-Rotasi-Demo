// ── Auth & User ──────────────────────────────────────────────
export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  token: string | null;
  authMethod: 'EMAIL_PASSWORD' | 'SMS_OTP' | 'GUEST';
}

// ── KVKK & Consent ───────────────────────────────────────────
export interface LegalConsentState {
  kvkkApproved: boolean;
  kvkkApprovedAt: number | null;
  locationConsent: boolean;
  healthDataConsent: boolean;
  emergencyDataSharingConsent: boolean;
  marketingConsent: boolean;
}

// ── Medical / ICE ─────────────────────────────────────────────
export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | '0+' | '0-';

export interface ICEContact {
  fullName: string;
  relationship: string;
  phoneNumber: string;
}

export interface MedicalProfile {
  bloodType: BloodType;
  chronicDiseases: string[];
  allergies: string[];
  regularMedications: string[];
  additionalNotes?: string;
  iceContacts: ICEContact[];
}

// ── Passport & Stamps ────────────────────────────────────────
export interface UserStamp {
  stampId: string;
  routeId: string;
  routeName: string;
  checkpointName: string;
  unlockedAt: number;
  qrCodeSignature: string;
  coordinates: [number, number];
  icon: string;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  email?: string;
  phoneNumber?: string;
  medicalProfile: MedicalProfile;
  legalConsents: LegalConsentState;
  completedRoutes: string[];
  stamps: UserStamp[];
  createdAt: number;
}

// ── GPS & Tracking ────────────────────────────────────────────
export interface GPSLocation {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  speed: number | null;
  timestamp: number;
}

export type RouteId = 'leleg' | 'karia' | 'ecotrails' | 'antik_pedal' | 'marmaris';
export type NetworkStatus = 'ONLINE' | 'OFFLINE_READY' | 'NO_SIGNAL';

export interface LiveTrackingSession {
  sessionId: string;
  userId: string;
  routeId: RouteId;
  routeName: string;
  startTime: number;
  elapsedSeconds: number;
  totalDistanceMeters: number;
  currentLocation: GPSLocation;
  batteryLevel: number;
  networkStatus: NetworkStatus;
  isTrackingActive: boolean;
}

// ── SOS ───────────────────────────────────────────────────────
export interface SOSPayload {
  sosId: string;
  userId: string;
  userName: string;
  bloodType: string;
  chronicDiseases: string[];
  allergies: string[];
  iceContacts: ICEContact[];
  coordinatesDecimal: { lat: number; lng: number };
  coordinatesDMS: string;
  altitude: number | null;
  batteryPercentage: number;
  lastKnownCellTower: string;
  timestamp: number;
  dispatchMethod: 'HTTP_API' | 'FALLBACK_SMS';
}

// ── Weather ───────────────────────────────────────────────────
export interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  rainProbability: number;
  condition: 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow';
  conditionLabel: string;
  icon: string;
}

export interface WeatherAlertData {
  alertId: string;
  severity: 'WARNING' | 'CRITICAL';
  title: string;
  description: string;
  nearestShelterDistanceMeters: number;
  nearestShelterCoords: [number, number];
  triggeredAt: number;
  expiresAt: number;
}

// ── Routes & POI ──────────────────────────────────────────────
export type RouteType = 'hiking' | 'cycling';
export type RouteDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface RouteCheckpoint {
  id: string;
  name: string;
  coordinates: [number, number];
  order: number;
}

export interface RouteData {
  id: string;
  name: string;
  subtitle: string;
  distanceKm: number;
  type: RouteType[];
  difficulty: RouteDifficulty;
  color: string;
  icon: string;
  description: string;
  highlights: string[];
  checkpoints: RouteCheckpoint[];
  geojsonPath: string | null;
  bounds: [[number, number], [number, number]];
  centerCoords: [number, number];
  estimatedDays: number;
  startPoint: string;
  endPoint: string;
}

export interface POIPoint {
  id: string;
  category: string;
  name: string;
  coordinates: [number, number];
  description?: string;
  routeId?: string;
}

// ── Navigation ────────────────────────────────────────────────
export type AppScreen =
  | 'splash'
  | 'auth'
  | 'kvkk'
  | 'medical'
  | 'home'
  | 'map'
  | 'routes'
  | 'route_detail'
  | 'tracking'
  | 'sos'
  | 'passport'
  | 'marketplace'
  | 'settings';

// ── Marketplace ───────────────────────────────────────────────
export interface MarketplaceItem {
  id: string;
  name: string;
  type: 'pension' | 'restaurant' | 'product' | 'donation';
  description: string;
  location: string;
  coordinates: [number, number];
  rating: number;
  imageEmoji: string;
  price?: string;
  routeId?: string;
}
