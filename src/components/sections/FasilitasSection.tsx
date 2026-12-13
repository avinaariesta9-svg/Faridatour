import React from 'react';
import {
  Plane,
  Building2,
  Car,
  Utensils,
  Compass,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { trackWhatsAppClick } from '../../lib/analytics';

interface FacilityItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const FasilitasSection: React.FC = () => {
  const { siteConfig } = useCms();

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const partnerWaDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';

  const partnerWaHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin bertanya layanan Hotel & Transportasi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;

  const facilities: FacilityItem[] = [
    {
      id: 'fasilitas-tiket',
      title: 'Tiket Pesawat',
      desc: 'Informasi rute penerbangan internasional pulang-pergi dengan maskapai terpercaya dan jadwal yang jelas.',
      icon: <Plane className="w-5 h-5" />,
    },
    {
      id: 'fasilitas-hotel',
      title: 'Hotel Makkah & Madinah',
      desc: 'Pilihan akomodasi nyaman di kawasan sekitar Masjidil Haram dan Masjid Nabawi, termasuk opsi ramah lansia.',
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      id: 'fasilitas-transportasi',
      title: 'Transportasi',
      desc: 'Armada bus rombongan serta layanan taxi privat untuk antar-jemput bandara, Makkah–Madinah, dan ziarah.',
      icon: <Car className="w-5 h-5" />,
    },
    {
      id: 'fasilitas-konsumsi',
      title: 'Konsumsi',
      desc: 'Pengaturan konsumsi harian jamaah dengan menu halal dan higienis sesuai standar program perjalanan.',
      icon: <Utensils className="w-5 h-5" />,
    },
    {
      id: 'fasilitas-pembimbing',
      title: 'Pembimbing Ibadah',
      desc: 'Pembekalan manasik sebelum berangkat serta pendampingan muthawif berpengalaman di Tanah Suci.',
      icon: <Compass className="w-5 h-5" />,
    },
  ];

  return (
    <section
      id="fasilitas"
      className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-1.5">
            Fasilitas Perjalanan
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#063B2C] leading-tight">
            Kenyamanan Menunjang Kekhusyukan Ibadah
          </h2>
          <p className="text-xs sm:text-sm text-[#44564F] mt-2.5 font-light leading-relaxed">
            Seluruh fasilitas perjalanan dirangkai agar jamaah dapat berfokus penuh pada ibadah sejak keberangkatan hingga kembali ke tanah air.
          </p>
        </div>

        {/* 5 Fasilitas Utama */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {facilities.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAF9F5] border border-[#E5DEC9] hover:border-[#C8A96A] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#DFC793] border border-[#C8A96A]/65 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#063B2C] mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#44564F] leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#E5DEC9]/80 flex items-center gap-1.5 text-[11px] font-medium text-[#064E3B]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9E7F43] shrink-0" />
                <span>Terkoordinasi Jelas</span>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Emerald Banner: Booking Langsung Hotel & Taxi Makkah–Madinah */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#042F24] via-[#064E3B] to-[#042F24] border border-[#C8A96A]/60 p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 shadow-md">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC793] block">
              Layanan Tanah Suci 24 Jam
            </span>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white">
              Butuh Booking Hotel Makkah–Madinah atau Armada Taxi Privat?
            </h3>
            <p className="text-xs sm:text-sm text-[#D4DFDA] font-light leading-relaxed">
              Hubungi mitra booking resmi kami <strong className="text-white">{partnerName}</strong> untuk antar-jemput bandara, rute Makkah–Madinah, ziarah, dan reservasi hotel.
            </p>
          </div>

          <a
            href={partnerWaHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('taxi_transportasi')}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#C8A96A] to-[#B08E4F] hover:brightness-110 text-[#042F24] border border-[#DFC793] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#042F24]" />
            <span>Booking WA {partnerWaDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
