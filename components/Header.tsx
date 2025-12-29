
import React from 'react';
import { SiteSettings } from '../types';

interface HeaderProps {
  settings: SiteSettings;
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ settings, onHomeClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-100 py-3 sm:py-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Contact Info - Left */}
        <div className="hidden sm:flex items-center gap-3 text-xs font-bold text-zinc-400 tracking-wider uppercase font-sans">
          <span className="opacity-50">اتصل بنا:</span>
          <a href={`tel:${settings.phoneNumber}`} className="text-zinc-800 hover:text-[#d4bc9e] transition-colors">
            {settings.phoneNumber}
          </a>
        </div>

        {/* Dynamic Logo - Center */}
        <div 
          onClick={onHomeClick} 
          className="cursor-pointer transition-all hover:scale-[1.05] flex flex-col items-center"
        >
          <img 
            src={settings.logoUrl || "https://i.postimg.cc/W1Jd804H/logo.jpg"} 
            alt="Dar Sultan" 
            className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 object-cover rounded-full border-2 border-zinc-50 shadow-md"
          />
        </div>

        {/* Store & WhatsApp - Right */}
        <div className="flex items-center gap-6 text-xs font-bold text-zinc-500 tracking-wider uppercase font-sans">
          <button 
            onClick={onHomeClick} 
            className="hover:text-zinc-900 transition-colors border-b-2 border-transparent hover:border-zinc-900 pb-1 hidden sm:block"
          >
            المتجر
          </button>
          <a 
            href={`https://wa.me/${settings.whatsappNumber}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-zinc-900 text-white rounded-full hover:bg-[#d4bc9e] transition-all text-[10px] sm:text-xs shadow-sm active:scale-95"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
