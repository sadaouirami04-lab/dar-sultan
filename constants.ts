
import { Product, SiteSettings } from './types';

export const ADMIN_PASSWORD = "123";

export const DEFAULT_SETTINGS: SiteSettings = {
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfD_uL2wXG0-K-l_5m3O1G5pG9P_L1P9P_L1P9P_L1P9P_L1P/viewform",
  phoneNumber: "0782103058",
  whatsappNumber: "213782103058",
  logoUrl: "https://i.postimg.cc/W1Jd804H/logo.jpg",
  deliveryInfo: "توصيل سريع لـ 58 ولاية. الدفع عند الاستلام."
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "غطاء طاولة ملكي مطرز",
    images: ["https://i.postimg.cc/bY10qDfz/file-00000000fd0471fdad87524c2476c631.png"],
    price: "4500",
    description: "أضف لمسة من الفخامة إلى غرفة الطعام الخاصة بك مع غطاء الطاولة الملكي. مصنوع من قماش عالي الجودة مع تطريز يدوي دقيق يناسب أرقى المناسبات."
  },
  {
    id: "2",
    title: "ستائر مخملية فاخرة",
    images: [
      "https://i.postimg.cc/JnTXvMCH/photo-2025-12-27-14-02-37.jpg",
      "https://i.postimg.cc/hGV6L477/photo-2025-12-27-14-02-50.jpg"
    ],
    price: "1900",
    description: "ستائر مخملية ناعمة تمنح غرفتك طابعاً كلاسيكياً فاخراً. توفر عتامة كاملة وحماية من أشعة الشمس مع الحفاظ على جمالية المكان."
  },
  {
    id: "3",
    title: "أغطية كراسي مرنة",
    images: ["https://i.postimg.cc/KYcpM7Fq/photo-2025-12-27-14-00-24.jpg"],
    price: "1800",
    description: "طقم أغطية كراسي سهل التركيب والغسل. يحمي كراسيك من البقع والخدوش ويجدد مظهر غرفتك بلمحة بصرية عصرية."
  },
  {
    id: "4",
    title: "مفرش سرير كوين",
    images: ["https://i.postimg.cc/bY10qDfz/file-00000000fd0471fdad87524c2476c631.png"],
    price: "5200",
    description: "مفرش سرير بتصميم عصري وألوان هادئة. يوفر لك الراحة والدفء مع لمسة جمالية تليق بغرفة نومك."
  }
];
