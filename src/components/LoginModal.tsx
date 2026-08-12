import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Key, ShieldCheck, Fingerprint, X, User } from 'lucide-react';
import { UserRole } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { login, accounts, is2FAActive, isBiometricActive } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('musyrif');
  const [pinInput, setPinInput] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [step, setStep] = useState<'pin' | '2fa' | 'biometric'>('pin');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (is2FAActive && step === 'pin') {
      // Advance to 2FA step
      setStep('2fa');
      return;
    }

    const success = login(pinInput, selectedRole);
    if (success) {
      setPinInput('');
      setTwoFactorCode('');
      setStep('pin');
      onClose();
    } else {
      setErrorMsg('PIN / Password salah. Silakan coba lagi.');
    }
  };

  const handleBiometricSimulate = () => {
    // Pick first account of selected role
    const acc = accounts.find(a => a.role === selectedRole);
    if (acc) {
      login(acc.pin, selectedRole);
      onClose();
    }
  };

  const quickSelectProfile = (pin: string, role: UserRole) => {
    setPinInput(pin);
    setSelectedRole(role);
    login(pin, role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-2xl mx-auto flex items-center justify-center text-white text-2xl shadow-lg mb-3">
            📖
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Autentikasi Pengguna MTQ</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Masukkan PIN Akses Guru, Bendahara, atau Koordinator untuk Keamanan Data
          </p>
        </div>

        {/* Quick Role Selection Tabs */}
        <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl mb-5">
          {(['musyrif', 'bendahara', 'koordinator', 'admin'] as UserRole[]).map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setSelectedRole(r)}
              className={`py-1.5 text-xs font-semibold rounded-xl capitalize transition ${
                selectedRole === r
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-600 dark:text-rose-300 text-xs text-center font-medium">
            {errorMsg}
          </div>
        )}

        {step === 'pin' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                PIN Akses Pengguna
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={pinInput}
                  onChange={e => setPinInput(e.target.value)}
                  placeholder="Masukkan 4 Digit PIN..."
                  maxLength={6}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold tracking-widest text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Masuk Aplikasi
            </button>
          </form>
        )}

        {step === '2fa' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="text-center">
              <ShieldCheck className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Verifikasi Autentikasi Dua Faktor (2FA)
              </p>
              <p className="text-[11px] text-slate-400">Kode verifikasi telah dikirimkan ke perangkat terdaftar.</p>
            </div>
            <div>
              <input
                type="text"
                value={twoFactorCode}
                onChange={e => setTwoFactorCode(e.target.value)}
                placeholder="Kode 6 digit (contoh: 123456)..."
                className="w-full text-center py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold tracking-widest text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition shadow-md"
            >
              Konfirmasi Verifikasi 2FA
            </button>
          </form>
        )}

        {/* Biometric simulation button */}
        {isBiometricActive && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
            <button
              onClick={handleBiometricSimulate}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center justify-center gap-1.5 mx-auto"
            >
              <Fingerprint className="w-5 h-5 text-teal-500" />
              Masuk dengan Biometrik / Sidik Jari
            </button>
          </div>
        )}

        {/* Quick Testing Profiles Helper */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
          <p className="text-[11px] font-semibold text-slate-400 mb-2">⚡ Akses Cepat Demo Profil:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => quickSelectProfile('1234', 'musyrif')}
              className="p-2 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 rounded-xl text-left transition border border-emerald-200/50"
            >
              <div className="font-bold">🌸 Syahda Nisa (Musyrif)</div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400">PIN: 1234</div>
            </button>

            <button
              onClick={() => quickSelectProfile('5555', 'bendahara')}
              className="p-2 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-200 rounded-xl text-left transition border border-amber-200/50"
            >
              <div className="font-bold">💰 Bendahara (Ibu Rahma)</div>
              <div className="text-[10px] text-amber-600 dark:text-amber-400">PIN: 5555</div>
            </button>

            <button
              onClick={() => quickSelectProfile('7777', 'koordinator')}
              className="p-2 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 rounded-xl text-left transition border border-indigo-200/50"
            >
              <div className="font-bold">👑 Ust. Ahmad (Koordinator)</div>
              <div className="text-[10px] text-indigo-600 dark:text-indigo-400">PIN: 7777</div>
            </button>

            <button
              onClick={() => quickSelectProfile('9999', 'admin')}
              className="p-2 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-200 rounded-xl text-left transition border border-purple-200/50"
            >
              <div className="font-bold">⚙️ Admin MTQ</div>
              <div className="text-[10px] text-purple-600 dark:text-purple-400">PIN: 9999</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
