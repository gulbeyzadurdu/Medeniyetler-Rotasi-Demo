import React, { useState } from 'react';
import { ChevronRight, Star, MapPin, Heart, Clock, Phone, Wrench, ShoppingBag, Store } from 'lucide-react';
import type { MarketplaceItem } from '../types';

const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  { id: 'm1', name: 'Köy Evi Pansiyonu — Bodrum', type: 'pension', description: 'Zeytinlik içinde butik köy konaklaması. Kahvaltı dahil.', location: 'Bodrum, Muğla', coordinates: [37.04, 27.43], rating: 4.8, imageEmoji: '🏡', price: '₺850/gece', routeId: 'leleg' },
  { id: 'm2', name: 'Mavi Sofra — Dalyan', type: 'restaurant', description: 'Köyceğiz gölü manzarasında taze balık ve yöresel mezeler.', location: 'Dalyan, Muğla', coordinates: [36.833, 28.636], rating: 4.6, imageEmoji: '🍽️', price: '₺180-380/kişi', routeId: 'ecotrails' },
  { id: 'm3', name: 'Leleg Zeytinyağı', type: 'product', description: 'Bodrum yarımadasından soğuk sıkım sertifikalı zeytinyağı.', location: 'Milas, Muğla', coordinates: [37.315, 27.786], rating: 4.9, imageEmoji: '🫒', price: '₺280/500ml', routeId: 'leleg' },
  { id: 'm4', name: 'Rota Derneği Bağışı', type: 'donation', description: 'Leleg ve Karia rotalarının bakımı için yerel doğa derneğine destek ol.', location: 'Muğla Geneli', coordinates: [37.215, 28.364], rating: 5.0, imageEmoji: '💚', routeId: undefined },
  { id: 'm5', name: 'Fethiye Dağ Evi', type: 'pension', description: 'Antik Pedal rotası boyunca doğa yürüyüşçülerine özel yayla evi.', location: 'Fethiye, Muğla', coordinates: [36.622, 29.108], rating: 4.7, imageEmoji: '🏕️', price: '₺650/gece', routeId: 'antik_pedal' },
  { id: 'm6', name: 'Köyceğiz Bal Evi', type: 'product', description: 'Doğal kestane balı ve çiçek balı. Coğrafi işaretli ürün.', location: 'Köyceğiz, Muğla', coordinates: [36.966, 28.686], rating: 4.8, imageEmoji: '🍯', price: '₺180/kg', routeId: 'ecotrails' },
];

// ── Shop & Equipment Points ───────────────────────────────────
interface ShopPoint {
  id: string;
  name: string;
  type: 'official_store' | 'local_market' | 'bike_repair' | 'equipment';
  description: string;
  location: string;
  distanceKm: number;
  openHours: string;
  phone: string;
  products: string[];
  rating: number;
  emoji: string;
  routeId?: string;
}

