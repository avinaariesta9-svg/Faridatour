import React from 'react';
import { Award, BookOpenCheck, Building2, Compass } from 'lucide-react';

export const KeunggulanSection: React.FC = () => {
  const items = [
    {
      icon: Award,
      title: 'Pelayanan Profesional',
      desc: 'Informasi terstruktur, transparan rincian biaya, dan responsif mendampingi calon jamaah.',
    },
    {
      icon: BookOpenCheck,
      title: 'Pembimbing Berpengalaman',
      desc: 'Pembekalan manasik yang jelas serta bimbingan ibadah sesuai tuntunan syariat.',
    },
    {
      icon: Building2,
      title: 'Akomodasi Nyaman',
      desc: 'Pilihan hotel strategis dekat Masjidil Haram dan Masjid Nabawi serta transportasi terawat.',
    },
    {
      icon: Compass,
      title: 'Pendampingan Perjalanan',
      desc: 'Membantu persiapan dokumen, kesiapan fisik, hingga koordinasi jadwal keberangkatan.',
    },
  ];

  return (
    <section
      id="keunggulan"
      className="scroll-mt-20 py-14 sm:py-16 bg-white border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-1.5">
            Komitmen Pelayanan
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#063B2C] leading-tight">
            Mengapa Memilih Farida Tour Travel
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E5DEC9] hover:border-[#C8A96A] transition-colors flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#DFC793] flex items-center justify-center shrink-0 border border-[#C8A96A]/50">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#44564F] font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
