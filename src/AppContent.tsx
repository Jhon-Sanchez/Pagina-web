import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Car, 
  Hotel, 
  MapPin, 
  Utensils, 
  Users, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Star,
  Globe,
  Plus,
  MessageCircle,
  Menu,
  X
} from 'lucide-react';
import { useI18n } from './context/I18nContext';

// --- Shared Components ---

function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }) {
  const styles = {
    primary: 'bg-ocean-blue text-white hover:bg-[#B71C1C] shadow-lg shadow-red-900/40 hover:shadow-red-900/60',
    secondary: 'bg-volcanic-sand text-white hover:bg-opacity-90',
    outline: 'border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm'
  };
  
  return (
    <button 
      className={`px-8 py-4 rounded-full font-semibold transition-all active:scale-95 disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// --- Sections ---

function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect pt-3 pb-3' : 'bg-transparent pt-6 pb-6'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-ocean-blue rounded-xl flex items-center justify-center shadow-lg shadow-red-900/20">
            <span className="text-white font-bold text-xl uppercase italic">L</span>
          </div>
          <span className={`text-xl font-bold tracking-tighter uppercase ${isScrolled ? 'text-premium-black' : 'text-white'}`}>
            LanzaLuxury
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { id: 'packs', label: t.nav.packs },
            { id: 'how-it-works', label: t.nav.howItWorks },
            { id: 'testimonials', label: t.nav.testimonials },
            { id: 'contact', label: t.nav.contact }
          ].map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              className={`text-sm font-medium hover:opacity-70 transition-opacity ${isScrolled ? 'text-premium-black' : 'text-white'}`}
            >
              {item.label}
            </a>
          ))}
          
          <div className="flex items-center gap-4 ml-4">
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className={`flex items-center gap-2 text-sm font-semibold uppercase ${isScrolled ? 'text-premium-black' : 'text-white'}`}
            >
              <Globe size={16} />
              {lang}
            </button>
            <Button variant="primary" className="py-2.5 px-6 text-sm" onClick={() => window.location.href='#contact'}>
              {t.nav.cta}
            </Button>
          </div>
        </div>

        {/* Mobile menu button */}
        <button 
          className={`lg:hidden ${isScrolled ? 'text-premium-black' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl lg:hidden p-6 flex flex-col gap-6"
          >
             <button 
              onClick={() => { setLang(lang === 'es' ? 'en' : 'es'); setIsMobileMenuOpen(false); }}
              className="flex items-center gap-2 text-sm font-semibold uppercase text-premium-black"
            >
              <Globe size={16} />
              {lang === 'es' ? 'English' : 'Español'}
            </button>
            <a href="#packs" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Packs</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">How it works</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-ocean-blue text-white py-4 rounded-xl text-center font-bold">
              {t.nav.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1621213032501-163e7759ff53?auto=format&fit=crop&q=80&w=2000" 
          alt="Timanfaya National Park, Lanzarote" 
          className="w-full h-full object-cover opacity-80 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Intense volcanic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
              }
            }
          }}
          className="text-white"
        >
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-ocean-blue animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest">{t.hero.trust.response}</span>
          </motion.div>
          
          <motion.h1 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6"
          >
            {t.hero.headline}
          </motion.h1>
          
          <motion.p 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-lg md:text-xl text-white/80 max-w-lg mb-10 leading-relaxed"
          >
            {t.hero.subheadline}
          </motion.p>
          
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" onClick={() => window.location.href='#contact'}>
              {t.hero.ctaPrimary}
            </Button>
            <Button variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-black">
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>

          <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="mt-12 flex flex-wrap items-center gap-8 text-white/60"
          >
            <div className="flex items-center gap-2">
              <Users size={18} />
              <span className="text-sm">{t.hero.trust.travelers}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} />
              <span className="text-sm">{t.hero.trust.price}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Benefits() {
  const { t } = useI18n();
  const items = [
    { icon: <Clock />, ...t.benefits.time },
    { icon: <CheckCircle2 />, ...t.benefits.organized },
    { icon: <ShieldCheck />, ...t.benefits.price },
    { icon: <Star />, ...t.benefits.premium },
    { icon: <MapPin />, ...t.benefits.experts }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{t.benefits.title}</h2>
          <div className="w-20 h-1.5 bg-ocean-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-soft-gray border border-gray-100 flex flex-col items-center text-center group transition-all"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-ocean-blue mb-6 shadow-sm group-hover:bg-ocean-blue group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackCard({ pack, type }: { pack: any, type: string }) {
  const { t } = useI18n();
  const icons = [<Hotel />, <Car />, <Utensils />, <Star />];
  
  return (
    <div className="card-premium h-full flex flex-col p-8 group">
      <div className="inline-flex items-center gap-2 text-ocean-blue mb-4">
        <span className="text-xs font-bold uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">{type}</span>
      </div>
      <h3 className="text-2xl font-bold mb-2 uppercase tracking-tighter">{pack.name}</h3>
      <div className="text-3xl font-bold text-ocean-blue mb-8 leading-none">
        {pack.price}
      </div>
      
      <div className="space-y-4 mb-10 flex-grow">
        {pack.items.map((item: string, i: number) => (
          <div key={i} className="flex items-center gap-3 text-gray-600">
            <div className="text-ocean-blue/40">{icons[i % icons.length]}</div>
            <span className="text-sm font-medium">{item}</span>
          </div>
        ))}
      </div>
      
      <Button variant="primary" className="w-full">
        {t.packs.cta}
      </Button>
    </div>
  );
}

function Packs() {
  const { t } = useI18n();
  return (
    <section id="packs" className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">{t.packs.title}</h2>
            <p className="text-gray-500 max-w-md">Lanzarote es único. Elige el pack que mejor se adapte a tu estilo de viaje.</p>
          </div>
          <div className="hidden md:block">
            <Button variant="outline" className="text-sm py-3">Ver todos los destinos</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <PackCard pack={t.packs.budget} type="Ready" />
          <PackCard pack={t.packs.couple} type="Popular" />
          <PackCard pack={t.packs.luxury} type="Exclusive" />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const { t } = useI18n();
  const steps = [
    { title: t.howItWorks.step1.title, desc: t.howItWorks.step1.desc, num: '01' },
    { title: t.howItWorks.step2.title, desc: t.howItWorks.step2.desc, num: '02' },
    { title: t.howItWorks.step3.title, desc: t.howItWorks.step3.desc, num: '03' },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">{t.howItWorks.title}</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] h-px bg-gray-100 -translate-y-1/2 z-0"></div>
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-ocean-blue text-white flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-500 max-w-[200px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        alert('Error sending request. Please try again.');
      }
    } catch (error) {
      console.error('Lead submission failed:', error);
      alert('Network error. Please check your connection.');
    } finally {
      setLoading(true);
      // Extra delay for premium feel
      setTimeout(() => setLoading(false), 800);
    }
  };

  return (
    <section id="contact" className="py-24 bg-ocean-blue relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-15deg] translate-x-20"></div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        <div className="text-white">
          <h2 className="text-5xl font-bold mb-6">{t.form.title}</h2>
          <p className="text-xl text-white/70 mb-10 leading-relaxed">{t.form.subtitle}</p>
          
          <div className="space-y-6">
            {[
              t.lang === 'es' ? "Propuesta personalizada en < 24h" : "Personalized proposal in < 24h",
              t.lang === 'es' ? "Sin compromiso de reserva" : "No booking commitment",
              t.lang === 'es' ? "Atención por agentes locales" : "Handled by local agents",
              t.lang === 'es' ? "Los mejores partners de la isla" : "Best island partners"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 size={14} />
                </div>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl">
          {success ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">{t.lang === 'es' ? '¡Solicitud Enviada!' : 'Request Sent!'}</h3>
              <p className="text-gray-500">{t.form.success}</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.name}</label>
                  <input required name="name" type="text" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-ocean-blue outline-none transition-all" placeholder="Juan Pérez" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.email}</label>
                  <input required name="email" type="email" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-ocean-blue outline-none transition-all" placeholder="juan@email.com" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.whatsapp}</label>
                  <input name="whatsapp" type="text" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-ocean-blue outline-none transition-all" placeholder="+34 600 000 000" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.dates}</label>
                  <input required name="dates" type="date" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-ocean-blue outline-none transition-all cursor-pointer" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.budget}</label>
                  <select name="budget" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-ocean-blue outline-none transition-all appearance-none cursor-pointer">
                    <option>500€ - 1000€</option>
                    <option>1000€ - 2000€</option>
                    <option>2000€ - 5000€</option>
                    <option>+5000€ (VIP)</option>
                  </select>
                </div>
                <div className="flex flex-col">
                   <label className="block text-xs font-bold uppercase text-gray-400 mb-2">{t.form.type}</label>
                   <input name="type" type="hidden" id="selected-type" value={t.form.typeOptions[0]} />
                   <div className="flex flex-wrap gap-2">
                    {t.form.typeOptions.map((opt, i) => (
                      <button 
                        key={i} 
                        type="button" 
                        onClick={(e) => {
                          const target = document.getElementById('selected-type') as HTMLInputElement;
                          if(target) target.value = opt;
                          const btns = (e.currentTarget.parentElement as HTMLElement).children;
                          for(let b of Array.from(btns)) b.classList.remove('bg-ocean-blue', 'text-white');
                          e.currentTarget.classList.add('bg-ocean-blue', 'text-white');
                        }}
                        className={`px-3 py-2 rounded-xl border border-gray-100 text-xs font-bold uppercase hover:bg-ocean-blue hover:text-white transition-colors ${i === 0 ? 'bg-ocean-blue text-white' : 'bg-gray-50 text-gray-500'}`}
                      >
                        {opt}
                      </button>
                    ))}
                   </div>
                </div>
              </div>

              <Button disabled={loading} className="w-full py-5 text-lg shadow-xl shadow-blue-100">
                {loading ? (t.lang === 'es' ? 'Enviando...' : 'Sending...') : t.form.submit}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { t } = useI18n();
  const reviews = [
    { name: 'Marta y Luis', role: 'Pareja', text: 'Nos organizaron todo en 1 día. Increíble experiencia.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { name: 'Sophie', role: 'UK', text: 'Mucho mejor que reservar por separado.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { name: 'Daniel', role: 'Germany', text: 'Servicio premium de verdad.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-center mb-16">{t.nav.testimonials}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="p-10 rounded-[2rem] bg-soft-gray border border-gray-100 relative">
              <div className="flex gap-1 text-volcanic-sand mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg font-medium text-premium-black mb-8 italic">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <img src={rev.img} alt={rev.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{rev.name}</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-premium-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-ocean-blue rounded-lg flex items-center justify-center font-bold">L</div>
              <span className="text-2xl font-bold tracking-tight">LanzaLuxury</span>
            </div>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
              Diseñamos experiencias premium en Lanzarote. Tu tiempo es valioso, nosotros nos encargamos de que sea inolvidable.
            </p>
            <div className="flex items-center gap-6">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-ocean-blue transition-colors cursor-pointer">
                <Globe size={20} />
              </div>
              {/* Add more icons as needed */}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">{t.footer.about}</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-xs text-center">© 2026 LanzaLuxury. Proyectado con amor por especialistas locales.</p>
          <div className="flex items-center gap-8 opacity-40 grayscale h-6">
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-full" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-full" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-full" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <motion.a 
      href="https://wa.me/34600000000"
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-200"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
}

// --- Main App ---

export default function AppContent() {
  return (
    <div className="min-h-screen font-sans text-premium-black bg-white selection:bg-ocean-blue selection:text-white">
      <Navbar />
      <Hero />
      <Benefits />
      <Packs />
      <HowItWorks />
      <Testimonials />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