const SHOP_POINTS: ShopPoint[] = [
  {
    id: 's1', name: 'Leleg Rota Mağazası', type: 'official_store',
    description: 'Resmi Medeniyetler Rotası standı. Matara, buff, rota haritası, hediyelik eşya.',
    location: 'Bodrum Müze Çıkışı', distanceKm: 0.2, openHours: '09:00 – 18:00',
    phone: '0252 316 18 00', products: ['Matara', 'Rota Haritası', 'Buff Boya', 'Rozet', 'Hediyelik'],
    rating: 4.7, emoji: '🏪', routeId: 'leleg',
  },
  {
    id: 's2', name: 'Marmaris Bisiklet Atölyesi', type: 'bike_repair',
    description: 'Tam servis bisiklet tamiri, yedek iç lastik, zincir yağı, pompa ve tamir seti satışı.',
    location: 'Marmaris Marina Yanı', distanceKm: 0.5, openHours: '08:30 – 19:00',
    phone: '0252 412 33 21', products: ['İç Lastik', 'Zincir Yağı', 'Tamir Seti', 'Kask', 'Eldiven', 'Işık'],
    rating: 4.5, emoji: '🔧', routeId: 'marmaris',
  },
  {
    id: 's3', name: 'Ecotrails Doğa Ürünleri', type: 'local_market',
    description: 'Köyceğiz yöresinden organik çam balı, kurutulmuş incir, tereyağı ve el sanatları.',
    location: 'Köyceğiz Pazar Alanı', distanceKm: 0.1, openHours: 'Sal & Cum 07:00 – 14:00',
    phone: '0252 262 11 45', products: ['Çam Balı', 'Kurutulmuş İncir', 'Tereyağı', 'El Sanatları'],
    rating: 4.9, emoji: '🌿', routeId: 'ecotrails',
  },
  {
    id: 's4', name: 'Fethiye Trekking Store', type: 'equipment',
    description: 'Yürüyüş ayakkabısı, baton, kafa lambası, termal giysi ve ilk yardım kiti.',
    location: 'Fethiye Çarşısı', distanceKm: 0.8, openHours: '09:00 – 20:00',
    phone: '0252 614 77 33', products: ['Yürüyüş Ayakkabısı', 'Baton', 'Kafa Lambası', 'İlk Yardım Kiti', 'Su Matarası'],
    rating: 4.6, emoji: '🎒', routeId: 'antik_pedal',
  },
  {
    id: 's5', name: 'Milas Karia Standı', type: 'official_store',
    description: 'Karia Yolu başlangıç noktasında resmi ekipman ve rehber satış standı.',
    location: 'Milas Otogarı Karşısı', distanceKm: 0.3, openHours: '08:00 – 17:00',
    phone: '0252 512 08 66', products: ['GPX Dosyası', 'Karia Haritası', 'Rehber Kitap', 'Rota Rozeti'],
    rating: 4.8, emoji: '🏪', routeId: 'karia',
  },
  {
    id: 's6', name: 'Dalyan LPG & Bisiklet İkmal', type: 'bike_repair',
    description: 'CO2 kartuşu, tüp gaz, bisiklet temizliği ve lastik şişirme hizmeti.',
    location: 'Dalyan İskele', distanceKm: 0.4, openHours: '07:00 – 21:00',
    phone: '0252 284 52 18', products: ['CO2 Kartuş', 'LPG Gaz', 'Lastik Onarım', 'Pompa Hizmeti'],
    rating: 4.3, emoji: '⛽', routeId: 'ecotrails',
  },
];

const SHOP_TYPE_LABELS: Record<ShopPoint['type'], { label: string; color: string; icon: string }> = {
  official_store: { label: 'Resmi Rota Mağazası', color: '#1B4332', icon: '🏪' },
  local_market: { label: 'Yerel Pazar', color: '#D4A373', icon: '🌿' },
  bike_repair: { label: 'Bisiklet Tamir', color: '#2A9D8F', icon: '🔧' },
  equipment: { label: 'Ekipman Mağazası', color: '#A855F7', icon: '🎒' },
};

const DONATION_AMOUNTS = [50, 100, 250];

const TYPE_LABELS: Record<string, { label: string; color: string; icon: string }> = {
  pension: { label: 'Pansiyon', color: '#1B4332', icon: '🏡' },
  restaurant: { label: 'Lokanta', color: '#2A9D8F', icon: '🍽️' },
  product: { label: 'Yöresel Ürün', color: '#D4A373', icon: '🛒' },
  donation: { label: 'Bağış', color: '#E63946', icon: '❤️' },
};

