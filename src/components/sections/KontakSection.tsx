import React, { useState, useEffect } from 'react';
import { MessageCircle, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BookingHotelTaxiCard } from '../BookingHotelTaxiCard';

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
    <div className="py-24 sm:py-28 bg-[#FAF8F3] text-[#14221D] border-b border-[#C8A96A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#065F46] block mb-2.5 font-sans">
            Hubungi Teman Info Umroh &amp; Haji
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#063B2C] font-bold mb-4">
            {siteConfig.kontakHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#44564F] leading-relaxed font-light">
            {siteConfig.kontakDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Details & Brand Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/40 shadow-2xs">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block mb-1.5 font-sans">
                Identitas Layanan
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mb-1">
                {siteConfig.brandName}
              </h3>
              <p className="text-xs text-[#44564F] mb-7">
                Pemilik: <strong className="text-[#063B2C]">{siteConfig.ownerName}</strong> · {siteConfig.cityLabel}
              </p>

              <div className="space-y-4 text-xs text-[#44564F]">
                <a
                  href={waDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF8F3] hover:bg-[#064E3B]/8 border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#065F46] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#DFC793]" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C6F67] block">WhatsApp Konsultasi</span>
                    <strong className="text-sm text-[#063B2C] group-hover:text-[#059669] transition-colors">
                      {siteConfig.whatsappDisplay}
                    </strong>
                    <span className="text-[10px] text-[#065F46] font-medium block mt-0.5">Langsung ke {siteConfig.ownerName}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF8F3] hover:bg-[#064E3B]/8 border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 text-[#9E7F43] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C6F67] block">Email Resmi</span>
                    <strong className="text-sm text-[#063B2C] group-hover:text-[#9E7F43] transition-colors">
                      {siteConfig.email}
                    </strong>
                    <span className="text-[10px] text-[#5C6F67] block mt-0.5">Kirim email langsung</span>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white border border-[#C8A96A]/45 text-[#065F46] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#5C6F67] block">Lokasi Temu Konsultasi</span>
                      <strong className="text-sm text-[#063B2C] block">{siteConfig.addressName}</strong>
                      <span className="text-[10px] text-[#5C6F67] block mt-0.5">Silaturahmi santai &amp; terbuka</span>
                    </div>
                  </div>
                  
                  <div className="pt-2.5 border-t border-[#E5DEC9]">
                    <a
                      href={siteConfig.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#065F46] hover:text-[#9E7F43] font-semibold"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Buka Petunjuk di Google Maps →</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E5DEC9] flex items-center gap-2 text-[11px] text-[#44564F]">
                <CheckCircle className="w-4 h-4 text-[#065F46] shrink-0" />
                <span>Konsultasi informasi gratis tanpa pungutan biaya.</span>
              </div>
            </div>

            {/* Direct Booking Hotel & Taxi Makkah - Madinah */}
            <BookingHotelTaxiCard compact />
          </div>

          {/* Right Column: Elegant WhatsApp Consultation & Registration Composer */}
          <div id="form-pendaftaran" className="lg:col-span-7 bg-white text-[#14221D] rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/40 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-1.5 font-sans">
              Formulir Pendaftaran Konsultasi
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mb-2">
              Kirim Pesan Langsung ke WhatsApp {siteConfig.ownerName}
            </h3>
            <p className="text-xs sm:text-sm text-[#44564F] mb-7 leading-relaxed font-light">
              Tuliskan nama dan topik yang ingin Anda tanyakan. Pesan akan otomatis terformat rapi dan siap dikirim langsung ke WhatsApp <strong className="text-[#063B2C]">{siteConfig.whatsappDisplay}</strong>.
            </p>

            {submittedNotice && (
              <div className="mb-6 p-4 rounded-2xl bg-[#064E3B]/8 border border-[#065F46]/25 text-xs sm:text-sm text-[#063B2C] flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Formulir siap dikirim ke WhatsApp</strong>
                  <span className="text-[#44564F]">Silakan lanjutkan pengiriman pesan pada jendela WhatsApp yang terbuka ke nomor {siteConfig.ownerName} ({siteConfig.whatsappDisplay}).</span>
                </div>
              </div>
            )}

            <form onSubmit={handleKirimWhatsApp} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                  Nama Anda / Keluarga:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibu Rina / Bpk. Ahmad"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#065F46] focus:ring-1 focus:ring-[#065F46] text-[#14221D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                  Topik Informasi yang Ingin Ditanyakan:
                </label>
                <select
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#065F46] focus:ring-1 focus:ring-[#065F46] text-[#14221D]"
                >
                  {topikOptions.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                  Pertanyaan Tambahan / Catatan Khusus (Opsional):
                </label>
                <textarea
                  rows={3}
                  placeholder="Contoh: Rencana berangkat bersama orang tua lansia (usia 67 tahun), butuh info fasilitas kursi roda dan waktu yang tidak terlalu padat."
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#065F46] focus:ring-1 focus:ring-[#065F46] text-[#14221D]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 active:scale-99 text-white border border-[#C8A96A]/45 font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm"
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
