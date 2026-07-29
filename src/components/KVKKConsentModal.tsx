import React, { useState } from 'react';
import { Shield, CheckCircle2, Circle, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';

export const KVKKConsentModal: React.FC = () => {
  const { updateConsents, user } = useAuthStore();
  const { navigate } = useAppStore();

  const saved = user?.legalConsents;

  const [expanded, setExpanded] = useState(false);
  const [locationConsent, setLocationConsent] = useState(saved?.locationConsent ?? false);
  const [healthConsent, setHealthConsent] = useState(saved?.healthDataConsent ?? false);
  const [emergencyConsent, setEmergencyConsent] = useState(saved?.emergencyDataSharingConsent ?? false);
  const [marketingConsent, setMarketingConsent] = useState(saved?.marketingConsent ?? false);

  const allMandatory = locationConsent && healthConsent && emergencyConsent;

  const handleApprove = () => {
    updateConsents({
      locationConsent,
      healthDataConsent: healthConsent,
      emergencyDataSharingConsent: emergencyConsent,
      marketingConsent,
    });
    navigate('medical');
  };

  const handleSkip = () => {
    navigate('home');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Shield size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">KVKK Aydınlatma Metni</h1>
            <p className="text-xs text-green-200">6698 Sayılı Kişisel Verilerin Korunması Kanunu</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {/* Legal Text Toggle */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between p-4 text-left min-h-[56px]"
          >
            <span className="text-sm font-semibold" style={{ color: '#111827' }}>
              📄 Tam Metni Görüntüle
            </span>
            {expanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
          </button>
          {expanded && (
            <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed border-t border-gray-50 pt-3 space-y-2">
              <p><strong>Veri Sorumlusu:</strong> Muğla Büyükşehir Belediyesi / Medeniyetler Rotası Projesi</p>
              <p><strong>İşlenen Veriler:</strong> Konum (GPS), tıbbi durum (kan grubu, kronik rahatsızlıklar, alerjiler), acil durum kişi bilgileri, kimlik verileri.</p>
              <p><strong>İşleme Amaçları:</strong> Canlı rota takibi, arama-kurtarma operasyonlarında koordinasyon, meteoroloji güvenlik uyarıları ve yerel ekonomi entegrasyonu.</p>
              <p><strong>Hukuki Dayanaklar:</strong> KVKK md. 5/2(a) açık rıza; md. 6/2(a) sağlık verisi açık rızası; md. 5/2(f) meşru menfaat.</p>
              <p><strong>Aktarım:</strong> SOS durumunda 112 Acil Çağrı Merkezi ve AKUT ekiplerine; yasal zorunluluk halinde yetkili kamu kurumlarına.</p>
              <p><strong>Saklama Süresi:</strong> Aktif üyelik boyunca; üyelik silindiğinde 30 gün içinde imha edilir.</p>
              <p><strong>Haklarınız:</strong> KVKK md. 11 kapsamında bilgi alma, düzeltme, silme, itiraz ve veri taşınabilirliği haklarına sahipsiniz.</p>
            </div>
          )}
        </div>

        {/* Consent Checkboxes */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-4">
          <p className="text-sm font-bold" style={{ color: '#111827' }}>Onay Seçenekleri</p>

          <ConsentRow
            checked={locationConsent}
            onChange={setLocationConsent}
            required
            label="Konum verilerimin canlı takip ve güvenlik amacıyla işlenmesine izin veriyorum."
            detail="GPS koordinatlarınız yalnızca aktif takip sırasında işlenir."
          />
          <ConsentRow
            checked={healthConsent}
            onChange={setHealthConsent}
            required
            label="Tıbbi ve sağlık bilgilerimin sisteme kaydedilmesine izin veriyorum."
            detail="Kan grubu, alerjiler ve kronik rahatsızlıklar yalnızca cihazınızda şifreli saklanır."
          />
          <ConsentRow
            checked={emergencyConsent}
            onChange={setEmergencyConsent}
            required
            label="Acil durumda tıbbi bilgilerimin 112/AKUT ekipleriyle paylaşılmasına izin veriyorum."
            detail="Yalnızca SOS butonu aktifleştiğinde otomatik iletilir."
          />
          <ConsentRow
            checked={marketingConsent}
            onChange={setMarketingConsent}
            required={false}
            label="Saha etkinlikleri ve meteoroloji ikaz bildirimleri almak istiyorum."
            detail="İsteğe bağlı — dilediğiniz zaman geri alabilirsiniz."
          />
        </div>

        {/* Warning */}
        {!allMandatory && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-3">
            <X size={16} className="text-red-500 mt-0.5 shrink-0" />
            <p className="text-xs text-red-700">
              Canlı GPS takibi ve SOS özelliği için 3 zorunlu onay kutusu işaretlenmelidir.
            </p>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="px-5 pb-8 pt-4 space-y-3 bg-white border-t border-gray-100">
        <button
          onClick={handleApprove}
          disabled={!allMandatory}
          className="w-full py-4 rounded-xl font-bold text-sm text-white transition active:scale-95 min-h-[52px]"
          style={{ background: allMandatory ? '#1B4332' : '#D1D5DB' }}
        >
          {allMandatory
            ? (saved?.kvkkApproved ? '✓ Güncelle & Devam Et' : '✓ Onaylıyorum & Devam Et')
            : 'Zorunlu Onayları Tamamlayın'}
        </button>
        <button
          onClick={handleSkip}
          className="w-full py-3.5 rounded-xl text-sm font-medium min-h-[48px]"
          style={{ color: '#6B7280', background: '#F9FAFB' }}
        >
          Şimdi Değil (Kısıtlı Erişim)
        </button>
      </div>
    </div>
  );
};

interface ConsentRowProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  required: boolean;
  label: string;
  detail: string;
}

const ConsentRow: React.FC<ConsentRowProps> = ({ checked, onChange, required, label, detail }) => (
  <button
    onClick={() => onChange(!checked)}
    className="flex items-start gap-3 w-full text-left min-h-[48px]"
  >
    <div className="mt-0.5 shrink-0">
      {checked
        ? <CheckCircle2 size={22} style={{ color: '#1B4332' }} />
        : <Circle size={22} className="text-gray-300" />}
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium" style={{ color: '#111827' }}>
        {label}
        {required && <span className="ml-1 text-xs text-red-500 font-bold">(Zorunlu)</span>}
      </p>
      <p className="text-xs text-gray-400 mt-0.5">{detail}</p>
    </div>
  </button>
);
