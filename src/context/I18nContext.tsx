import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

const translations = {
  es: {
    nav: {
      home: 'Inicio',
      packs: 'Packs',
      howItWorks: 'Cómo funciona',
      testimonials: 'Testimonios',
      contact: 'Contacto',
      cta: 'Crear mi pack'
    },
    hero: {
      headline: 'Tus vacaciones perfectas en Lanzarote, diseñadas según tu presupuesto',
      subheadline: 'Hotel, coche, restaurantes y experiencias únicas. Tú nos dices cuánto quieres gastar y nosotros lo organizamos todo.',
      ctaPrimary: 'Crear mi pack',
      ctaSecondary: 'Ver ejemplos',
      trust: {
        travelers: '+500 viajeros felices',
        response: 'Respuesta en 24h',
        price: 'Mejor precio garantizado'
      }
    },
    benefits: {
      title: '¿Por qué elegir LanzaLuxury?',
      time: { title: 'Ahorra tiempo', desc: 'Olvídate de buscar durante horas.' },
      organized: { title: 'Todo organizado', desc: 'Nos encargamos de todo.' },
      price: { title: 'Mejores precios', desc: 'Partners seleccionados.' },
      premium: { title: 'Opciones premium', desc: 'Experiencias únicas.' },
      experts: { title: 'Expertos locales', desc: 'Conocemos Lanzarote al detalle.' }
    },
    packs: {
      title: 'Packs Recomendados',
      budget: {
        name: 'Pack Budget',
        price: 'desde 699€',
        items: ['Hotel 3*', 'Coche básico', 'Recomendaciones locales']
      },
      couple: {
        name: 'Pack Couple',
        price: 'desde 1299€',
        items: ['Hotel boutique', 'Coche premium', 'Cena romántica', 'Excursión especial']
      },
      luxury: {
        name: 'Pack Luxury',
        price: 'desde 2499€',
        items: ['Villa / hotel 5*', 'SUV premium', 'Concierge', 'Experiencias VIP']
      },
      cta: 'Quiero este pack'
    },
    howItWorks: {
      title: 'Cómo funciona',
      step1: { title: 'Elige presupuesto', desc: 'Cuéntanos cuánto quieres invertir.' },
      step2: { title: 'Recibe propuesta', desc: 'En menos de 24h tendrás tu plan.' },
      step3: { title: 'Reserva y disfruta', desc: 'Nosotros gestionamos el resto.' }
    },
    form: {
      title: 'Diseña tu Pack Personalizado',
      subtitle: 'Cuéntanos tus planes y nosotros lo haremos realidad.',
      name: 'Nombre',
      email: 'Email',
      whatsapp: 'WhatsApp',
      dates: 'Fechas de viaje',
      budget: 'Presupuesto estimado',
      type: 'Tipo de viaje',
      typeOptions: ['Pareja', 'Familia', 'Premium', 'Amigos', 'Solo'],
      inclusions: '¿Qué quieres incluir?',
      comments: 'Comentarios adicionales',
      submit: 'QUIERO MI PACK',
      success: 'Gracias. En menos de 24h recibirás tu propuesta personalizada.'
    },
    footer: {
      about: 'Sobre nosotros',
      legal: 'Legal',
      privacy: 'Privacidad',
      cookies: 'Cookies',
      terms: 'Términos'
    }
  },
  en: {
    nav: {
      home: 'Home',
      packs: 'Packs',
      howItWorks: 'How it works',
      testimonials: 'Testimonials',
      contact: 'Contact',
      cta: 'Create my pack'
    },
    hero: {
      headline: 'Your perfect Lanzarote holidays, designed for your budget',
      subheadline: 'Hotel, car, restaurants and unique experiences. You tell us your budget, we organize everything.',
      ctaPrimary: 'Create my pack',
      ctaSecondary: 'View examples',
      trust: {
        travelers: '+500 happy travelers',
        response: '24h response',
        price: 'Best price guaranteed'
      }
    },
    benefits: {
      title: 'Why choose LanzaLuxury?',
      time: { title: 'Save time', desc: 'Forget about searching for hours.' },
      organized: { title: 'All organized', desc: 'We take care of everything.' },
      price: { title: 'Best prices', desc: 'Curated partners.' },
      premium: { title: 'Premium options', desc: 'Unique experiences.' },
      experts: { title: 'Local experts', desc: 'We know Lanzarote inside out.' }
    },
    packs: {
      title: 'Recommended Packs',
      budget: {
        name: 'Pack Budget',
        price: 'from 699€',
        items: ['3* Hotel', 'Economy car', 'Local recommendations']
      },
      couple: {
        name: 'Pack Couple',
        price: 'from 1299€',
        items: ['Boutique hotel', 'Premium car', 'Romantic dinner', 'Special excursion']
      },
      luxury: {
        name: 'Pack Luxury',
        price: 'from 2499€',
        items: ['Villa / 5* Hotel', 'Premium SUV', 'Concierge', 'VIP experiences']
      },
      cta: 'I want this pack'
    },
    howItWorks: {
      title: 'How it works',
      step1: { title: 'Pick budget', desc: 'Tell us your target investment.' },
      step2: { title: 'Receive proposal', desc: 'Get your plan in less than 24h.' },
      step3: { title: 'Book & Enjoy', desc: 'We handle the rest.' }
    },
    form: {
      title: 'Design your Personal Pack',
      subtitle: 'Tell us your plans and we will make it happen.',
      name: 'Name',
      email: 'Email',
      whatsapp: 'WhatsApp',
      dates: 'Travel Dates',
      budget: 'Estimated budget',
      type: 'Trip type',
      typeOptions: ['Couple', 'Family', 'Premium', 'Friends', 'Solo'],
      inclusions: 'What to include?',
      comments: 'Additional comments',
      submit: 'I WANT MY PACK',
      success: 'Thank you. You will receive your personalized proposal in less than 24h.'
    },
    footer: {
      about: 'About us',
      legal: 'Legal',
      privacy: 'Privacy',
      cookies: 'Cookies',
      terms: 'Terms'
    }
  }
};

type Content = typeof translations.es;

interface I18nContextType {
  lang: Language;
  t: Content;
  setLang: (l: Language) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('es');
  return (
    <I18nContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}
