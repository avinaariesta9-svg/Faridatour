import React from 'react';
import { MapPin, Clock, CalendarCheck, Coffee, Compass } from 'lucide-react';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';

interface LokasiKonsultasiProps {
  onNavigate: (id: SectionId) => void;
}

export const LokasiKonsultasiSection: React.FC<LokasiKonsultasiProps> = () => {
  const { siteConfig } = useCms();
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <div className="py-24 sm:py-28 bg-white border-b border-[#C8A96A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-2.5 font-sans">
            Silaturahmi Langsung di {siteConfig.cityLabel}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#0E0E0E] font-bold mb-4">
            {siteConfig.lokasiHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#4A463E] leading-relaxed font-light">
            {siteConfig.lokasiDesc}
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Info Card */}
          <div className="lg:col-span-7 bg-[#FAF8F3] rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-7">
                <div className="w-11 h-11 rounded-full bg-[#0E0E0E] border border-[#C8A96A] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin className="w-5 h-5 text-[#DFC793]" />
                </div>
                <div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0E0E0E]">
                    {siteConfig.addressName}
                  </h3>
                  <span className="text-xs text-[#5C564A] block mt-0.5">
                    Titik temu silaturahmi &amp; konsultasi tatap muka ramah
                  </span>
                </div>
              </div>

              {/* Address Highlight Strip & Google Maps Button */}
              <div className="mb-7 py-5 border-y border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold text-[#9E7F43] uppercase tracking-[0.15em] block">
                    Alamat Temu Konsultasi:
                  </span>
                  <p className="text-sm font-semibold text-[#0E0E0E] mt-0.5">
                    {siteConfig.addressName}
                  </p>
                </div>
                <a
                  href={siteConfig.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#0E0E0E] hover:bg-[#1E1D19] text-white border border-[#C8A96A] text-xs font-bold rounded-full transition-all whitespace-nowrap shadow-2xs"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>Petunjuk Arah Google Maps</span>
                </a>
              </div>

              <div className="divide-y divide-[#E5DEC9] mb-8">
                <div className="py-4 first:pt-0">
                  <div className="flex items-start gap-3">
                    <Coffee className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0E0E0E]">Suasana Silaturahmi yang Akrab</h4>
                      <p className="text-xs text-[#4A463E] mt-1 leading-relaxed font-light">
                        Konsultasi dijalankan dalam suasana santai, kekeluargaan, dan penuh keterbukaan di Rumah Makan Cikal Gading. Anda bisa mengajak keluarga, orang tua, atau pasangan untuk berdiskusi dengan tenang.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-4">
                  <div className="flex items-start gap-3">
                    <CalendarCheck className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0E0E0E]">Janji Temu Fleksibel</h4>
                      <p className="text-xs text-[#4A463E] mt-1 leading-relaxed font-light">
                        Kami menyadari kesibukan Anda. Cukup hubungi via WhatsApp untuk menjadwalkan hari dan jam yang paling nyaman bagi Anda, baik pagi, sore, maupun akhir pekan.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-4 last:pb-0">
                  <div className="flex items-start gap-3">
                    <Compass className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0E0E0E]">Jangkauan Wilayah Layanan</h4>
                      <p className="text-xs text-[#4A463E] mt-1 leading-relaxed font-light">
                        Melayani calon jamaah di seluruh kecamatan Kota Salatiga (Sidomukti, Tingkir, Argomulyo, Sidorejo), Tuntang, serta kota sekitar: Ambarawa, Bawen, Tengaran, Suruh, Ungaran, dan Boyolali.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5DEC9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#4A463E]">
                <Clock className="w-4 h-4 text-[#9E7F43]" />
                <span>Waktu Konsultasi: Setiap Hari (dengan konfirmasi terlebih dahulu)</span>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-[#0E0E0E] hover:bg-[#1E1D19] text-white border border-[#C8A96A] font-semibold text-xs uppercase tracking-wider rounded-full transition-all whitespace-nowrap"
              >
                Buat Janji Temu {siteConfig.cityLabel}
              </a>
            </div>
          </div>

          {/* Right Side: Consultation Steps & Etiquette Card */}
          <div className="lg:col-span-5 bg-[#FAF8F3] text-[#141414] rounded-3xl p-7 sm:p-9 border border-[#C8A96A]/40 flex flex-col justify-between shadow-2xs">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block mb-2 font-sans">
                Etika &amp; Alur Konsultasi
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold mb-4 text-[#0E0E0E]">
                3 Langkah Praktis Sebelum Berkonsultasi
              </h3>

              <div className="space-y-5 my-7">
                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-[#0E0E0E] text-[#DFC793] border border-[#C8A96A] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0E0E0E]">Kirim Pesan WhatsApp Singkat</h4>
                    <p className="text-xs text-[#4A463E] mt-1 leading-relaxed">
                      Sebutkan nama dan gambaran rencana (misal: ingin berangkat sendiri, berdua dengan pasangan, atau rombongan keluarga).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-[#0E0E0E] text-[#DFC793] border border-[#C8A96A] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0E0E0E]">Bawa Catatan Pertanyaan</h4>
                    <p className="text-xs text-[#4A463E] mt-1 leading-relaxed">
                      Tuliskan hal-hal yang ingin Anda pastikan, mulai dari kesiapan paspor, jadwal musim, hingga penanganan orang tua lansia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-[#0E0E0E] text-[#DFC793] border border-[#C8A96A] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0E0E0E]">Diskusi Santai Tanpa Beban</h4>
                    <p className="text-xs text-[#4A463E] mt-1 leading-relaxed">
                      Hj. IDA R siap menyambut Anda dengan ramah. Tidak ada kewajiban transaksi langsung—fokus utama adalah kejelasan informasi.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#C8A96A]/40 text-xs text-[#4A463E]">
              <span className="text-[#9E7F43] font-semibold block mb-1">{siteConfig.brandName} {siteConfig.cityLabel}</span>
              Hubungi via WhatsApp: <strong className="text-[#0E0E0E]">{siteConfig.whatsappDisplay}</strong> atau Email: <strong className="text-[#0E0E0E]">{siteConfig.email}</strong>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
