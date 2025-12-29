
import React, { useState } from 'react';
import { SiteSettings, Product } from '../types';

interface AdminPanelProps {
  settings: SiteSettings;
  onSettingsUpdate: (s: SiteSettings) => void;
  onAddProduct: (p: Product) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ settings, onSettingsUpdate, onAddProduct, onClose }) => {
  const [newProd, setNewProd] = useState<{ title: string; price: string; images: string[]; description: string }>({ 
    title: '', 
    price: '', 
    images: [], 
    description: '' 
  });

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onSettingsUpdate({ ...settings, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => onSettingsUpdate({ ...settings, logoUrl: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleNewProductImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const readers = Array.from(files).map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });

      Promise.all(readers).then(newImages => {
        setNewProd(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
      });
    }
  };

  const removeImageFromNewProd = (index: number) => {
    setNewProd(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleAdd = () => {
    if (newProd.images.length === 0 || !newProd.title || !newProd.price) {
      alert("الرجاء إكمال بيانات المنتج الأساسية وإضافة صورة واحدة على الأقل");
      return;
    }
    onAddProduct({
      id: Date.now().toString(),
      ...newProd
    });
    setNewProd({ title: '', price: '', images: [], description: '' });
    alert("تمت إضافة المنتج بنجاح");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-zinc-200 rounded-3xl w-full max-w-3xl p-6 sm:p-10 shadow-2xl relative" dir="rtl">
        <button onClick={onClose} className="absolute top-6 left-6 text-zinc-400 hover:text-zinc-900 text-4xl leading-none">&times;</button>
        
        <h2 className="text-3xl font-bold mb-8 text-zinc-900 border-b border-zinc-100 pb-6 font-serif">لوحة التحكم</h2>

        <div className="space-y-10 max-h-[65vh] overflow-y-auto px-2 custom-scrollbar">
          {/* Settings Section */}
          <section className="bg-zinc-50/50 p-6 rounded-2xl border border-zinc-100 space-y-6">
            <h3 className="text-xl font-bold text-zinc-800 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#d4bc9e] rounded-full"></span>
              إعدادات المتجر
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">رابط استمارة جوجل</label>
                <input 
                  type="text" name="googleFormUrl" value={settings.googleFormUrl} 
                  onChange={handleSettingsChange}
                  className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm font-sans focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">تغيير الشعار</label>
                <div className="flex items-center gap-4">
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="text-xs" />
                  {settings.logoUrl && <img src={settings.logoUrl} className="w-10 h-10 rounded-full border border-zinc-200" alt="Current Logo" />}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">رقم الهاتف</label>
                <input 
                  type="text" name="phoneNumber" value={settings.phoneNumber} 
                  onChange={handleSettingsChange}
                  className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm font-sans focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">رقم الواتساب</label>
                <input 
                  type="text" name="whatsappNumber" value={settings.whatsappNumber} 
                  onChange={handleSettingsChange}
                  className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm font-sans focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">رسالة التوصيل</label>
              <textarea 
                name="deliveryInfo" value={settings.deliveryInfo} 
                onChange={handleSettingsChange}
                className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm h-20 focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all"
              />
            </div>
          </section>

          {/* New Product Section */}
          <section className="bg-zinc-50/50 p-6 rounded-2xl border border-zinc-100 space-y-6">
            <h3 className="text-xl font-bold text-zinc-800 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              إضافة منتج جديد
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">اسم المنتج</label>
                  <input 
                    type="text" value={newProd.title} 
                    onChange={e => setNewProd({...newProd, title: e.target.value})}
                    className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">السعر (دج)</label>
                  <input 
                    type="text" value={newProd.price} 
                    onChange={e => setNewProd({...newProd, price: e.target.value})}
                    className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm font-sans focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">وصف المنتج</label>
                <textarea 
                  value={newProd.description} 
                  onChange={e => setNewProd({...newProd, description: e.target.value})}
                  className="w-full bg-white border border-zinc-200 p-4 rounded-xl text-sm h-28 focus:ring-2 focus:ring-green-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">صور المنتج</label>
                <div className="flex flex-wrap gap-4 items-center">
                  <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 rounded-2xl cursor-pointer hover:border-[#d4bc9e] transition-all bg-white group">
                    <span className="text-2xl text-zinc-300 group-hover:text-[#d4bc9e]">+</span>
                    <span className="text-[10px] text-zinc-400">إضافة</span>
                    <input type="file" accept="image/*" multiple onChange={handleNewProductImages} className="hidden" />
                  </label>
                  
                  {newProd.images.map((img, idx) => (
                    <div key={idx} className="relative w-24 h-24 group">
                      <img src={img} alt="preview" className="w-full h-full object-cover rounded-2xl shadow-sm border border-zinc-100" />
                      <button 
                        onClick={() => removeImageFromNewProd(idx)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm shadow-md hover:bg-red-600 transition-colors"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={handleAdd}
                  className="w-full bg-zinc-900 text-white px-8 py-5 rounded-2xl font-bold hover:bg-black transition-all shadow-xl active:scale-95 text-lg"
                >
                  حفظ المنتج الجديد
                </button>
              </div>
            </div>
          </section>
        </div>

        <button 
          onClick={onClose}
          className="mt-10 w-full py-4 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-colors font-bold text-zinc-400 hover:text-zinc-900"
        >
          إغلاق النافذة
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;
