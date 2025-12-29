
import React from 'react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onAdminToggle: () => void;
  isAdmin: boolean;
}

const Footer: React.FC<FooterProps> = ({ settings, onAdminToggle, isAdmin }) => {
  return (
    <footer className="bg-zinc-50 py-16 px-4 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-center">
        
        {/* Delivery Badge */}
        <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-zinc-200 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-bold text-zinc-600">{settings.deliveryInfo}</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-2xl font-bold font-sans text-zinc-800 tracking-[0.2em] uppercase">DAR SULTAN</p>
          <p className="text-zinc-400 text-sm tracking-widest font-serif">مجموعتكم الراقية للديكور المنزلي</p>
        </div>

        <div className="flex items-center gap-6">
          <a href={`tel:${settings.phoneNumber}`} className="text-zinc-500 hover:text-zinc-800 font-sans font-bold transition-colors">
            {settings.phoneNumber}
          </a>
          <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
          <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" className="text-green-600 hover:text-green-700 font-bold transition-colors">
            واتساب
          </a>
        </div>

        <p className="text-zinc-300 text-xs mt-4">
          &copy; {new Date().getFullYear()} DAR-SULTAN.DZ. جميع الحقوق محفوظة.
        </p>

        {/* Hidden Admin Access */}
        <button 
          onClick={onAdminToggle}
          className={`fixed bottom-4 left-4 w-10 h-10 rounded-full transition-all border border-zinc-200 flex items-center justify-center ${isAdmin ? 'bg-red-50 text-red-500 border-red-200 opacity-100' : 'bg-white opacity-0 hover:opacity-100'}`}
          title="Admin"
        >
          {isAdmin ? 'X' : ''}
        </button>
      </div>
    </footer>
  );
};

export default Footer;
