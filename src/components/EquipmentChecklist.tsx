import React, { useState } from 'react';
import { X, CheckCircle2, Circle, ChevronRight, AlertTriangle, Backpack, Bike } from 'lucide-react';

// ── Equipment recommendations ─────────────────────────────────
const EQUIPMENT_HIKING = [
  {
    category: 'Ayak & Hareket',
    icon: '👟',
    items: [
      { name: 'Bilekli doğa yürüyüş ayakkabısı', critical: true, detail: 'Engebeli arazide burkulma önler. Düz tabanlı spor ayakkabı önerilmez.' },
      { name: 'Yürüyüş batonu (çift)', detail: 'Diz ve eklem yükünü %30 azaltır. İnişlerde özellikle kritik.' },
      { name: 'Çorap — kalın ve anti-blister', detail: 'İnce pamuklu çorap su toplar. Termal veya merino yün tercih edin.' },
    ],
  },
  {
    category: 'Su & Beslenme',
    icon: '💧',
    items: [
      { name: 'Minimum 2L su kapasitesi', critical: true, detail: 'Muğla yazlarında saatte 500ml kayıp olabilir. Dolu başlayın.' },
      { name: 'Elektrolit tablet veya tuz', detail: 'Uzun yürüyüşlerde sodyum kaybını önler.' },
      { name: 'Yüksek kalorili bar / kuruyemiş', detail: '200–300 kcal rezerv bulundurun.' },
    ],
  },
  {
    category: 'Güvenlik & Acil',
    icon: '🆘',
    items: [
      { name: 'Düdük', critical: true, detail: 'Kaybolma veya yaralanmada ses yardımı için. Plastik düdük taşıyın.' },
      { name: 'Kafa lambası + yedek pil', critical: true, detail: 'Gün batımından önce varamamak riskine karşı.' },
      { name: 'İlk yardım kiti (mini)', detail: 'Sargı bezi, antiseptik, blister yastığı, ağrı kesici.' },
      { name: 'Termal battaniye (folyo)', detail: 'Hafif ama hayat kurtarır. Hipotermiye karşı.' },
    ],
  },
  {
    category: 'Navigasyon & İletişim',
    icon: '🗺️',
    items: [
      { name: 'Şarj edilmiş telefon (%80+)', critical: true, detail: 'GPS ve SOS için. Banka şarj aleti taşıyın.' },
      { name: 'Offline harita indirilmiş', critical: true, detail: 'GSM çekmeyen bölgeler için uygulama içinden indirin.' },
      { name: 'Pusula (fiziksel)', detail: 'Batarya bittiğinde rotayı bulmak için.' },
    ],
  },
  {
    category: 'Giysi & Koruma',
    icon: '🧥',
    items: [
      { name: 'Hafif yağmurluk / rüzgarlık', detail: 'Ani hava değişimlerine karşı 200g altı olması yeterli.' },
      { name: 'Güneş kremi SPF50+', detail: 'Muğla güneşi yoğundur. Her 2 saatte tekrarlayın.' },
      { name: 'Şapka veya bere (mevsime göre)', detail: 'Sıcakta güneş çarpmayı, soğukta ısı kaybını önler.' },
    ],
  },
];

const EQUIPMENT_CYCLING = [
  {
    category: 'Güvenlik & Koruma',
    icon: '⛑️',
    items: [
      { name: 'Onaylı bisiklet kaskı (EN1078)', critical: true, detail: 'Kask olmadan ormanlık alanda sürüş tehlikelidir.' },
      { name: 'Eldiven (padded)', detail: 'Uzun sürüşlerde el uyuşmasını önler, düşmede korur.' },
      { name: 'Reflektörlü yelek veya bant', critical: true, detail: 'Orman yollarında köy araçlarına görünür olmak için.' },
    ],
  },
  {
    category: 'Teknik & Tamir',
    icon: '🔧',
    items: [
      { name: 'Yedek iç lastik (aynı beden)', critical: true, detail: 'Antik arazilerde diken patlağı sık görülür.' },
      { name: 'Mini pompa (taşınabilir)', critical: true, detail: 'CO2 kartuşlu veya mekanik, çantaya sığan.' },
      { name: 'Tamir kiti (yama, zımpara, yapıştırıcı)', detail: 'Birden fazla patlak için.' },
      { name: 'Çok fonksiyonlu bisiklet anahtarı', detail: 'Allen anahtar seti, zincir kılavuzu için.' },
    ],
  },
  {
    category: 'Aydınlatma',
    icon: '💡',
    items: [
      { name: 'Ön ışık (şarj edilmiş)', critical: true, detail: 'Orman gölgelerinde yol görüşü için.' },
      { name: 'Arka kırmızı yanıp söner ışık', detail: 'Arka görünürlük için.' },
    ],
  },
  {
    category: 'Su & Beslenme',
    icon: '💧',
    items: [
      { name: 'Su matarası / bisiklet şişesi (min 1.5L)', critical: true, detail: 'Bisiklet çantasına monte edilebilir şişe.' },
      { name: 'Enerji jeli veya bar', detail: 'Uzun çıkışlarda glikojen takviyesi.' },
    ],
  },
];

