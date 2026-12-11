import React from 'react';
import heroHotelMakkahImg from '../../assets/images/hero_hotel_makkah.jpg';
import heroHotelMadinahImg from '../../assets/images/hero_hotel_madinah.jpg';
import heroArmadaTaxiImg from '../../assets/images/hero_armada_taxi.jpg';
import busUmrohImg from '../../assets/images/bus_umroh_executive.jpg';
import { useCms } from '../../context/CmsContext';

interface LayananHighlightSectionProps {
  onSelectTarget?: (targetId: 'galeri-hotel' | 'galeri-taxi') => void;
}

export const LayananHighlightSection: React.FC<LayananHighlightSectionProps> = ({
  onSelectTarget,
}) => {
  const { hotelMedia, transportasiMedia } = useCms();

  const serviceCards: Array<{
    id: string;
    label: string;
    title: string;
    desc: string;
    imageUrl: string;
    alt: string;
    targetId: 'galeri-hotel' | 'galeri-taxi';
  }> = [
    {
      id: 'layanan-hotel-makkah',
      label: 'Akomodasi',
      title: 'Hotel Makkah',
      desc: 'Pilihan hotel nyaman dekat pelataran Masjidil Haram.',
      imageUrl: hotelMedia[0]?.imageUrl || heroHotelMakkahImg,
      alt: 'Hotel Makkah dekat Masjidil Haram',
      targetId: 'galeri-hotel',
    },
    {
      id: 'layanan-hotel-madinah',
      label: 'Akomodasi',
      title: 'Hotel Madinah',
      desc: 'Penginapan strategis di sekitar Masjid Nabawi.',
      imageUrl: hotelMedia[1]?.imageUrl || heroHotelMadinahImg,
      alt: 'Hotel Madinah dekat Masjid Nabawi',
      targetId: 'galeri-hotel',
    },
    {
      id: 'layanan-taxi-makkah',
      label: 'Transportasi',
      title: 'Taxi Makkah',
      desc: 'Armada antar-jemput bandara, hotel, dan ziarah Makkah.',
      imageUrl: transportasiMedia[0]?.imageUrl || heroArmadaTaxiImg,
      alt: 'Armada Taxi Makkah untuk jamaah',
      targetId: 'galeri-taxi',
    },
    {
      id: 'layanan-taxi-madinah',
      label: 'Transportasi',
      title: 'Taxi Madinah',
      desc: 'Perjalanan nyaman antarkota Makkah – Madinah & ziarah.',
      imageUrl: transportasiMedia[1]?.imageUrl || busUmrohImg,
      alt: 'Armada Taxi Madinah untuk jamaah',
      targetId: 'galeri-taxi',
    },
  ];

  const handleCardClick = (targetId: 'galeri-hotel' | 'galeri-taxi') => {
    if (onSelectTarget) {
      onSelectTarget(targetId);
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="layanan"
      className="py-20 sm:py-28 bg-white border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7F43] block mb-2">
            Layanan Kami
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#0D0D0D] leading-tight text-balance">
            Hotel &amp; Transportasi Tanah Suci
          </h2>
          <div className="w-16 h-px bg-[#C8A96A] mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {serviceCards.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCardClick(item.targetId)}
              className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] rounded-2xl p-2"
            >
              <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-full p-1.5 bg-[#F7F7F5] border border-[#C8A96A]/65 group-hover:border-[#0D0D0D] shadow-xs group-hover:shadow-md transition-all duration-500 mb-5">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0D0D0D]">
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E7F43] mb-1">
                {item.label}
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#9E7F43] transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-[#666666] mt-1.5 font-light max-w-[210px] leading-relaxed">
                {item.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
