import React, { useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  LogOut,
  MailCheck,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BrandLogo } from '../BrandLogo';

interface AdminLoginPageProps {
  onBackHome: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onBackHome }) => {
  const {
    currentUser,
    isAdmin,
    needsEmailVerification,
    loginWithAdminId,
    loginWithGoogle,
    logoutAdmin,
    sendAdminVerificationEmail,
    refreshAdminSession,
  } = useCms();

  const [adminEmail, setAdminEmail] = useState('');
  const [password, setPassword] = useState('');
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
      return 'Email atau password admin tidak sesuai, atau akun belum terdaftar di Firebase Authentication.';
    }
    if (code === 'auth/invalid-email') {
      return 'Format email tidak valid. Masukkan alamat email yang terdaftar di Firebase Authentication.';
    }
    if (code === 'auth/missing-password') {
      return 'Mohon masukkan password admin.';
    }
    if (code === 'auth/user-disabled') {
      return 'Akun admin ini sedang dinonaktifkan pada Firebase Authentication.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Metode login Email & Password belum diaktifkan di Firebase Console. Anda dapat masuk menggunakan Google Admin atau mengaktifkannya di Firebase Console.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Koneksi internet atau Firebase terganggu. Periksa jaringan Anda lalu coba kembali.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Jendela login Google ditutup sebelum proses masuk selesai.';
    }
    if (code === 'auth/popup-blocked') {
      return 'Pop-up login Google diblokir oleh browser. Izinkan pop-up atau masuk menggunakan Email & Password.';
    }
    if (code === 'auth/unauthorized-domain') {
      return 'Domain ini belum terdaftar di Authorized Domains pada Firebase Authentication Console.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Terlalu banyak percobaan login. Silakan tunggu beberapa saat lalu coba lagi.';
    }
    return err instanceof Error ? err.message : 'Gagal melakukan autentikasi ke Firebase.';
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!adminEmail.trim() || !password) {
      setErrorMsg('Mohon masukkan email dan password admin.');
      return;
    }

    setLoading(true);
    try {
      await loginWithAdminId(adminEmail, password);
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

  const handleSendVerification = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await sendAdminVerificationEmail();
      setInfoMsg(
        'Email verifikasi telah dikirim. Setelah klik tautan verifikasi di kotak masuk, tekan tombol "Muat Ulang Status".'
      );
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshSession = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      const allowed = await refreshAdminSession();
      if (!allowed) {
        setInfoMsg(
          'Status akun telah diperbarui. Jika baru saja memverifikasi email, pastikan tautan verifikasi sudah diklik atau akun sudah memiliki izin admin.'
        );
      }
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
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#C8A96A]/55">
          {/* Header */}
          <div className="bg-[#0D0D0D] text-white px-6 py-6 border-b border-[#C8A96A]/45 flex flex-col items-center text-center gap-3">
            <BrandLogo theme="dark" size="sm" showWordmark={true} />
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#DFC793] font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Login Admin Firebase</span>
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
                <MailCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{infoMsg}</span>
              </div>
            )}

            {currentUser && !isAdmin ? (
              <div className="bg-[#F7F7F5] rounded-2xl p-5 border border-[#E5E5E5] space-y-4 text-xs">
                <div>
                  <span className="text-[#666666] block mb-1">Akun aktif saat ini:</span>
                  <strong className="text-[#0D0D0D] text-sm break-all">
                    {currentUser.email || currentUser.uid}
                  </strong>
                  <span className="text-[11px] text-[#666666] block mt-1 break-all">
                    UID: {currentUser.uid}
                  </span>
                </div>

                {needsEmailVerification ? (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
                    Email akun ini belum terverifikasi di Firebase Authentication. Verifikasi email diperlukan sebelum membuka dashboard, atau masuk menggunakan akun Google Admin terdaftar.
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 leading-relaxed">
                    Akun ini tidak memiliki hak akses administrator CMS. Pengunjung biasa tidak dapat membuka dashboard admin.
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  {needsEmailVerification && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={loading}
                        onClick={handleSendVerification}
                        className="flex-1 min-h-[42px] px-4 py-2.5 bg-[#0D0D0D] text-[#DFC793] border border-[#C8A96A] rounded-full font-semibold hover:bg-[#222222] transition-all disabled:opacity-60"
                      >
                        Kirim Email Verifikasi
                      </button>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={handleRefreshSession}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 bg-white text-[#0D0D0D] border border-[#C8A96A] rounded-full font-semibold hover:bg-[#FAF8F3] transition-all disabled:opacity-60"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Muat Ulang Status</span>
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2.5 border border-[#C8A96A]/60 text-[#0D0D0D] bg-white rounded-full font-semibold hover:bg-[#F7F7F5] transition-colors disabled:opacity-60"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar / Ganti Akun</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <form onSubmit={handlePasswordLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Email Admin
                    </label>
                    <input
                      type="text"
                      inputMode="email"
                      required
                      autoComplete="username"
                      placeholder="Masukkan email admin Firebase"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full px-4 py-3.5 text-sm bg-[#F7F7F5] rounded-xl border border-[#E5E5E5] focus:outline-none focus:border-[#0D0D0D] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        placeholder="Masukkan password admin"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3.5 pr-12 text-sm bg-[#F7F7F5] rounded-xl border border-[#E5E5E5] focus:outline-none focus:border-[#0D0D0D] focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#666666] hover:text-[#0D0D0D]"
                        aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] py-3.5 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm disabled:opacity-60"
                  >
                    {loading ? 'Memeriksa Akun Firebase...' : 'Masuk Dashboard Admin'}
                  </button>
                </form>

                <div className="relative py-1 flex items-center">
                  <div className="flex-grow border-t border-[#E5E5E5]" />
                  <span className="px-3 text-[11px] uppercase tracking-wider text-[#666666]">
                    atau
                  </span>
                  <div className="flex-grow border-t border-[#E5E5E5]" />
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGoogleLogin}
                  className="w-full min-h-[46px] py-3 bg-white hover:bg-[#F7F7F5] text-[#0D0D0D] border border-[#C8A96A]/70 font-semibold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <ShieldCheck className="w-4 h-4 text-[#9E7F43]" />
                  <span>Masuk dengan Google Admin</span>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] hover:text-[#0D0D0D] transition-colors py-2 px-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Utama</span>
          </button>
        </div>
      </div>
    </div>
  );
};