// ── Pre-departure checklist ───────────────────────────────────
const PRE_DEPARTURE_CHECKS = [
  { id: 'water', icon: '💧', text: 'Su kaynağım yeterli mi? (Min. 2L)', critical: true },
  { id: 'charge', icon: '🔋', text: 'Telefon şarjım %80 veya üzerinde mi?', critical: true },
  { id: 'offline', icon: '📵', text: 'Bu rotanın offline haritasını indirdim mi?', critical: true },
  { id: 'shoes', icon: '👟', text: 'Bilekli yürüyüş ayakkabım / kaskım var mı?', critical: true },
  { id: 'medical', icon: '🩺', text: 'Tıbbi profilim ve ICE kişilerim güncel mi?', critical: true },
  { id: 'whistle', icon: '📯', text: 'Düdük ve kafa lambam yanımda mı?' },
  { id: 'weather', icon: '🌦️', text: 'Hava durumunu kontrol ettim mi?' },
  { id: 'emergency', icon: '📞', text: 'Yakınlarıma çıkış saatimi ve rotamı söyledim mi?' },
  { id: 'food', icon: '🍫', text: 'Yeterli yiyecek aldım mı? (Min. 300kcal rezerv)' },
  { id: 'lnt', icon: '🌿', text: 'Çöp torbasını yanıma aldım mı? (LNT)' },
];

interface Props {
  routeType?: 'hiking' | 'cycling';
  onClose: () => void;
  onReady?: () => void;
}

