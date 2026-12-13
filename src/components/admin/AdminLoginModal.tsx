import React, { useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  LogOut,
  CheckCircle2,
  ArrowLeft,
  UserPlus,
  KeyRound,
} from 'lucide-react';
import { PRIMARY_ADMIN_EMAIL, useCms } from '../../context/CmsContext';
import { BrandLogo } from '../BrandLogo';

interface AdminLoginPageProps {
  onBackHome: () => void;
}

type AuthTabMode = 'login' | 'activate';

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onBackHome }) => {
  const {
    currentUser,
    isAdmin,
    loginWithAdminId,
    loginWithGoogle,
    registerAdminAccount,
    resetAdminPassword,
    logoutAdmin,
  } = useCms();

  const [tabMode, setTabMode] = useState<AuthTabMode>('login');
  const [adminEmail, setAdminEmail] = useState<string>(PRIMARY_ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return 'Email atau password admin tidak sesuai, atau akun belum diaktifkan. Jika belum memiliki password, klik tab "Aktivasi Akun" untuk membuat password baru dan langsung masuk ke dashboard.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'Email admin ini sudah terdaftar dan aktif di Firebase Authentication. Silakan kembali ke tab "Masuk Admin" atau klik "Lupa Password?".';
    }
    if (code === 'auth/weak-password') {
      return 'Password terlalu lemah. Gunakan minimal 8 karakter dengan kombinasi huruf dan angka.';
    }
    if (code === 'auth/invalid-email') {
      return 'Format email tidak valid. Masukkan email admin utama yang benar.';
    }
    if (code === 'auth/missing-password') {
      return 'Mohon masukkan password admin.';
    }
    if (code === 'auth/user-disabled') {
      return 'Akun admin ini sedang dinonaktifkan pada Firebase Authentication.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Metode login Email & Password belum diaktifkan pada Firebase Console (Authentication -> Sign-in method). Anda juga dapat masuk melalui tombol "Masuk dengan Google".';
    }
    if (code === 'auth/network-request-failed') {
      return 'Koneksi internet atau Firebase terganggu. Periksa jaringan Anda lalu coba kembali.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Jendela login Google ditutup sebelum proses masuk selesai.';
    }
    if (code === 'auth/popup-blocked') {
      return 'Pop-up login Google diblokir oleh browser. Gunakan form Email & Password di atas untuk masuk langsung di Android maupun desktop.';
    }
    if (code === 'auth/unauthorized-domain') {
      return 'Domain website ini belum terdaftar di Authorized Domains pada Firebase Authentication Console.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Terlalu banyak percobaan autentikasi. Silakan tunggu beberapa saat lalu coba lagi.';
    }
    return err instanceof Error ? err.message : 'Gagal melakukan autentikasi ke Firebase.';
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const cleanEmail = adminEmail.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setErrorMsg('Mohon masukkan email dan password admin.');
      return;
    }

    setLoading(true);
    try {
      await loginWithAdminId(cleanEmail, password);
      if (cleanEmail !== PRIMARY_ADMIN_EMAIL) {
        setErrorMsg(
          `Akses dashboard ditolak. Dashboard Admin hanya dapat diakses oleh email admin utama (${PRIMARY_ADMIN_EMAIL}).`
        );
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleActivateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const cleanEmail = adminEmail.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMsg('Mohon masukkan email admin utama.');
      return;
    }
    if (cleanEmail !== PRIMARY_ADMIN_EMAIL) {
      setErrorMsg(`Aktivasi dibatasi hanya untuk email admin utama (${PRIMARY_ADMIN_EMAIL}).`);
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password baru minimal 8 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi password tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      await registerAdminAccount(cleanEmail, password);
      setInfoMsg('Aktivasi akun berhasil! Mengarahkan Anda ke Dashboard Admin...');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    const cleanEmail = adminEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Masukkan email admin terlebih dahulu untuk mengirim tautan reset password.');
      return;
    }
    if (cleanEmail !== PRIMARY_ADMIN_EMAIL) {
      setErrorMsg(`Reset password di portal ini hanya untuk email admin utama (${PRIMARY_ADMIN_EMAIL}).`);
      return;
    }

    setLoading(true);
    try {
      await resetAdminPassword(cleanEmail);
      setInfoMsg(
        `Tautan atur ulang password telah dikirim ke ${cleanEmail}.`
      );
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await logoutAdmin();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#14221D] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#C8A96A]/55">
          {/* Header */}
          <div className="bg-[#042F24] text-white px-6 py-6 border-b border-[#C8A96A]/45 flex flex-col items-center text-center gap-3">
            <BrandLogo theme="dark" size="sm" showWordmark={true} />
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#DFC793] font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Portal Admin Resmi</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{errorMsg}</span>
              </div>
            )}

            {infoMsg && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{infoMsg}</span>
              </div>
            )}

            {currentUser && !isAdmin ? (
              <div className="bg-[#FAF8F3] rounded-2xl p-5 border border-[#E5DEC9] space-y-4 text-xs">
                <div>
                  <span className="text-[#5C6F67] block mb-1">Akun aktif saat ini:</span>
                  <strong className="text-[#063B2C] text-sm break-all">
                    {currentUser.email || currentUser.uid}
                  </strong>
                </div>

                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 leading-relaxed">
                  Akses dashboard ditolak. Dashboard Admin hanya dapat diakses oleh email admin utama:{' '}
                  <strong className="break-all">{PRIMARY_ADMIN_EMAIL}</strong>. Pengguna biasa tidak dapat membuka halaman admin.
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleLogout}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 border border-[#C8A96A]/60 text-[#063B2C] bg-white rounded-full font-semibold hover:bg-[#FAF8F3] transition-colors disabled:opacity-60 touch-manipulation"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar &amp; Masuk dengan {PRIMARY_ADMIN_EMAIL}</span>
                </button>
              </div>
            ) : (
              <>
                {/* Mode Toggle: Login vs Aktivasi Akun Langsung Aktif */}
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#FAF8F3] rounded-2xl border border-[#E5DEC9]">
                  <button
                    type="button"
                    onClick={() => {
                      setTabMode('login');
                      setErrorMsg(null);
                      setInfoMsg(null);
                    }}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl text-xs font-semibold transition-all touch-manipulation ${
                      tabMode === 'login'
                        ? 'bg-[#042F24] text-[#DFC793] shadow-2xs'
                        : 'text-[#5C6F67] hover:text-[#063B2C]'
                    }`}
                  >
                    Masuk Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTabMode('activate');
                      setErrorMsg(null);
                      setInfoMsg(null);
                      if (!adminEmail.trim()) {
                        setAdminEmail(PRIMARY_ADMIN_EMAIL);
                      }
                    }}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all touch-manipulation ${
                      tabMode === 'activate'
                        ? 'bg-[#042F24] text-[#DFC793] shadow-2xs'
                        : 'text-[#5C6F67] hover:text-[#063B2C]'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Aktivasi Akun</span>
                  </button>
                </div>

                {tabMode === 'login' ? (
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                        Email Admin Utama
                      </label>
                      <input
                        type="email"
                        inputMode="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        autoComplete="username"
                        placeholder={PRIMARY_ADMIN_EMAIL}
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="w-full px-4 py-3.5 text-base sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-[#063B2C]">
                          Password
                        </label>
                        <button
                          type="button"
                          disabled={loading}
                          onClick={handleResetPassword}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A6D34] hover:text-[#063B2C] transition-colors disabled:opacity-60 py-1 touch-manipulation"
                        >
                          <KeyRound className="w-3 h-3" />
                          <span>Lupa Password?</span>
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          autoCapitalize="none"
                          autoCorrect="off"
                          enterKeyHint="done"
                          required
                          autoComplete="current-password"
                          placeholder="Masukkan password admin"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full px-4 py-3.5 pr-12 text-base sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#5C6F67] hover:text-[#063B2C] touch-manipulation"
                          aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full min-h-[48px] py-3.5 bg-[#042F24] hover:bg-[#064E3B] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm disabled:opacity-60 touch-manipulation"
                    >
                      {loading ? 'Memeriksa Akun Firebase...' : 'Masuk Dashboard Admin'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleActivateAdmin} className="space-y-4">
                    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-950 leading-relaxed">
                      Buat password untuk email admin utama (<strong>{PRIMARY_ADMIN_EMAIL}</strong>) langsung dari sini tanpa perlu membuka Firebase Console. Akun langsung aktif dan otomatis masuk ke Dashboard Admin tanpa wajib verifikasi email.
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                        Email Admin Utama
                      </label>
                      <input
                        type="email"
                        inputMode="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        autoComplete="username"
                        placeholder={PRIMARY_ADMIN_EMAIL}
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="w-full px-4 py-3.5 text-base sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                        Buat Password Baru (min. 8 karakter)
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          autoCapitalize="none"
                          autoCorrect="off"
                          enterKeyHint="next"
                          required
                          minLength={8}
                          autoComplete="new-password"
                          placeholder="Tentukan password admin Anda"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full px-4 py-3.5 pr-12 text-base sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#5C6F67] hover:text-[#063B2C] touch-manipulation"
                          aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                        Konfirmasi Password Baru
                      </label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="done"
                        required
                        minLength={8}
                        autoComplete="new-password"
                        placeholder="Ulangi password baru"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-3.5 text-base sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full min-h-[48px] py-3.5 bg-[#042F24] hover:bg-[#064E3B] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm disabled:opacity-60 touch-manipulation"
                    >
                      {loading ? 'Mengaktifkan Akun Admin...' : 'Aktifkan & Masuk Dashboard'}
                    </button>
                  </form>
                )}

                <div className="relative py-1 flex items-center">
                  <div className="flex-grow border-t border-[#E5DEC9]" />
                  <span className="px-3 text-[11px] uppercase tracking-wider text-[#5C6F67]">
                    atau
                  </span>
                  <div className="flex-grow border-t border-[#E5DEC9]" />
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGoogleLogin}
                  className="w-full min-h-[48px] py-3 bg-white hover:bg-[#FAF8F3] text-[#063B2C] border border-[#C8A96A]/70 font-semibold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-2 disabled:opacity-60 touch-manipulation"
                >
                  <ShieldCheck className="w-4 h-4 text-[#9E7F43]" />
                  <span>Masuk dengan Google ({PRIMARY_ADMIN_EMAIL})</span>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E615A] hover:text-[#063B2C] transition-colors py-2.5 px-4 touch-manipulation"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Utama</span>
          </button>
        </div>
      </div>
    </div>
  );
};
