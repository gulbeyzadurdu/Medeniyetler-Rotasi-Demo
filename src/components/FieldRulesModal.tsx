import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp, AlertTriangle, Shield, Leaf } from 'lucide-react';
import { ROUTES } from '../constants/routes';

// ── LNT Rules per route type ──────────────────────────────────
const GENERAL_LNT = [
  { icon: '🗑️', rule: 'Çöpünüzü doğada bırakmayın', detail: 'Tüm atıklarınızı (organik dahil) yanınıza alın. "Bırakma, Topla" ilkesi.' },
  { icon: '🔥', rule: 'Ateş ve mangal yakmak kesinlikle yasaktır', detail: 'Tüm rota güzergahlarında açık ateş yasaktır. Orman yangını riski çok yüksektir.', critical: true },
  { icon: '🐾', rule: 'Yaban hayatını beslemeyin', detail: 'İnsan yiyeceği vahşi hayvanların sindirim sistemine zarar verir ve bağımlılık yaratır.' },
  { icon: '🛤️', rule: 'Belirlenmiş patikadan çıkmayın', detail: 'Patika dışı yürüyüş bitki örtüsünü tahrip eder ve kaybolma riskini artırır.' },
  { icon: '🚿', rule: 'Su kaynaklarını kirletmeyin', detail: 'Sabun, deterjan ve atık suları doğal su kaynaklarından en az 60m uzakta bırakın.' },
  { icon: '📢', rule: 'Gürültü sınırını aşmayın', detail: 'Yaban hayatını ve diğer ziyaretçileri rahatsız etmemek için sesi kısık tutun.' },
  { icon: '🌱', rule: 'Bitkileri koparmayın ve taşlarla oynanmayın', detail: 'Doğal ortamını bozmak yasaktır. Her şeyi bulduğunuz gibi bırakın.' },
  { icon: '🐕', rule: 'Evcil hayvanlarınızı tasmalı tutun', detail: 'Tasmasız köpekler yaban hayatını korkutup doğal davranışlarını değiştirebilir.' },
];

const GEOFENCED_WARNINGS: Record<string, {
  name: string;
  icon: string;
  color: string;
  rules: { icon: string; text: string; critical?: boolean }[];
}> = {
  leleg: {
    name: 'Leleg Antik Kent Alanları',
    icon: '🏛️',
    color: '#D4A373',
    rules: [
      { icon: '🚫', text: 'Ören yeri içerisinde kamp kurmak ve gecelemek yasaktır.', critical: true },
      { icon: '🏊', text: 'Antik su kanallarına, sarnıçlara ve havuzlara girmek yasaktır.', critical: true },
      { icon: '🧗', text: 'Tarihi eserlerin, duvarların ve taşların üzerine tırmanmak yasaktır.', critical: true },
      { icon: '📸', text: 'Flaşlı fotoğraf çekimi fresk ve mozaiklere zarar verebilir.' },
      { icon: '🔇', text: 'Gürültü ve yüksek sesli müzik kesinlikle yasaktır.' },
      { icon: '🎒', text: 'Herhangi bir tarihi eseri, taşı veya kırığı yanınızda götürmek suçtur.' },
    ],
  },
  karia: {
    name: 'Karia Yolu — Doğa Koruma Alanları',
    icon: '🌿',
    color: '#22C55E',
    rules: [
      { icon: '🚫', text: 'Natura 2000 habitatlarında flora ve fauna tahribatı yasaktır.', critical: true },
      { icon: '🦎', text: 'Caretta caretta yuvalama alanlarına yaklaşmayın (Nisan-Ekim).' },
      { icon: '🎣', text: 'Koruma statüsündeki göl ve dere alanlarında balık avlamak yasaktır.' },
      { icon: '🌾', text: 'Tarım arazilerinden geçişte hasara yol açmayın.' },
    ],
  },
  ecotrails: {
    name: 'Köyceğiz-Dalyan Biyosfer Alanı',
    icon: '🐢',
    color: '#2A9D8F',
    rules: [
      { icon: '🐢', text: 'İztuzu Plajı — Caretta caretta yumurtlama alanı: 20:00–08:00 arası plaj girişi yasaktır.', critical: true },
      { icon: '🚫', text: 'Sulak alanlara araçla ve bisikletle girmek yasaktır.' },
      { icon: '📵', text: 'Drone uçuşu koruma alanı sınırları içinde izne tabidir.' },
      { icon: '🌊', text: 'Tekne bağlamak ve demirleme için belirlenen noktaları kullanın.' },
      { icon: '🦅', text: 'Balıkçıl ve flamingo kolonilerini rahatsız etmeyiniz.' },
    ],
  },
  antik_pedal: {
    name: 'Likya Miras Alanları — Fethiye',
    icon: '🏺',
    color: '#A855F7',
    rules: [
      { icon: '🚫', text: 'Kayaköy hayalet köyündeki binalara izinsiz girmek yasaktır.', critical: true },
      { icon: '🧗', text: 'Likya kaya mezarlarına ve lahitlerin üzerine tırmanmak suçtur.', critical: true },
      { icon: '🚴', text: 'Antik kent içinde bisikletle hız kesmeden geçmek yasaktır.' },
      { icon: '🔦', text: 'Gece aydınlatmasız antik alan ziyareti tehlikelidir ve yasaktır.' },
    ],
  },
  marmaris: {
    name: 'Marmaris Milli Parkı',
    icon: '🌲',
    color: '#16A34A',
    rules: [
      { icon: '🚫', text: 'Milli Park sınırları içinde kamp yapmak izne tabidir.', critical: true },
      { icon: '🔥', text: 'Orman içi piknik alanları dışında ateş yakmak yasaktır.', critical: true },
      { icon: '🐗', text: 'Yaban domuzu, tilki ve yılan gibi yabani hayvanlarla temas kurmayın.' },
      { icon: '🚗', text: 'Motorlu araçlarla patikalara girmek yasaktır.' },
    ],
  },
};

