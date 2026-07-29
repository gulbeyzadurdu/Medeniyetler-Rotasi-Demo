import React, { useState } from 'react';
import { Mail, Phone, User, Eye, EyeOff, Loader2, UserPlus } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useAppStore } from '../store/useAppStore';

type TabType = 'email' | 'sms' | 'guest';
type AuthMode = 'login' | 'register';

const DEMO_USER = {
  fullName: 'Ahmet Yılmaz',
  email: 'ahmet@demo.com',
  password: 'demo123',
};

export const AuthModal: React.FC = () => {
  const [tab, setTab] = useState<TabType>('email');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { login, loginAsGuest } = useAuthStore();
  const { navigate } = useAppStore();

  const switchMode = (mode: AuthMode) => {
    setAuthMode(mode);
    setErrors({});
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (tab === 'email') {
      if (authMode === 'register' && !fullName.trim()) e.fullName = 'Ad Soyad zorunludur';
      if (!email.includes('@')) e.email = 'Geçerli e-posta giriniz';
      if (password.length < 6) e.password = 'Şifre en az 6 karakter olmalıdır';
      if (authMode === 'register' && password !== confirmPassword) {
        e.confirmPassword = 'Şifreler eşleşmiyor';
      }
    }
    if (tab === 'sms') {
      if (!fullName.trim()) e.fullName = 'Ad Soyad zorunludur';
      if (phone.length < 10) e.phone = 'Geçerli telefon numarası giriniz';
      if (otpSent && otpCode.length !== 6) e.otp = '6 haneli kodu giriniz';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleEmailSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    login('EMAIL_PASSWORD', fullName || 'Kullanıcı', email);
    setLoading(false);
    navigate('kvkk');
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    login('EMAIL_PASSWORD', DEMO_USER.fullName, DEMO_USER.email);
    setLoading(false);
    navigate('kvkk');
  };

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      setErrors({ phone: 'Geçerli telefon numarası giriniz' });
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setOtpSent(true);
    setLoading(false);
  };

  const handleOTPLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    login('SMS_OTP', fullName, undefined, phone);
    setLoading(false);
    navigate('kvkk');
  };

  const handleGuest = () => {
    loginAsGuest();
    navigate('home');
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'email', label: 'E-posta', icon: <Mail size={16} /> },
    { id: 'sms', label: 'SMS OTP', icon: <Phone size={16} /> },
    { id: 'guest', label: 'Misafir', icon: <User size={16} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(160deg, #1B4332 0%, #2d6a4f 40%, #1B4332 100%)' }}>
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-16 pb-6 text-center">
        <div className="text-6xl mb-4">🏛️</div>
        <h1 className="text-3xl font-bold text-white mb-1">Medeniyetler Rotası</h1>
        <p className="text-sm font-medium mb-1" style={{ color: '#D4A373' }}>Muğla · Türkiye</p>
        <p className="text-xs text-green-200 opacity-80">Doğal güzellikler. Antik miras. Eşsiz rotalar.</p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-8 shadow-2xl">
        <h2 className="text-xl font-bold text-center mb-1" style={{ color: '#111827' }}>Hoş Geldiniz</h2>
        <p className="text-xs text-gray-500 text-center mb-4">Keşfe başlamak için giriş yapın veya kayıt olun</p>

        {/* Demo Login Banner */}
        <button
          onClick={handleDemoLogin}
          disabled={loading}
          className="w-full flex items-center gap-3 rounded-2xl p-3.5 mb-4 border-2 text-left transition active:scale-98"
          style={{ background: '#F0FDF4', borderColor: '#1B4332' }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-base font-black text-white shrink-0"
            style={{ background: '#1B4332' }}
          >
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold" style={{ color: '#1B4332' }}>Demo Hesabıyla Giriş Yap</p>
            <p className="text-xs text-gray-500 truncate">{DEMO_USER.email} · şifre: {DEMO_USER.password}</p>
          </div>
          <span className="text-xs font-bold px-2 py-1 rounded-full shrink-0" style={{ background: '#D4A373', color: '#fff' }}>DEMO</span>
        </button>

        {/* Method Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-4 gap-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setErrors({}); }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all min-h-[44px]"
              style={{
                background: tab === t.id ? '#1B4332' : 'transparent',
                color: tab === t.id ? '#fff' : '#6B7280',
              }}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Giriş / Kaydol toggle — email & sms only */}
        {tab !== 'guest' && (
          <div className="flex bg-gray-50 border border-gray-200 rounded-xl p-1 mb-4 gap-1">
            <button
              onClick={() => switchMode('login')}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all min-h-[36px]"
              style={{
                background: authMode === 'login' ? '#fff' : 'transparent',
                color: authMode === 'login' ? '#1B4332' : '#9CA3AF',
                boxShadow: authMode === 'login' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              Giriş Yap
            </button>
            <button
              onClick={() => switchMode('register')}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all min-h-[36px]"
              style={{
                background: authMode === 'register' ? '#fff' : 'transparent',
                color: authMode === 'register' ? '#1B4332' : '#9CA3AF',
                boxShadow: authMode === 'register' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              <UserPlus size={13} />
              Kaydol
            </button>
          </div>
        )}

        {/* Email Tab */}
        {tab === 'email' && (
          <div className="space-y-3">
            {authMode === 'register' && (
              <div>
                <input
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition"
                  placeholder="Ad Soyad"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>
            )}
            <div>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition"
                placeholder="E-posta adresi"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div className="relative">
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition pr-12"
                placeholder="Şifre"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 min-touch flex items-center justify-center"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            {authMode === 'register' && (
              <div className="relative">
                <input
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition pr-12"
                  placeholder="Şifre Tekrar"
                  type={showConfirmPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                />
                <button
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 min-touch flex items-center justify-center"
                >
                  {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>
            )}
            <button
              onClick={handleEmailSubmit}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition active:scale-95 min-h-[48px]"
              style={{ background: '#1B4332' }}
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : authMode === 'register' ? 'Kayıt Ol' : 'Giriş Yap'}
            </button>
            {authMode === 'login' && (
              <p className="text-xs text-center text-gray-400">
                Hesabın yok mu?{' '}
                <button onClick={() => switchMode('register')} className="font-semibold underline" style={{ color: '#1B4332' }}>
                  Kaydol
                </button>
              </p>
            )}
            {authMode === 'register' && (
              <p className="text-xs text-center text-gray-400">
                Zaten üye misin?{' '}
                <button onClick={() => switchMode('login')} className="font-semibold underline" style={{ color: '#1B4332' }}>
                  Giriş Yap
                </button>
              </p>
            )}
          </div>
        )}

        {/* SMS OTP Tab */}
        {tab === 'sms' && (
          <div className="space-y-3">
            <div>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition"
                placeholder="Ad Soyad"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
              />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition"
                placeholder="+90 555 000 0000"
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
              <button
                onClick={handleSendOTP}
                disabled={loading || otpSent}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap min-h-[48px]"
                style={{ background: otpSent ? '#9CA3AF' : '#2A9D8F' }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : otpSent ? 'Gönderildi' : 'Kod Gönder'}
              </button>
            </div>
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
            {otpSent && (
              <div>
                <input
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-800 transition text-center tracking-widest text-lg"
                  placeholder="• • • • • •"
                  maxLength={6}
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value.replace(/\D/g, ''))}
                />
                {errors.otp && <p className="text-red-500 text-xs mt-1">{errors.otp}</p>}
                <p className="text-xs text-gray-400 text-center mt-1">Demo: herhangi 6 rakam giriniz</p>
              </div>
            )}
            <button
              onClick={otpSent ? handleOTPLogin : handleSendOTP}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 min-h-[48px]"
              style={{ background: '#1B4332' }}
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : otpSent ? 'Doğrula & Giriş Yap' : 'Kod Gönder'}
            </button>
          </div>
        )}

        {/* Guest Tab */}
        {tab === 'guest' && (
          <div className="text-center space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left">
              <p className="text-sm font-semibold text-amber-800 mb-2">⚠️ Misafir Modu Kısıtlamaları</p>
              <ul className="text-xs text-amber-700 space-y-1.5">
                <li>• Harita ve rotaları görüntüleyebilirsiniz</li>
                <li className="text-red-600 font-medium">• Canlı GPS takibi kullanılamaz</li>
                <li className="text-red-600 font-medium">• SOS acil durum özelliği kullanılamaz</li>
                <li className="text-red-600 font-medium">• Dijital pasaport damgası kazanılamaz</li>
              </ul>
            </div>
            <button
              onClick={handleGuest}
              className="w-full py-3.5 rounded-xl font-bold text-sm min-h-[48px]"
              style={{ background: '#F3F4F6', color: '#374151' }}
            >
              Misafir Olarak Devam Et
            </button>
          </div>
        )}

        <p className="text-xs text-gray-400 text-center mt-4">
          Devam ederek{' '}
          <span className="underline cursor-pointer" style={{ color: '#1B4332' }}>Kullanım Şartlarını</span>
          {' '}kabul etmiş olursunuz.
        </p>
      </div>
    </div>
  );
};
