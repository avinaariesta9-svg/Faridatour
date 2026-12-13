import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { InquiryServiceType, submitCustomerInquiry, trackWhatsAppClick } from '../../lib/analytics';

interface KontakSectionProps {
  preselectedTopic?: string;
}

const EMBED_MAP_URL =
  'https://maps.google.com/maps?q=Rumah+Makan+Cikal+Gading+Tuntang&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const KontakSection: React.FC<KontakSectionProps> = ({ preselectedTopic }) => {
  const { siteConfig } = useCms();
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [topik, setTopik] = useState(preselectedTopic || 'Konsultasi Paket Umroh');
  const [pesan, setPesan] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const waOwnerDigits =
    (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waDefaultHref = `https://wa.me/${waOwnerDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const partnerWaDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';
  const partnerWaHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin booking Hotel / Taxi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;

  useEffect(() => {
    if (preselectedTopic) {
      setTopik(preselectedTopic);
    }
  }, [preselectedTopic]);

  const topikOptions = [
    'Konsultasi Paket Umroh',
    'Konsultasi Paket Haji',
    'Tiket Pesawat dan Hotel Makkah–Madinah',
    'Booking Taxi & Transportasi Tanah Suci',
    'Pendaftaran Calon Jamaah',
    'Pertanyaan Umum / Konsultasi Tatap Muka',
  ];

  const resolveServiceType = (selectedTopic: string): InquiryServiceType => {
    const lower = selectedTopic.toLowerCase();
    if (lower.includes('umroh')) return 'umroh';
    if (lower.includes('haji')) return 'haji';
    if (lower.includes('tiket') || lower.includes('hotel')) return 'tiket_hotel';
    if (lower.includes('taxi') || lower.includes('transportasi')) return 'taxi_transportasi';
    if (lower.includes('pendaftaran')) return 'pendaftaran';
    return 'pertanyaan';
  };

  const handleKirimWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const namaText = nama.trim() ? nama.trim() : 'Calon Jamaah';
    const phoneText = telepon.trim() ? `\nNo. HP/WhatsApp: ${telepon.trim()}` : '';
    const catatanText = pesan.trim() ? `\n\nCatatan Pertanyaan:\n"${pesan.trim()}"` : '';

    void submitCustomerInquiry({
      customerName: namaText,
      phone: telepon.trim(),
      topic: topik,
      serviceType: resolveServiceType(topik),
      message: pesan.trim(),
      source: 'formulir_kontak',
    }).catch(() => {
      // Tetap lanjutkan pengiriman WhatsApp meskipun penyimpanan offline
    });

    const formattedText = `Assalamu'alaikum ${siteConfig.ownerName},\nSaya: ${namaText}${phoneText}\nTopik Konsultasi: ${topik}${catatanText}\n\nMohon informasi seputar perjalanan ibadah di ${siteConfig.brandName}. Terima kasih.`;

    const waUrl = `https://wa.me/${waOwnerDigits}?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmittedNotice(true);
    setNama('');
    setTelepon('');
    setPesan('');
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#FAF9F5] text-[#14221D] border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-1.5">
            Hubungi Kami
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#063B2C] font-bold mb-3">
            {siteConfig.kontakHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed font-light">
            {siteConfig.kontakDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: WhatsApp, Alamat Kantor, Google Maps & Media Sosial */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5DEC9] shadow-2xs space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block">
                  Informasi Kontak Resmi
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mt-0.5">
                  {siteConfig.brandName}
                </h3>
                <p className="text-xs text-[#44564F] mt-0.5">
                  {siteConfig.ownerName} · {siteConfig.cityLabel}
                </p>
              </div>

              <div className="space-y-3 text-xs text-[#44564F]">
                <a
                  href={waDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick()}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] hover:bg-[#F3EFE4] border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#064E3B] text-[#DFC793] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C6F67] block">
                      WhatsApp Konsultasi ({siteConfig.ownerName})
                    </span>
                    <strong className="text-sm text-[#063B2C] group-hover:text-[#9E7F43] transition-colors tabular-nums">
                      {siteConfig.whatsappDisplay}
                    </strong>
                  </div>
                </a>

                <a
                  href={partnerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('taxi_transportasi')}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] hover:bg-[#F3EFE4] border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#064E3B] text-[#DFC793] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C6F67] block">
                      Booking Hotel &amp; Taxi ({partnerName})
                    </span>
                    <strong className="text-sm text-[#063B2C] group-hover:text-[#9E7F43] transition-colors tabular-nums">
                      {partnerWaDisplay}
                    </strong>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] hover:bg-[#F3EFE4] border border-[#E5DEC9] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#C8A96A]/20 text-[#9E7F43] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#5C6F67] block">Email</span>
                    <strong className="text-sm text-[#063B2C] group-hover:text-[#9E7F43] transition-colors">
                      {siteConfig.email}
                    </strong>
                  </div>
                </a>

                <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E5DEC9] space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-white border border-[#C8A96A]/55 text-[#064E3B] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#5C6F67] block">Alamat Kantor &amp; Konsultasi</span>
                      <strong className="text-sm text-[#063B2C] block">{siteConfig.addressName}</strong>
                      <p className="text-[11px] text-[#44564F] mt-0.5 leading-relaxed">
                        {siteConfig.addressDetail}
                      </p>
                    </div>
                  </div>

                  {/* Peta Google Maps Ringkas */}
                  <div className="w-full h-40 rounded-xl overflow-hidden border border-[#E5DEC9] bg-white">
                    <iframe
                      title={`Peta Lokasi ${siteConfig.addressName}`}
                      src={EMBED_MAP_URL}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>

                  <a
                    href={siteConfig.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#064E3B] hover:text-[#9E7F43] font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Instagram & Facebook */}
              <div className="pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7F43]">
                  Media Sosial
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF9F5] hover:bg-[#064E3B] text-[#063B2C] hover:text-white border border-[#E5DEC9] text-xs font-medium transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF9F5] hover:bg-[#064E3B] text-[#063B2C] hover:text-white border border-[#E5DEC9] text-xs font-medium transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Formulir Konsultasi Cepat via WhatsApp */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-[#E5DEC9] shadow-2xs">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7F43] block mb-1.5">
              Konsultasi Cepat
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mb-2">
              Tanyakan Rencana Ibadah Anda
            </h3>
            <p className="text-xs sm:text-sm text-[#44564F] mb-6 leading-relaxed font-light">
              Isi nama dan topik pertanyaan Anda. Pesan akan langsung terformat rapi menuju WhatsApp <strong className="text-[#063B2C]">{siteConfig.ownerName} ({siteConfig.whatsappDisplay})</strong>.
            </p>

            {submittedNotice && (
              <div className="mb-5 p-4 rounded-2xl bg-[#FAF9F5] border border-[#C8A96A]/65 text-xs sm:text-sm text-[#063B2C] flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Pesan siap dikirim ke WhatsApp</strong>
                  <span className="text-[#44564F]">
                    Silakan lanjutkan pengiriman pada jendela WhatsApp yang terbuka.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={handleKirimWhatsApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                    Nama Anda / Keluarga
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Contoh: Ibu Rina / Bpk. Ahmad"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF9F5] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] text-[#14221D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                    Nomor HP / WhatsApp (Opsional)
                  </label>
                  <input
                    type="tel"
                    maxLength={30}
                    placeholder="Contoh: 0812xxxxxxx"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF9F5] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] text-[#14221D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1.5">
                  Topik Konsultasi
                </label>
                <select
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF9F5] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] text-[#14221D]"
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
                  Catatan / Pertanyaan (Opsional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Tuliskan perkiraan waktu keberangkatan, jumlah anggota keluarga, atau kebutuhan hotel/taxi."
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-[#FAF9F5] rounded-xl border border-[#E5DEC9] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] text-[#14221D]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#064E3B] hover:bg-[#043628] active:scale-99 text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm"
                >
                  <Send className="w-4 h-4 text-[#DFC793]" />
                  <span>Kirim Pesan ke WhatsApp ({siteConfig.whatsappDisplay})</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
