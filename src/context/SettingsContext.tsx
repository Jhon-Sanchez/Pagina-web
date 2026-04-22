import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface SiteSettings {
  hero: {
    titleEs: string;
    titleEn: string;
    subEs: string;
    subEn: string;
    imageUrl: string;
  };
  benefits: {
    titleEs: string;
    titleEn: string;
    itemsEs: { title: string; desc: string }[];
    itemsEn: { title: string; desc: string }[];
  };
  packs: {
    titleEs: string;
    titleEn: string;
    subEs: string;
    subEn: string;
    budgetEs: { name: string; items: string[] };
    budgetEn: { name: string; items: string[] };
    coupleEs: { name: string; items: string[] };
    coupleEn: { name: string; items: string[] };
    luxuryEs: { name: string; items: string[] };
    luxuryEn: { name: string; items: string[] };
  };
  howItWorks: {
    titleEs: string;
    titleEn: string;
    stepsEs: { title: string; desc: string }[];
    stepsEn: { title: string; desc: string }[];
  };
  contact: {
    titleEs: string;
    titleEn: string;
    subEs: string;
    subEn: string;
  };
  testimonials: {
    titleEs: string;
    titleEn: string;
    reviews: { name: string; role: string; text: string; img: string }[];
  };
}

const defaultSettings: SiteSettings = {
  hero: {
    titleEs: 'Experimenta la fuerza volcánica de Lanzarote',
    titleEn: 'Experience the volcanic power of Lanzarote',
    subEs: 'Diseñamos tu escapada perfecta entre volcanes y lava. Tú pones el presupuesto, nosotros creamos la experiencia premium.',
    subEn: 'Bespoke luxury escapes between volcanoes and lava. Tell us your budget, we define the premium experience.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Timanfaya_colors_-_25411490706.jpg'
  },
  benefits: {
    titleEs: '¿Por qué elegir LanzaLuxury?',
    titleEn: 'Why choose LanzaLuxury?',
    itemsEs: [
      { title: 'Ahorra tiempo', desc: 'Olvídate de buscar durante horas.' },
      { title: 'Todo organizado', desc: 'Nos encargamos de todo.' },
      { title: 'Mejores precios', desc: 'Partners seleccionados.' },
      { title: 'Opciones premium', desc: 'Experiencias únicas.' },
      { title: 'Expertos locales', desc: 'Conocemos Lanzarote al detalle.' }
    ],
    itemsEn: [
      { title: 'Save time', desc: 'Forget about searching for hours.' },
      { title: 'All organized', desc: 'We take care of everything.' },
      { title: 'Best prices', desc: 'Curated partners.' },
      { title: 'Premium options', desc: 'Unique experiences.' },
      { title: 'Local experts', desc: 'We know Lanzarote inside out.' }
    ]
  },
  packs: {
    titleEs: 'Packs Recomendados',
    titleEn: 'Recommended Packs',
    subEs: 'Lanzarote es único. Elige el pack que mejor se adapte a tu estilo de viaje.',
    subEn: 'Lanzarote is unique. Choose the pack that best suits your travel style.',
    budgetEs: { name: 'Pack Budget', items: ['Hotel 3*', 'Coche básico', 'Recomendaciones locales'] },
    budgetEn: { name: 'Pack Budget', items: ['3* Hotel', 'Economy car', 'Local recommendations'] },
    coupleEs: { name: 'Pack Couple', items: ['Hotel boutique', 'Coche premium', 'Cena romántica', 'Excursión especial'] },
    coupleEn: { name: 'Pack Couple', items: ['Boutique hotel', 'Premium car', 'Romantic dinner', 'Special excursion'] },
    luxuryEs: { name: 'Pack Luxury', items: ['Villa / hotel 5*', 'SUV premium', 'Concierge', 'Experiencias VIP'] },
    luxuryEn: { name: 'Pack Luxury', items: ['Villa / 5* Hotel', 'Premium SUV', 'Concierge', 'VIP experiences'] },
  },
  howItWorks: {
    titleEs: 'Cómo funciona',
    titleEn: 'How it works',
    stepsEs: [
      { title: 'Elige presupuesto', desc: 'Cuéntanos cuánto quieres invertir.' },
      { title: 'Recibe propuesta', desc: 'En menos de 24h tendrás tu plan.' },
      { title: 'Reserva y disfruta', desc: 'Nosotros gestionamos el resto.' }
    ],
    stepsEn: [
      { title: 'Pick budget', desc: 'Tell us your target investment.' },
      { title: 'Receive proposal', desc: 'Get your plan in less than 24h.' },
      { title: 'Book & Enjoy', desc: 'We handle the rest.' }
    ]
  },
  contact: {
    titleEs: 'Diseña tu Pack Personalizado',
    titleEn: 'Design your Personal Pack',
    subEs: 'Cuéntanos tus planes y nosotros lo haremos realidad.',
    subEn: 'Tell us your plans and we will make it happen.',
  },
  testimonials: {
    titleEs: 'Testimonios',
    titleEn: 'Testimonials',
    reviews: [
      { name: 'Marta y Luis', role: 'Pareja', text: 'Nos organizaron todo en 1 día. Increíble experiencia.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { name: 'Sophie', role: 'UK', text: 'Mucho mejor que reservar por separado.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { name: 'Daniel', role: 'Germany', text: 'Servicio premium de verdad.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }
    ]
  }
};

interface SettingsContextType {
  settings: SiteSettings;
  isAdmin: boolean;
  setIsAdmin: (v: boolean) => void;
  updateSettings: (newSettings: SiteSettings) => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && typeof data === 'object' && Object.keys(data).length > 0) {
          setSettings(prev => ({ ...prev, ...data }));
        }
      })
      .catch(err => console.error("Error loading settings:", err));
  }, []);

  const updateSettings = async (newSettings: SiteSettings) => {
    setSettings(newSettings);
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSettings)
    });
  };

  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    return data.url;
  };

  return (
    <SettingsContext.Provider value={{ settings, isAdmin, setIsAdmin, updateSettings, uploadImage }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}