export const EquipmentChecklist: React.FC<Props> = ({ routeType = 'hiking', onClose, onReady }) => {
  const [activeTab, setActiveTab] = useState<'equipment' | 'checklist'>('equipment');
  const [equipType, setEquipType] = useState<'hiking' | 'cycling'>(routeType);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [expandedCat, setExpandedCat] = useState<string | null>('Ayak & Hareket');

  const equipList = equipType === 'hiking' ? EQUIPMENT_HIKING : EQUIPMENT_CYCLING;
  const criticalChecks = PRE_DEPARTURE_CHECKS.filter(c => c.critical);
  const criticalDone = criticalChecks.every(c => checked.has(c.id));
  const totalDone = PRE_DEPARTURE_CHECKS.filter(c => checked.has(c.id)).length;
  const progress = Math.round((totalDone / PRE_DEPARTURE_CHECKS.length) * 100);

  const toggleCheck = (id: string) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: '#1B4332' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Backpack size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Ekipman Rehberi</h1>
              <p className="text-xs text-green-200">Yola çıkmadan önce kontrol et</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-white/10 rounded-xl p-1 gap-1">
          {(['equipment', 'checklist'] as const).map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className="flex-1 py-2.5 rounded-lg text-xs font-bold transition min-h-[40px]"
              style={{
                background: activeTab === t ? '#fff' : 'transparent',
                color: activeTab === t ? '#1B4332' : 'rgba(255,255,255,0.7)',
              }}
            >
              {t === 'equipment' ? '🎒 Ekipman Listesi' : '✅ Yola Çıkmadan Önce'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {/* EQUIPMENT TAB */}
        {activeTab === 'equipment' && (
          <div className="px-5 py-4 space-y-3">
            {/* Type selector */}
            <div className="flex gap-2">
              <button
                onClick={() => setEquipType('hiking')}
                className="flex-1 py-2.5 rounded-xl border-2 text-sm font-bold transition min-h-[44px]"
                style={{
                  borderColor: equipType === 'hiking' ? '#1B4332' : '#E5E7EB',
                  background: equipType === 'hiking' ? '#F0FDF4' : '#fff',
                  color: equipType === 'hiking' ? '#1B4332' : '#6B7280',
                }}
              >
                🥾 Yürüyüş
              </button>
              <button
                onClick={() => setEquipType('cycling')}
                className="flex-1 py-2.5 rounded-xl border-2 text-sm font-bold transition min-h-[44px]"
                style={{
                  borderColor: equipType === 'cycling' ? '#1B4332' : '#E5E7EB',
                  background: equipType === 'cycling' ? '#F0FDF4' : '#fff',
                  color: equipType === 'cycling' ? '#1B4332' : '#6B7280',
                }}
              >
                🚴 Bisiklet
              </button>
            </div>

            {equipList.map(cat => (
              <div key={cat.category} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <button
                  onClick={() => setExpandedCat(expandedCat === cat.category ? null : cat.category)}
                  className="w-full flex items-center gap-3 p-4 text-left min-h-[56px]"
                >
                  <span className="text-xl">{cat.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{cat.category}</p>
                    <p className="text-xs text-gray-400">{cat.items.length} ürün · {cat.items.filter(i => i.critical).length} kritik</p>
                  </div>
                  {expandedCat === cat.category
                    ? <ChevronRight size={16} className="text-gray-300 rotate-90" />
                    : <ChevronRight size={16} className="text-gray-300" />}
                </button>
                {expandedCat === cat.category && (
                  <div className="divide-y divide-gray-50">
                    {cat.items.map((item, i) => (
                      <div key={i} className="px-4 py-3" style={{ background: item.critical ? '#FFFBF5' : '#fff' }}>
                        <div className="flex items-start gap-2">
                          {item.critical && (
                            <span className="mt-0.5 shrink-0">
                              <AlertTriangle size={13} style={{ color: '#F4A261' }} />
                            </span>
                          )}
                          <div>
                            <p className="text-sm font-semibold" style={{ color: item.critical ? '#92400E' : '#111827' }}>
                              {item.name}
                              {item.critical && <span className="ml-1.5 text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: '#FEF3C7', color: '#D97706' }}>KRİTİK</span>}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{item.detail}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* CHECKLIST TAB */}
        {activeTab === 'checklist' && (
          <div className="px-5 py-4 space-y-4">
            {/* Progress */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold">Hazırlık Durumu</p>
                <span className="text-sm font-bold" style={{ color: criticalDone ? '#1B4332' : '#F4A261' }}>
                  {totalDone}/{PRE_DEPARTURE_CHECKS.length}
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, background: criticalDone ? '#1B4332' : '#F4A261' }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                {!criticalDone
                  ? '⚠️ Kritik maddeler tamamlanmadan yola çıkmayın'
                  : '✅ Kritik kontroller tamamlandı — yola hazırsınız!'}
              </p>
            </div>

            <div className="space-y-2">
              {PRE_DEPARTURE_CHECKS.map(item => (
                <button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className="w-full flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-left min-h-[56px] transition"
                  style={{ background: checked.has(item.id) ? '#F0FDF4' : '#fff' }}
                >
                  <span className="text-xl shrink-0">{item.icon}</span>
                  <p className="flex-1 text-sm font-medium" style={{ color: checked.has(item.id) ? '#1B4332' : '#111827' }}>
                    {item.text}
                    {item.critical && !checked.has(item.id) && (
                      <span className="ml-2 text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: '#FEF3C7', color: '#D97706' }}>Kritik</span>
                    )}
                  </p>
                  {checked.has(item.id)
                    ? <CheckCircle2 size={22} style={{ color: '#1B4332' }} className="shrink-0" />
                    : <Circle size={22} className="text-gray-200 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      {activeTab === 'checklist' && (
        <div className="fixed bottom-0 left-0 right-0 px-5 pb-6 pt-3 bg-white border-t border-gray-100" style={{ maxWidth: 430, margin: '0 auto' }}>
          <button
            onClick={() => { if (onReady) onReady(); onClose(); }}
            disabled={!criticalDone}
            className="w-full py-4 rounded-xl text-white font-bold text-sm min-h-[52px] transition"
            style={{ background: criticalDone ? '#1B4332' : '#D1D5DB' }}
          >
            {criticalDone ? '🚀 Hazırım — Yola Çıkıyorum!' : 'Kritik maddeleri tamamlayın'}
          </button>
        </div>
      )}
    </div>
  );
};