export const MarketplaceScreen: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [mainTab, setMainTab] = useState<'market' | 'shops'>('market');
  const [shopFilter, setShopFilter] = useState<ShopPoint['type'] | 'all'>('all');
  const [donationAmt, setDonationAmt] = useState<number | null>(null);
  const [donated, setDonated] = useState(false);
  const [expandedShop, setExpandedShop] = useState<string | null>(null);

  const filtered = (filter === 'all' || filter === 'local_market') ? MARKETPLACE_ITEMS : MARKETPLACE_ITEMS.filter(i => i.type === filter);
  const localMarkets = SHOP_POINTS.filter(s => s.type === 'local_market');
  const filteredShops = shopFilter === 'all'
    ? SHOP_POINTS.filter(s => s.type !== 'local_market')
    : SHOP_POINTS.filter(s => s.type === shopFilter);

  return (
    <div className="min-h-screen pb-24" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: '#1B4332' }}>
        <h1 className="text-xl font-bold text-white mb-1">🏪 Yerel Pazar Yeri</h1>
        <p className="text-xs text-green-200 mb-4">Pansiyonlar · Yöresel ürünler · Ekipman noktaları</p>

        {/* Main Tabs */}
        <div className="flex bg-white/10 rounded-xl p-1 gap-1">
          <button
            onClick={() => setMainTab('market')}
            className="flex-1 py-2.5 rounded-lg text-xs font-bold transition min-h-[40px]"
            style={{ background: mainTab === 'market' ? '#fff' : 'transparent', color: mainTab === 'market' ? '#1B4332' : 'rgba(255,255,255,0.7)' }}
          >
            🛒 Pazar & Konaklama
          </button>
          <button
            onClick={() => setMainTab('shops')}
            className="flex-1 py-2.5 rounded-lg text-xs font-bold transition min-h-[40px]"
            style={{ background: mainTab === 'shops' ? '#fff' : 'transparent', color: mainTab === 'shops' ? '#1B4332' : 'rgba(255,255,255,0.7)' }}
          >
            🔧 Mağaza & Ekipman
          </button>
        </div>
      </div>

      {/* MARKET TAB */}
      {mainTab === 'market' && (
        <div className="px-5 py-4 space-y-4">
          {/* Filter */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['all', 'pension', 'restaurant', 'product', 'local_market', 'donation'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition min-h-[36px]"
                style={{
                  background: filter === f ? '#1B4332' : '#fff',
                  color: filter === f ? '#fff' : '#6B7280',
                  borderColor: filter === f ? '#1B4332' : '#E5E7EB',
                }}
              >
                {f === 'all' ? '🗺️ Tümü' : f === 'local_market' ? `${SHOP_TYPE_LABELS.local_market.icon} ${SHOP_TYPE_LABELS.local_market.label}` : `${TYPE_LABELS[f]?.icon} ${TYPE_LABELS[f]?.label}`}
              </button>
            ))}
          </div>

          {/* Donation Widget */}
          <div className="rounded-2xl p-4 border" style={{ background: '#FEF2F2', borderColor: '#FECACA' }}>
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} style={{ color: '#E63946' }} />
              <h3 className="text-sm font-bold" style={{ color: '#1F2937' }}>Rota Bakımına Destek Ol</h3>
            </div>
            <p className="text-xs text-gray-600 mb-3">Yürüdüğün rotaların bakımı için yerel doğa derneklerine hızlı bağış yap.</p>
            {!donated ? (
              <div className="flex gap-2">
                {DONATION_AMOUNTS.map(amt => (
                  <button key={amt} onClick={() => setDonationAmt(donationAmt === amt ? null : amt)}
                    className="flex-1 py-2.5 rounded-xl border-2 text-sm font-bold transition min-h-[44px]"
                    style={{ borderColor: donationAmt === amt ? '#E63946' : '#FECACA', background: donationAmt === amt ? '#FEE2E2' : '#fff', color: donationAmt === amt ? '#E63946' : '#9CA3AF' }}>
                    ₺{amt}
                  </button>
                ))}
                <button onClick={() => { if (donationAmt) setDonated(true); }} disabled={!donationAmt}
                  className="flex-1 py-2.5 rounded-xl text-white text-sm font-bold min-h-[44px]"
                  style={{ background: donationAmt ? '#E63946' : '#D1D5DB' }}>
                  Bağışla
                </button>
              </div>
            ) : (
              <div className="text-center py-2">
                <p className="text-green-600 font-bold text-sm">💚 Teşekkürler! Rotalar senin desteğinle yaşıyor.</p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {filter === 'local_market'
              ? localMarkets.map(shop => (
                  <ShopCard key={shop.id} shop={shop} expanded={expandedShop === shop.id} onToggle={() => setExpandedShop(expandedShop === shop.id ? null : shop.id)} />
                ))
              : filtered.map(item => <MarketCard key={item.id} item={item} />)
            }
            {filter === 'all' && localMarkets.map(shop => (
              <ShopCard key={shop.id} shop={shop} expanded={expandedShop === shop.id} onToggle={() => setExpandedShop(expandedShop === shop.id ? null : shop.id)} />
            ))}
          </div>
        </div>
      )}

      {/* SHOPS TAB */}
      {mainTab === 'shops' && (
        <div className="px-5 py-4 space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['all', 'official_store', 'bike_repair', 'equipment'] as const).map(f => (
              <button key={f} onClick={() => setShopFilter(f)}
                className="shrink-0 px-3 py-2 rounded-full text-xs font-semibold border transition min-h-[36px]"
                style={{
                  background: shopFilter === f ? '#1B4332' : '#fff',
                  color: shopFilter === f ? '#fff' : '#6B7280',
                  borderColor: shopFilter === f ? '#1B4332' : '#E5E7EB',
                }}>
                {f === 'all' ? '🗺️ Tümü' : `${SHOP_TYPE_LABELS[f].icon} ${SHOP_TYPE_LABELS[f].label}`}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredShops.map(shop => (
              <ShopCard key={shop.id} shop={shop} expanded={expandedShop === shop.id} onToggle={() => setExpandedShop(expandedShop === shop.id ? null : shop.id)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const MarketCard: React.FC<{ item: MarketplaceItem }> = ({ item }) => {
  const type = TYPE_LABELS[item.type];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: type.color + '15' }}
        >
          {item.imageEmoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold leading-tight" style={{ color: '#111827' }}>{item.name}</h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star size={11} style={{ color: '#F59E0B' }} fill="#F59E0B" />
              <span className="text-xs font-medium text-gray-600">{item.rating}</span>
            </div>
          </div>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block"
            style={{ background: type.color + '15', color: type.color }}
          >
            {type.label}
          </span>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{item.description}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin size={10} />
              {item.location}
            </div>
            {item.price && (
              <span className="text-xs font-bold" style={{ color: '#1B4332' }}>{item.price}</span>
            )}
          </div>
        </div>
      </div>
      {item.type !== 'donation' && (
        <button
          className="w-full mt-3 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 min-h-[44px]"
          style={{ background: type.color + '15', color: type.color }}
        >
          {item.type === 'pension' ? 'Rezervasyon Yap' : item.type === 'restaurant' ? 'Yol Tarifi Al' : 'Satın Al'}
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
};

const ShopCard: React.FC<{ shop: ShopPoint; expanded: boolean; onToggle: () => void }> = ({ shop, expanded, onToggle }) => {
  const type = SHOP_TYPE_LABELS[shop.type];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button onClick={onToggle} className="w-full p-4 text-left">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
            style={{ background: type.color + '15' }}>
            {shop.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold leading-tight" style={{ color: '#111827' }}>{shop.name}</h3>
              <div className="flex items-center gap-1 shrink-0">
                <Star size={11} style={{ color: '#F59E0B' }} fill="#F59E0B" />
                <span className="text-xs font-medium text-gray-600">{shop.rating}</span>
              </div>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block"
              style={{ background: type.color + '15', color: type.color }}>
              {type.label}
            </span>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-2">{shop.description}</p>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin size={10} />{shop.location}
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Clock size={10} />{shop.openHours}
              </div>
              <span className="text-xs font-semibold" style={{ color: '#2A9D8F' }}>~{shop.distanceKm} km</span>
            </div>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-50 pt-3 fade-in">
          {/* Products */}
          <p className="text-xs font-bold text-gray-500 mb-2">Ürün & Hizmetler</p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {shop.products.map(p => (
              <span key={p} className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ background: type.color + '12', color: type.color }}>
                {p}
              </span>
            ))}
          </div>
          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => window.open(`tel:${shop.phone.replace(/\s/g, '')}`)}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 min-h-[44px]"
              style={{ background: type.color + '15', color: type.color }}
            >
              <Phone size={14} /> Ara
            </button>
            <button
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-1.5 min-h-[44px]"
              style={{ background: type.color }}
            >
              <MapPin size={14} /> Yol Tarifi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

