import React, { useState } from 'react';
import { Plus, Trash2, ChevronRight, Heart } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';
import type { MedicalProfile, BloodType, ICEContact } from '../types';

const BLOOD_TYPES: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', '0+', '0-'];

const CHRONIC_OPTIONS = [
  'Diyabet', 'Astım', 'KOAH', 'Hipertansiyon', 'Kalp Hastalığı',
  'Epilepsi', 'Tiroid', 'Anemi', 'Böbrek Hastalığı', 'Depresyon',
];

const ALLERGY_OPTIONS = [
  'Penisilin', 'Aspirin', 'İbuprofen', 'Sülfamid', 'Arı Sokması',
  'Lateks', 'Fındık/Fıstık', 'Glüten', 'Süt/Laktoz', 'Deniz Ürünleri',
];

const RELATIONSHIP_OPTIONS = ['Eş', 'Anne', 'Baba', 'Kardeş', 'Arkadaş', 'Çocuk', 'Diğer'];

export const MedicalProfileForm: React.FC = () => {
  const { user, updateMedicalProfile } = useAuthStore();
  const { navigate } = useAppStore();

  const med = user?.medicalProfile;
  const [bloodType, setBloodType] = useState<BloodType>(med?.bloodType ?? 'A+');
  const [chronic, setChronic] = useState<string[]>(med?.chronicDiseases ?? []);
  const [allergies, setAllergies] = useState<string[]>(med?.allergies ?? []);
  const [meds, setMeds] = useState<string[]>(med?.regularMedications ?? []);
  const [notes, setNotes] = useState(med?.additionalNotes ?? '');
  const [iceContacts, setIceContacts] = useState<ICEContact[]>(med?.iceContacts ?? []);
  const [newMed, setNewMed] = useState('');
  const [newICE, setNewICE] = useState<ICEContact>({ fullName: '', relationship: 'Eş', phoneNumber: '' });
  const [showICEForm, setShowICEForm] = useState(false);

  const toggleItem = (list: string[], item: string, setter: (v: string[]) => void) => {
    setter(list.includes(item) ? list.filter(x => x !== item) : [...list, item]);
  };

  const addMed = () => {
    if (newMed.trim()) {
      setMeds([...meds, newMed.trim()]);
      setNewMed('');
    }
  };

  const addICE = () => {
    if (!newICE.fullName || !newICE.phoneNumber) return;
    setIceContacts([...iceContacts, { ...newICE }]);
    setNewICE({ fullName: '', relationship: 'Eş', phoneNumber: '' });
    setShowICEForm(false);
  };

  const handleSave = () => {
    const profile: MedicalProfile = {
      bloodType,
      chronicDiseases: chronic,
      allergies,
      regularMedications: meds,
      additionalNotes: notes,
      iceContacts,
    };
    updateMedicalProfile(profile);
    navigate('home');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: '#1B4332' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Heart size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Tıbbi Profilim</h1>
            <p className="text-xs text-green-200">ICE — In Case of Emergency</p>
          </div>
        </div>
        <p className="text-xs text-green-100 mt-3 bg-white/10 rounded-xl p-3">
          🔒 Bu bilgiler yalnızca cihazınızda şifreli saklanır. Sadece SOS durumunda 112/AKUT ekiplerine iletilir.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {/* Blood Type */}
        <Section title="🩸 Kan Grubu">
          <div className="grid grid-cols-4 gap-2">
            {BLOOD_TYPES.map(bt => (
              <button
                key={bt}
                onClick={() => setBloodType(bt)}
                className="py-3 rounded-xl text-sm font-bold border-2 transition min-h-[48px]"
                style={{
                  borderColor: bloodType === bt ? '#E63946' : '#E5E7EB',
                  background: bloodType === bt ? '#FEF2F2' : '#fff',
                  color: bloodType === bt ? '#E63946' : '#374151',
                }}
              >
                {bt}
              </button>
            ))}
          </div>
        </Section>

        {/* Chronic Diseases */}
        <Section title="💊 Kronik Rahatsızlıklar">
          <div className="flex flex-wrap gap-2">
            {CHRONIC_OPTIONS.map(item => (
              <TagButton
                key={item}
                label={item}
                active={chronic.includes(item)}
                onClick={() => toggleItem(chronic, item, setChronic)}
                activeColor="#1B4332"
              />
            ))}
          </div>
        </Section>

        {/* Allergies */}
        <Section title="⚠️ Alerjiler">
          <div className="flex flex-wrap gap-2">
            {ALLERGY_OPTIONS.map(item => (
              <TagButton
                key={item}
                label={item}
                active={allergies.includes(item)}
                onClick={() => toggleItem(allergies, item, setAllergies)}
                activeColor="#F4A261"
              />
            ))}
          </div>
        </Section>

        {/* Medications */}
        <Section title="💉 Düzenli İlaçlar">
          <div className="flex gap-2 mb-2">
            <input
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none"
              placeholder="İlaç adı girin..."
              value={newMed}
              onChange={e => setNewMed(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addMed()}
            />
            <button
              onClick={addMed}
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
              style={{ background: '#2A9D8F' }}
            >
              <Plus size={20} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {meds.map((m, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-teal-50 border border-teal-200 rounded-full px-3 py-1.5">
                <span className="text-xs font-medium text-teal-800">{m}</span>
                <button onClick={() => setMeds(meds.filter((_, idx) => idx !== i))}>
                  <Trash2 size={12} className="text-teal-500" />
                </button>
              </div>
            ))}
          </div>
        </Section>

        {/* Additional Notes */}
        <Section title="📝 Ek Notlar">
          <textarea
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none resize-none"
            rows={3}
            placeholder="Arama kurtarma ekiplerine iletmek istediğiniz ek bilgi..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </Section>

        {/* ICE Contacts */}
        <Section title="📞 Acil Durum Kişileri (ICE)">
          <div className="space-y-2 mb-3">
            {iceContacts.map((c, i) => (
              <div key={i} className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl p-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: '#1B4332' }}>
                  {c.fullName[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{c.fullName}</p>
                  <p className="text-xs text-gray-500">{c.relationship} · {c.phoneNumber}</p>
                </div>
                <button onClick={() => setIceContacts(iceContacts.filter((_, idx) => idx !== i))}>
                  <Trash2 size={16} className="text-red-400" />
                </button>
              </div>
            ))}
          </div>

          {iceContacts.length < 3 && !showICEForm && (
            <button
              onClick={() => setShowICEForm(true)}
              className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-400 flex items-center justify-center gap-2 min-h-[48px]"
            >
              <Plus size={16} />
              Kişi Ekle ({iceContacts.length}/3)
            </button>
          )}

          {showICEForm && (
            <div className="border border-gray-200 rounded-xl p-4 space-y-3 bg-white">
              <input
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none"
                placeholder="Ad Soyad"
                value={newICE.fullName}
                onChange={e => setNewICE({ ...newICE, fullName: e.target.value })}
              />
              <select
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none bg-white"
                value={newICE.relationship}
                onChange={e => setNewICE({ ...newICE, relationship: e.target.value })}
              >
                {RELATIONSHIP_OPTIONS.map(r => <option key={r}>{r}</option>)}
              </select>
              <input
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none"
                placeholder="+90 555 000 0000"
                type="tel"
                value={newICE.phoneNumber}
                onChange={e => setNewICE({ ...newICE, phoneNumber: e.target.value })}
              />
              <div className="flex gap-2">
                <button
                  onClick={addICE}
                  className="flex-1 py-2.5 rounded-xl text-white text-sm font-bold min-h-[44px]"
                  style={{ background: '#1B4332' }}
                >
                  Ekle
                </button>
                <button
                  onClick={() => setShowICEForm(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium min-h-[44px]"
                  style={{ background: '#F3F4F6', color: '#6B7280' }}
                >
                  İptal
                </button>
              </div>
            </div>
          )}
        </Section>
      </div>

      {/* Save */}
      <div className="px-5 pb-8 pt-4 bg-white border-t border-gray-100 space-y-2">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 min-h-[52px]"
          style={{ background: '#1B4332' }}
        >
          Profili Kaydet & Uygulamaya Gir <ChevronRight size={18} />
        </button>
        <button
          onClick={() => navigate('home')}
          className="w-full py-3 text-sm font-medium min-h-[44px]"
          style={{ color: '#9CA3AF' }}
        >
          Şimdi Değil, Atla
        </button>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <p className="text-sm font-bold mb-3" style={{ color: '#111827' }}>{title}</p>
    {children}
  </div>
);

const TagButton: React.FC<{ label: string; active: boolean; onClick: () => void; activeColor: string }> = ({
  label, active, onClick, activeColor
}) => (
  <button
    onClick={onClick}
    className="px-3 py-2 rounded-full text-xs font-medium border transition min-h-[36px]"
    style={{
      borderColor: active ? activeColor : '#E5E7EB',
      background: active ? activeColor + '15' : '#fff',
      color: active ? activeColor : '#6B7280',
    }}
  >
    {label}
  </button>
);
