import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { useSettings } from './SettingsContext';

type Language = 'es' | 'en';

interface I18nContextType {
  lang: Language;
  t: any;
  setLang: (l: Language) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { settings } = useSettings();
  const [lang, setLang] = useState<Language>('es');

  const translations = useMemo(() => {
    return {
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
          headline: settings.hero.titleEs,
          subheadline: settings.hero.subEs,
          ctaPrimary: 'Crear mi pack',
          ctaSecondary: 'Ver ejemplos',
          trust: {
            travelers: '+500 viajeros felices',
            response: 'Respuesta en 24h',
            price: 'Mejor precio garantizado'
          }
        },
        benefits: {
          title: settings.benefits.titleEs,
          items: settings.benefits.itemsEs
        },
        packs: {
          title: settings.packs.titleEs,
          subHeadline: settings.packs.subEs,
          budget: {
            name: settings.packs.budgetEs.name,
            price: 'desde 699€',
            items: settings.packs.budgetEs.items
          },
          couple: {
            name: settings.packs.coupleEs.name,
            price: 'desde 1299€',
            items: settings.packs.coupleEs.items
          },
          luxury: {
            name: settings.packs.luxuryEs.name,
            price: 'desde 2499€',
            items: settings.packs.luxuryEs.items
          },
          cta: 'Quiero este pack'
        },
        howItWorks: {
          title: settings.howItWorks.titleEs,
          steps: settings.howItWorks.stepsEs
        },
        form: {
          title: settings.contact.titleEs,
          subtitle: settings.contact.subEs,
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
          headline: settings.hero.titleEn,
          subheadline: settings.hero.subEn,
          ctaPrimary: 'Create my pack',
          ctaSecondary: 'View examples',
          trust: {
            travelers: '+500 happy travelers',
            response: '24h response',
            price: 'Best price guaranteed'
          }
        },
        benefits: {
          title: settings.benefits.titleEn,
          items: settings.benefits.itemsEn
        },
        packs: {
          title: settings.packs.titleEn,
          subHeadline: settings.packs.subEn,
          budget: {
            name: settings.packs.budgetEn.name,
            price: 'from 699€',
            items: settings.packs.budgetEn.items
          },
          couple: {
            name: settings.packs.coupleEn.name,
            price: 'from 1299€',
            items: settings.packs.coupleEn.items
          },
          luxury: {
            name: settings.packs.luxuryEn.name,
            price: 'from 2499€',
            items: settings.packs.luxuryEn.items
          },
          cta: 'I want this pack'
        },
        howItWorks: {
          title: settings.howItWorks.titleEn,
          steps: settings.howItWorks.stepsEn
        },
        form: {
          title: settings.contact.titleEn,
          subtitle: settings.contact.subEn,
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
  }, [settings]);

  return (
    <I18nContext.Provider value={{ lang, t: (translations as any)[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}
