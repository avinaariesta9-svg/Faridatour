import React, { useState, useEffect } from 'react';
import { MessageCircle, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface KontakSectionProps {
  preselectedTopic?: string;
}

export const KontakSection: React.FC<KontakSectionProps> = ({ preselectedTopic }) => {
  const { siteConfig } = useCms();
  const [nama, setNama] = useState('');
  const [topik, setTopik] = useState(preselectedTopic || 'Konsultasi Rencana Umroh');
  const [pesan, setPesan] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const waDefaultHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  useEffect(() => {
    if (preselectedTopic) {
      setTopik(preselectedTopic);
    }
  }, [preselectedTopic]);

  const topikOptions = [
    'Konsultasi Rencana Umroh',
    'Konsultasi Umroh Plus / Bersama Keluarga',
    'Informasi Haji Khusus / Furoda',
    'Tanya Syarat Paspor & Dokumen',
    'Atur Janji Temu Tatap Muka di Salatiga',
    'Lainnya'
  ];

  const handleKirimWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const namaText = nama.trim() ? nama.trim() : 'Hamba Allah';
    const catatanText = pesan.trim() ? `\n\nCatatan Pertanyaan:\n"${pesan.trim()}"` : '';
    
    const formattedText = `Assalamu'alaikum ${siteConfig.ownerName},\nSaya: ${namaText}\nTopik Konsultasi: ${topik}${catatanText}\n\nMohon informasi dan bimbingan seputar ibadah Umroh/Haji di ${siteConfig.brandName} ${siteConfig.cityLabel}. Terima kasih.`;
    
    const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmittedNotice(true);
  };

  return (
    <div className="py-20 sm:py-24 bg-[#F7F7F5] text-[#111111] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-2.5 font-sans">
            Hubungi Teman Info Umroh &amp; Haji
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#0E0E0E] font-bold mb-4">
            {siteConfig.kontakHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#4A463E] leading-relaxed font-light">
            {siteConfig.kontakDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Details & Brand Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/45 shadow-2xs">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block mb-1.5 font-sans">
                Identitas Layanan
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0E0E0E] mb-1">
                {siteConfig.brandName}
              </h3>
              <p className="text-xs text-[#4A463E] mb-7">
                Pemilik: <strong className="text-[#0E0E0E]">{siteConfig.ownerName}</strong> · {siteConfig.cityLabel}
              </p>

              <div className="space-y-4 text-xs text-[#4A463E]">
                <a
                  href={waDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF8F3] hover:bg-[#F3EFE4] border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#0E0E0E] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#DFC793]" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C564A] block">WhatsApp Konsultasi</span>
                    <strong className="text-sm text-[#0E0E0E] group-hover:text-[#9E7F43] transition-colors">
                      {siteConfig.whatsappDisplay}
                    </strong>
                    <span className="text-[10px] text-[#9E7F43] font-medium block mt-0.5">Langsung ke {siteConfig.ownerName}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF8F3] hover:bg-[#F3EFE4] border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 text-[#9E7F43] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C564A] block">Email Resmi</span>
                    <strong className="text-sm text-[#0E0E0E] group-hover:text-[#9E7F43] transition-colors">
                      {siteConfig.email}
                    </strong>
                    <span className="text-[10px] text-[#5C564A] block mt-0.5">Kirim email langsung</span>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white border border-[#C8A96A]/45 text-[#9E7F43] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#5C564A] block">Lokasi Temu Konsultasi</span>
                      <strong className="text-sm text-[#0E0E0E] block">{siteConfig.addressName}</strong>
                      <span className="text-[10px] text-[#5C564A] block mt-0.5">Silaturahmi santai &amp; terbuka</span>
                    </div>
                  </div>
                  
                  <div className="pt-2.5 border-t border-[#E5DEC9]">
                    <a
                      href={siteConfig.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#0E0E0E] hover:text-[#9E7F43] font-semibold"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Buka Petunjuk di Google Maps →</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E5DEC9] flex items-center gap-2 text-[11px] text-[#4A463E]">
                <CheckCircle className="w-4 h-4 text-[#9E7F43] shrink-0" />
                <span>Konsultasi informasi gratis tanpa pungutan biaya.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Elegant WhatsApp Consultation & Registration Composer */}
          <div id="form-pendaftaran" className="lg:col-span-7 bg-white text-[#141414] rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/45 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-1.5 font-sans">
              Formulir Pendaftaran Konsultasi
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0E0E0E] mb-2">
              Kirim Pesan Langsung ke WhatsApp {siteConfig.ownerName}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A463E] mb-7 leading-relaxed font-light">
              Tuliskan nama dan topik yang ingin Anda tanyakan. Pesan akan otomatis terformat rapi dan siap dikirim langsung ke WhatsApp <strong className="text-[#0E0E0E]">{siteConfig.whatsappDisplay}</strong>.
            </p>

            {submittedNotice && (
              <div className="mb-6 p-4 rounded-2xl bg-[#FAF8F3] border border-[#C8A96A]/55 text-xs sm:text-sm text-[#0E0E0E] flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Formulir siap dikirim ke WhatsApp</strong>
                  <span className="text-[#4A463E]">Silakan lanjutkan pengiriman pesan pada jendela WhatsApp yang terbuka ke nomor {siteConfig.ownerName} ({siteConfig.whatsappDisplay}).</span>
                </div>
              </div>
            )}

            <form onSubmit={handleKirimWhatsApp} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#0E0E0E] mb-1.5">
                  Nama Anda / Keluarga:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibu Rina / Bpk. Ahmad"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] text-[#141414]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E0E0E] mb-1.5">
                  Topik Informasi yang Ingin Ditanyakan:
                </label>
                <select
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] text-[#141414]"
                >
                  {topikOptions.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E0E0E] mb-1.5">
                  Pertanyaan Tambahan / Catatan Khusus (Opsional):
                </label>
                <textarea
                  rows={3}
                  placeholder="Contoh: Rencana berangkat bersama orang tua lansia (usia 67 tahun), butuh info fasilitas kursi roda dan waktu yang tidak terlalu padat."
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] text-[#141414]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#0E0E0E] hover:bg-[#1E1D19] active:scale-99 text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm"
                >
                  <Send className="w-4 h-4 text-[#DFC793]" />
                  <span>Kirim Pesan ke WhatsApp ({siteConfig.whatsappDisplay})</span>
                </button>
              </div>

              <p className="text-[11px] text-[#5C6F67] text-center mt-2">
                Pesan akan langsung tersambung ke WhatsApp {siteConfig.ownerName} tanpa perantara.
              </p>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
