import React from 'react';
import { MessageCircle } from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import paketHajiArafahImg from '../../assets/images/paket_haji_arafah_1796942183074.jpg';
import pesawatImg from '../../assets/images/pesawat_penerbangan_umroh.jpg';
import { useCms } from '../../context/CmsContext';
import { PackageInterestType, trackWhatsAppClick } from '../../lib/analytics';

export const PilihanLayananSection: React.FC = () => {
  const { siteConfig, services } = useCms();

  const waOwnerDigits =
    (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waPartnerDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';

  const umrohCms = services.find(
    (s) => s.title.toLowerCase().includes('umroh') && !s.title.toLowerCase().includes('wisata')
  );
  const hajiCms = services.find((s) => s.title.toLowerCase().includes('haji'));
  const hotelCms = services.find((s) => s.title.toLowerCase().includes('hotel'));

  const cards: Array<{
    id: string;
    interest: PackageInterestType;
    kicker: string;
    title: string;
    desc: string;
    imageUrl: string;
    imageAlt: string;
    waHref: string;
  }> = [
    {
      id: 'layanan-paket-umroh',
      interest: 'umroh',
      kicker: 'Ibadah Umroh',
      title: 'Paket Umroh',
      desc:
        umrohCms?.summary ||
        'Pendampingan pilihan program Umroh reguler, keluarga, dan ramah lansia melalui travel berizin resmi Kemenag RI.',
      imageUrl: umrohCms?.imageUrl || kabahImg,
      imageAlt: 'Ka’bah Masjidil Haram untuk Paket Umroh Farida Tour Travel',
      waHref: `https://wa.me/${waOwnerDigits}?text=${encodeURIComponent(
        `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya informasi mengenai Paket Umroh Farida Tour Travel.`
      )}`,
    },
    {
      id: 'layanan-paket-haji',
      interest: 'haji',
      kicker: 'Ibadah Haji',
      title: 'Paket Haji',
      desc:
        hajiCms?.summary ||
        'Konsultasi persiapan Haji Khusus dan informasi jalur resmi berizin Kemenag RI dengan pendampingan berkas sejak awal.',
      imageUrl: hajiCms?.imageUrl || paketHajiArafahImg,
      imageAlt: 'Suasana ibadah Haji di Tanah Suci untuk Paket Haji Farida Tour Travel',
      waHref: `https://wa.me/${waOwnerDigits}?text=${encodeURIComponent(
        `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya informasi mengenai Paket Haji Farida Tour Travel.`
      )}`,
    },
    {
      id: 'layanan-tiket-hotel',
      interest: 'tiket_hotel',
      kicker: 'Penerbangan & Akomodasi',
      title: 'Tiket Pesawat dan Hotel',
      desc:
        hotelCms?.summary ||
        'Layanan informasi dan pemesanan tiket pesawat internasional serta hotel nyaman di Makkah dan Madinah.',
      imageUrl: pesawatImg,
      imageAlt: 'Pesawat penerbangan dan layanan hotel Makkah Madinah',
      waHref: `https://wa.me/${waPartnerDigits}?text=${encodeURIComponent(
        `Assalamu'alaikum ${siteConfig.hotelTaxiContactName || 'H ASHRAF B'}, saya ingin bertanya informasi Tiket Pesawat dan Hotel Makkah–Madinah melalui ${siteConfig.brandName}.`
      )}`,
    },
  ];

  return (
    <section
      id="paket"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#FAF9F5] border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-1.5">
            Pilihan Layanan
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#063B2C] leading-tight">
            Program &amp; Layanan Perjalanan
          </h2>
          <p className="text-xs sm:text-sm text-[#44564F] mt-2.5 font-light leading-relaxed">
            Pilih layanan yang sesuai dengan kebutuhan perjalanan ibadah Anda dan konsultasikan langsung bersama tim kami.
          </p>
        </div>

        {/* Tepat 3 Kartu Layanan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E5DEC9] hover:border-[#C8A96A] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#042F24]">
                  <img
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 pb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E7F43] block mb-1">
                    {card.kicker}
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#44564F] font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href={card.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(card.interest)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#064E3B] hover:bg-[#043628] text-white border border-[#C8A96A]/75 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                  <span>Informasi WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
