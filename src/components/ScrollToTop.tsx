import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="Kembali ke atas"
      className="fixed bottom-5 left-5 z-40 w-11 h-11 bg-white/95 hover:bg-[#FAF9F5] text-[#064E3B] hover:text-[#9E7F43] rounded-full flex items-center justify-center shadow-lg border border-[#C8A96A]/60 backdrop-blur-xs transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
};
