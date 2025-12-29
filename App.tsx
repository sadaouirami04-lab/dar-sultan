
import React, { useState, useEffect, useCallback } from 'react';
import { Product, SiteSettings } from './types';
import { INITIAL_PRODUCTS, DEFAULT_SETTINGS, ADMIN_PASSWORD } from './constants';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductPage from './components/ProductPage';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Initialize state from localStorage or defaults
  useEffect(() => {
    const savedProducts = localStorage.getItem('dar_sultan_products_v3');
    const savedSettings = localStorage.getItem('dar_sultan_settings_v3');

    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts);
        // Robust Migration: handle conversion of 'image' string to 'images' array
        const migrated = parsed.map((p: any) => {
          if (p.image && !p.images) {
            const { image, ...rest } = p;
            return { ...rest, images: [image] };
          }
          if (!p.images || !Array.isArray(p.images)) {
            return { ...p, images: p.images ? [p.images] : [] };
          }
          return p;
        });
        setProducts(migrated);
      } catch (e) {
        console.error("Failed to parse products, resetting to defaults", e);
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  // Persist state changes
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('dar_sultan_products_v3', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    localStorage.setItem('dar_sultan_settings_v3', JSON.stringify(settings));
  }, [settings]);

  const handleAdminToggle = useCallback(() => {
    if (isAdminMode) {
      setIsAdminMode(false);
      return;
    }
    const pass = prompt("الرجاء إدخل كلمة المرور:");
    if (pass === ADMIN_PASSWORD) {
      setIsAdminMode(true);
    } else {
      alert("كلمة مرور خاطئة");
    }
  }, [isAdminMode]);

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const addProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const selectedProduct = products.find(p => p.id === selectedProductId);

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-amber-100">
      <Header settings={settings} onHomeClick={() => setSelectedProductId(null)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 min-h-[60vh]">
        {selectedProduct ? (
          <ProductPage 
            product={selectedProduct} 
            settings={settings}
            onBack={() => setSelectedProductId(null)}
          />
        ) : (
          <ProductGrid 
            products={products} 
            isAdmin={isAdminMode}
            onProductClick={setSelectedProductId}
            onUpdate={updateProduct}
            onDelete={deleteProduct}
          />
        )}
      </main>

      {!selectedProductId && <ContactSection settings={settings} />}
      
      <Footer 
        settings={settings} 
        onAdminToggle={handleAdminToggle} 
        isAdmin={isAdminMode}
      />

      {isAdminMode && (
        <AdminPanel 
          settings={settings}
          onSettingsUpdate={setSettings}
          onAddProduct={addProduct}
          onClose={() => setIsAdminMode(false)}
        />
      )}
    </div>
  );
};

export default App;
