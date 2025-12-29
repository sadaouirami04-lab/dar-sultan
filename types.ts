
export interface Product {
  id: string;
  images: string[];
  price: string;
  title: string;
  description: string;
}

export interface SiteSettings {
  googleFormUrl: string;
  phoneNumber: string;
  whatsappNumber: string;
  logoUrl: string;
  deliveryInfo: string;
}