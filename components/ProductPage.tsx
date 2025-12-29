
import React, { useState, useMemo } from 'react';
import { Product, SiteSettings } from '../types';
import { WILAYAS, COMMUNES_BY_WILAYA } from '../algeriaData';

interface ProductPageProps {
    product: Product;
    settings: SiteSettings;
    onBack: () => void;
}

const COLORS = [
    { name: 'رمادي', code: '#808080' },
    { name: 'بني', code: '#8B4513' },
    { name: 'أبيض', code: '#FFFFFF' },
    { name: 'بيج', code: '#F5F5DC' }
];

const ProductPage: React.FC<ProductPageProps> = ({ product, settings, onBack }) => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        wilaya: '',
        commune: '',
        neighborhood: '',
        quantity: '1',
        color: 'رمادي'
    });

    const [showCommuneDropdown, setShowCommuneDropdown] = useState(false);

    const availableCommunes = useMemo(() => {
        return COMMUNES_BY_WILAYA[formData.wilaya] || [];
    }, [formData.wilaya]);

    const handleWilayaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFormData({ ...formData, wilaya: e.target.value, commune: '' });
        setShowCommuneDropdown(false);
    };

    const nextImage = () => {
        setActiveImageIndex((prev) => (prev + 1) % product.images.length);
    };

    const prevImage = () => {
        setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const queryParams = new URLSearchParams({
            'entry.product': product.title,
            'entry.price': product.price,
            'entry.color': formData.color,
            'entry.name': formData.name,
            'entry.phone': formData.phone,
            'entry.wilaya': formData.wilaya,
            'entry.commune': formData.commune,
            'entry.address': formData.neighborhood,
            'entry.quantity': formData.quantity
        }).toString();
        
        window.open(`${settings.googleFormUrl}?${queryParams}`, '_blank');
        alert("شكراً لك! تم إرسال طلبك بنجاح. سنقوم بالاتصال بك قريباً لتأكيد الطلب.");
    };

    return (
        <div className="animate-fade-in pb-16">
            {/* زر العودة */}
            <button 
                onClick={onBack}
                className="mb-8 flex items-center gap-3 text-zinc-500 hover:text-zinc-900 transition-all font-serif group px-5 py-2.5 bg-zinc-50 rounded-full border border-zinc-100 hover:border-zinc-300 shadow-sm"
            >
                <span className="text-xl group-hover:-translate-x-1 transition-transform">→</span>
                <span className="text-base font-bold">العودة للرئيسية</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                {/* عرض الصور (Gallery with Navigation) */}
                <div className="lg:sticky lg:top-32 space-y-4">
                    <div className="relative group rounded-[2.5rem] overflow-hidden bg-zinc-50 border border-zinc-100 shadow-2xl transition-all duration-500 aspect-[4/5] flex items-center justify-center">
                        <img 
                            src={product.images[activeImageIndex]} 
                            alt={product.title} 
                            className="w-full h-full object-cover animate-[fadeIn_0.4s_ease-out]"
                        />

                        {/* Navigation Arrows */}
                        {product.images.length > 1 && (
                            <>
                                <button 
                                    onClick={prevImage}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-lg text-zinc-900 hover:bg-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                                    aria-label="Previous Image"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                                <button 
                                    onClick={nextImage}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-lg text-zinc-900 hover:bg-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                                    aria-label="Next Image"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                
                                {/* Image Counter Overlay */}
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur text-white px-4 py-1.5 rounded-full text-xs font-sans font-bold">
                                    {activeImageIndex + 1} / {product.images.length}
                                </div>
                            </>
                        )}
                    </div>
                    
                    {/* Thumbnails */}
                    {product.images.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto pb-2 px-2 scrollbar-hide">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`relative flex-shrink-0 w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImageIndex === idx ? 'border-zinc-900 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                >
                                    <img src={img} className="w-full h-full object-cover" alt={`${product.title} - ${idx + 1}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* تفاصيل المنتج والاستمارة */}
                <div className="flex flex-col gap-10">
                    <div className="border-b border-zinc-100 pb-10">
                        <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6 font-serif leading-tight">{product.title}</h2>
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-4xl font-bold text-[#d4bc9e] font-sans tracking-tight">{product.price}</span>
                            <span className="text-zinc-400 text-xl font-serif">دج</span>
                        </div>
                        
                        <p className="text-zinc-600 text-xl leading-relaxed mb-10">
                            {product.description || "قطعة ديكور فاخرة من دار سلطان صممت خصيصاً لتضفي لمسة من الأناقة والتميز على منزلك."}
                        </p>

                        {/* اختيار اللون */}
                        <div className="space-y-6">
                            <span className="text-lg font-bold text-zinc-800 block">اختر اللون المفضل:</span>
                            <div className="flex gap-5 flex-wrap">
                                {COLORS.map((c) => (
                                    <button
                                        key={c.name}
                                        type="button"
                                        onClick={() => setFormData({...formData, color: c.name})}
                                        className={`group flex flex-col items-center gap-3 transition-all p-3 rounded-2xl ${formData.color === c.name ? 'bg-zinc-50 border border-zinc-200 shadow-inner' : 'opacity-60 hover:opacity-100'}`}
                                    >
                                        <div 
                                            className={`w-12 h-12 rounded-full border-4 shadow-sm transition-all ${formData.color === c.name ? 'scale-110 border-zinc-900 ring-2 ring-zinc-200' : 'border-zinc-200 hover:border-zinc-300'}`}
                                            style={{ backgroundColor: c.code }}
                                        ></div>
                                        <span className={`text-sm font-bold ${formData.color === c.name ? 'text-zinc-900' : 'text-zinc-400'}`}>{c.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* استمارة الطلب */}
                    <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-zinc-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-zinc-500 mr-2">الاسم واللقب</label>
                                <input 
                                    type="text" required
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all placeholder:text-zinc-300"
                                    placeholder="محمد أحمد"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-zinc-500 mr-2">رقم الهاتف</label>
                                <input 
                                    type="tel" required
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                    className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all font-sans placeholder:text-zinc-300"
                                    placeholder="07xxxxxxxx"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-zinc-500 mr-2">الولاية</label>
                                <select 
                                    required
                                    value={formData.wilaya}
                                    onChange={handleWilayaChange}
                                    className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all appearance-none cursor-pointer"
                                >
                                    <option value="">اختر ولايتك</option>
                                    {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                                </select>
                            </div>
                            
                            <div className="space-y-3 flex flex-col justify-end">
                                {formData.wilaya && !showCommuneDropdown && (
                                    <button
                                        type="button"
                                        onClick={() => setShowCommuneDropdown(true)}
                                        className="w-full p-4 rounded-2xl border-2 border-[#d4bc9e] text-[#d4bc9e] font-bold hover:bg-[#d4bc9e] hover:text-white transition-all animate-[fadeIn_0.3s_ease-out]"
                                    >
                                        اختر البلدية
                                    </button>
                                )}

                                {showCommuneDropdown && (
                                    <div className="animate-[fadeIn_0.3s_ease-out] space-y-3">
                                        <label className="text-sm font-bold text-zinc-500 mr-2">البلدية</label>
                                        <select 
                                            required
                                            value={formData.commune}
                                            onChange={e => setFormData({...formData, commune: e.target.value})}
                                            className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">اختر بلديتك</option>
                                            {availableCommunes.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-bold text-zinc-500 mr-2">الحي / العنوان بالتفصيل</label>
                            <input 
                                type="text" required
                                value={formData.neighborhood}
                                onChange={e => setFormData({...formData, neighborhood: e.target.value})}
                                className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all placeholder:text-zinc-300"
                                placeholder="حي القصبة، رقم الدار 12"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-8 pt-6">
                            <div className="sm:w-36 space-y-3">
                                <label className="text-sm font-bold text-zinc-500 mr-2">الكمية</label>
                                <input 
                                    type="number" min="1" required
                                    value={formData.quantity}
                                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                                    className="w-full p-4 rounded-2xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#d4bc9e] outline-none transition-all font-sans text-center text-lg font-bold"
                                />
                            </div>
                            <button 
                                type="submit"
                                className="flex-1 py-5 bg-zinc-900 text-white font-bold rounded-2xl shadow-xl hover:bg-black hover:shadow-2xl transition-all active:scale-95 text-xl"
                            >
                                اطلب الآن
                            </button>
                        </div>

                        <div className="flex items-center justify-center gap-3 pt-6 text-zinc-400 text-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span>بياناتك محمية وسيتم تأكيد الطلب معك هاتفياً</span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
