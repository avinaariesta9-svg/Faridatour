import React, { useState, useEffect } from 'react';
import { X, Lock, Eye, EyeOff, ShieldCheck, AlertCircle, LogOut, MailCheck } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const {
    currentUser,
    isAdmin,
    needsEmailVerification,
    loginWithAdminId,
    loginWithGoogle,
    logoutAdmin,
    sendAdminVerificationEmail,
  } = useCms();

  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && isAdmin) {
      onSuccess();
    }
  }, [isOpen, isAdmin, onSuccess]);

  if (!isOpen) return null;

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'ID Admin/Email atau password tidak sesuai, atau akun belum dibuat di Firebase Authentication Console.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Provider Email/Password belum diaktifkan di Firebase Console (Authentication -> Sign-in method). Anda juga dapat masuk menggunakan Google Admin.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Jendela login Google ditutup sebelum selesai.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Terlalu banyak percobaan login. Silakan tunggu beberapa saat lalu coba lagi.';
    }
    return err instanceof Error ? err.message : 'Gagal masuk ke dashboard admin.';
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!adminId.trim() || !password) {
      setErrorMsg('Mohon masukkan ID Admin/Email dan password.');
      return;
    }

    setLoading(true);
    try {
      await loginWithAdminId(adminId, password);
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
      setInfoMsg('Email verifikasi telah dikirim. Silakan cek kotak masuk lalu muat ulang halaman.');
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F3] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#C8A96A]/60 text-[#14221D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#063B2C] to-[#04281E] text-white px-6 py-5 flex items-center justify-between border-b border-[#C8A96A]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 border border-[#C8A96A]/60 flex items-center justify-center text-[#DFC793]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#DFC793] block font-semibold">
                CMS Admin Terlindungi
              </span>
              <h2 className="font-serif-luxury text-xl font-bold">
                Login Admin Farida Tour
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-[#DFC793] hover:bg-white/10 transition-colors"
            aria-label="Tutup jendela login admin"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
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

          {/* Signed-in but unverified or non-admin state */}
          {currentUser && !isAdmin ? (
            <div className="bg-white rounded-2xl p-5 border border-[#C8A96A]/45 space-y-4 text-xs">
              <div>
                <span className="text-[#5C6F67] block mb-1">Akun aktif saat ini:</span>
                <strong className="text-[#063B2C] text-sm break-all">
                  {currentUser.email || currentUser.uid}
                </strong>
                <span className="text-[11px] text-[#5C6F67] block mt-1">
                  UID: {currentUser.uid}
                </span>
              </div>

              {needsEmailVerification ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
                  Email akun ini belum terverifikasi di Firebase Auth. Untuk keamanan tulis database, verifikasi email wajib aktif (atau masuk menggunakan akun Google Admin).
                </div>
              ) : (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 leading-relaxed">
                  Akun ini belum terdaftar pada daftar admin CMS. Hubungi pemilik utama untuk menambahkan UID di atas ke koleksi admin.
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {needsEmailVerification && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleSendVerification}
                    className="flex-1 px-4 py-2.5 bg-[#064E3B] text-white rounded-full font-semibold hover:brightness-110 transition-all"
                  >
                    Kirim Email Verifikasi
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void logoutAdmin()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[#C8A96A]/50 text-[#063B2C] rounded-full font-semibold hover:bg-[#FAF8F3] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Ganti Akun</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <form onSubmit={handlePasswordLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                    ID Admin atau Email
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    placeholder="Contoh: adminfarida atau email admin"
                    value={adminId}
                    onChange={(e) => setAdminId(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#065F46] focus:ring-1 focus:ring-[#065F46]"
                  />
                  <span className="text-[11px] text-[#5C6F67] block mt-1">
                    ID tanpa &ldquo;@&rdquo; otomatis dipetakan ke akun @faridatourtravel.com di Firebase Auth.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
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
                      className="w-full px-4 py-3 pr-11 text-sm bg-white rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#065F46] focus:ring-1 focus:ring-[#065F46]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6F67] hover:text-[#063B2C]"
                      aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm disabled:opacity-60"
                >
                  {loading ? 'Memverifikasi...' : 'Masuk ke CMS Admin'}
                </button>
              </form>

              <div className="relative py-1 flex items-center">
                <div className="flex-grow border-t border-[#E5DEC9]" />
                <span className="px-3 text-[11px] uppercase tracking-wider text-[#5C6F67]">
                  atau masuk instan
                </span>
                <div className="flex-grow border-t border-[#E5DEC9]" />
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogin}
                className="w-full py-3 bg-white hover:bg-[#064E3B]/5 text-[#063B2C] border border-[#C8A96A]/60 font-semibold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-[#065F46]" />
                <span>Masuk dengan Google Admin</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