interface Props {
  routeId?: string;
  onClose: () => void;
}

export const FieldRulesModal: React.FC<Props> = ({ routeId, onClose }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('general');
  const [acceptedLNT, setAcceptedLNT] = useState(false);

  const route = routeId ? ROUTES.find(r => r.id === routeId) : null;
  const geofenced = routeId ? GEOFENCED_WARNINGS[routeId] : null;

  const toggle = (id: string) => setExpandedSection(prev => prev === id ? null : id);

  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Leaf size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Saha Kuralları</h1>
              <p className="text-xs text-green-200">Leave No Trace · İz Bırakma Politikası</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <X size={18} className="text-white" />
          </button>
        </div>
        {route && (
          <div className="bg-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
            <span className="text-lg">{route.icon}</span>
            <span className="text-sm font-medium text-white">{route.name} için özel kurallar aktif</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 pb-8">

        {/* Geofenced Warnings */}
        {geofenced && (
          <div>
            <button
              onClick={() => toggle('geo')}
              className="w-full flex items-center justify-between p-4 rounded-2xl text-left min-h-[56px]"
              style={{ background: geofenced.color + '18', border: `2px solid ${geofenced.color}40` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{geofenced.icon}</span>
                <div>
                  <p className="text-sm font-bold" style={{ color: '#111827' }}>{geofenced.name}</p>
                  <p className="text-xs" style={{ color: geofenced.color }}>Konum bazlı özel uyarılar — {geofenced.rules.length} kural</p>
                </div>
              </div>
              {expandedSection === 'geo' ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
            </button>
            {expandedSection === 'geo' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-1 divide-y divide-gray-50">
                {geofenced.rules.map((r, i) => (
                  <div key={i} className={`flex items-start gap-3 p-4 ${r.critical ? '' : ''}`}
                    style={{ background: r.critical ? '#FFF5F5' : '#fff' }}>
                    <span className="text-xl shrink-0 leading-snug">{r.icon}</span>
                    <p className={`text-sm leading-relaxed ${r.critical ? 'font-semibold' : ''}`}
                      style={{ color: r.critical ? '#991B1B' : '#374151' }}>{r.text}</p>
                    {r.critical && (
                      <span className="shrink-0 text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: '#FEE2E2', color: '#E63946' }}>KRİTİK</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* General LNT */}
        <div>
          <button
            onClick={() => toggle('general')}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 shadow-sm text-left min-h-[56px]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#F0FDF4' }}>
                <Shield size={18} style={{ color: '#1B4332' }} />
              </div>
              <div>
                <p className="text-sm font-bold">Genel Saha Kuralları (LNT)</p>
                <p className="text-xs text-gray-400">Tüm rotalarda geçerli · {GENERAL_LNT.length} kural</p>
              </div>
            </div>
            {expandedSection === 'general' ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
          </button>
          {expandedSection === 'general' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-1 divide-y divide-gray-50">
              {GENERAL_LNT.map((r, i) => (
                <div key={i} className="p-4" style={{ background: r.critical ? '#FFF5F5' : '#fff' }}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl shrink-0">{r.icon}</span>
                    <div>
                      <p className={`text-sm font-semibold ${r.critical ? 'text-red-800' : ''}`}
                        style={{ color: r.critical ? '#991B1B' : '#111827' }}>{r.rule}</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{r.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LNT Pledge */}
        <button
          onClick={() => setAcceptedLNT(!acceptedLNT)}
          className="w-full flex items-start gap-3 p-4 rounded-2xl border-2 transition text-left"
          style={{
            borderColor: acceptedLNT ? '#1B4332' : '#E5E7EB',
            background: acceptedLNT ? '#F0FDF4' : '#fff',
          }}
        >
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition`}
            style={{ borderColor: acceptedLNT ? '#1B4332' : '#D1D5DB', background: acceptedLNT ? '#1B4332' : '#fff' }}>
            {acceptedLNT && <span className="text-white text-xs font-bold">✓</span>}
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: '#1B4332' }}>LNT Taahhüdü</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              Rotada bu kurallara uyacağımı, doğal ve kültürel mirası gelecek nesillere aktarmak için
              "İz Bırakma" ilkesine bağlı kalacağımı taahhüt ediyorum.
            </p>
          </div>
        </button>

        {acceptedLNT && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl p-3 fade-in">
            <span className="text-green-600 text-lg">🌿</span>
            <p className="text-xs font-semibold text-green-700">Teşekkürler! Doğa Dostu rozeti için adayısınız.</p>
          </div>
        )}
      </div>
    </div>
  );
};
