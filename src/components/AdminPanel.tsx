import { useState, useEffect } from 'react';
import { useSettings, SiteSettings } from '../context/SettingsContext';
import { X, Save, Upload, Settings, Home, Briefcase, Info, MessageSquare, Star, User, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type TabId = 'hero' | 'benefits' | 'packs' | 'how' | 'contact' | 'testimonials';

export default function AdminPanel() {
  const { settings, updateSettings, uploadImage, isAdmin, setIsAdmin } = useSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [tempSettings, setTempSettings] = useState<SiteSettings>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('hero');

  useEffect(() => {
    setTempSettings(settings);
  }, [settings]);

  if (!isAdmin) {
    return (
      <button 
        onClick={() => setIsAdmin(true)}
        className="fixed bottom-4 left-4 z-50 p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white/50 hover:text-white transition-colors"
        title="Admin Mode"
      >
        <Settings size={20} />
      </button>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    await updateSettings(tempSettings);
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, testIndex?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file);
    
    if (typeof testIndex === 'number') {
      const newReviews = [...tempSettings.testimonials.reviews];
      newReviews[testIndex] = { ...newReviews[testIndex], img: url };
      setTempSettings(prev => ({
        ...prev,
        testimonials: { ...prev.testimonials, reviews: newReviews }
      }));
    } else {
      setTempSettings(prev => ({
        ...prev,
        hero: { ...prev.hero, imageUrl: url }
      }));
    }
  };

  const tabs: { id: TabId; label: string; icon: any }[] = [
    { id: 'hero', label: 'Portada', icon: <Home size={18} /> },
    { id: 'benefits', label: 'Beneficios', icon: <Star size={18} /> },
    { id: 'packs', label: 'Packs', icon: <Briefcase size={18} /> },
    { id: 'how', label: 'Proceso', icon: <Info size={18} /> },
    { id: 'contact', label: 'Contacto', icon: <MessageSquare size={18} /> },
    { id: 'testimonials', label: 'Reseñas', icon: <User size={18} /> },
  ];

  return (
    <>
      <div className="fixed bottom-4 left-4 z-50 flex gap-2">
        <button 
          onClick={() => setIsEditing(true)}
          className="bg-ocean-blue text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 font-medium"
        >
          <Settings size={18} />
          Panel Admin
        </button>
        <button 
          onClick={() => setIsAdmin(false)}
          className="bg-black/80 text-white p-2 rounded-lg"
        >
          <X size={18} />
        </button>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-y-0 left-0 w-full max-w-xl bg-white z-[60] shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-black text-premium-black flex items-center gap-2 uppercase">
                <Settings className="text-ocean-blue" />
                DASHBOARD ADMIN
              </h2>
              <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
              <div className="w-20 md:w-32 bg-gray-50 border-r py-6 flex flex-col gap-2 px-2 shrink-0">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-ocean-blue text-white shadow-md' : 'text-gray-400 hover:bg-gray-200'}`}
                  >
                    {tab.icon}
                    <span className="text-[10px] mt-1 font-bold uppercase hidden md:block">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-8 bg-white selection:bg-ocean-blue selection:text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8 pb-10"
                  >
                    {activeTab === 'hero' && (
                      <section className="space-y-6">
                        <Title icon={<Home/>} label="SECCIÓN PORTADA" />
                        <Field label="Título ES" value={tempSettings.hero.titleEs} onChange={v => setTempSettings(p=>({...p, hero:{...p.hero, titleEs: v}}))} />
                        <Field label="Título EN" value={tempSettings.hero.titleEn} onChange={v => setTempSettings(p=>({...p, hero:{...p.hero, titleEn: v}}))} />
                        <Field label="Subtítulo ES" isTextArea value={tempSettings.hero.subEs} onChange={v => setTempSettings(p=>({...p, hero:{...p.hero, subEs: v}}))} />
                        <Field label="Subtítulo EN" isTextArea value={tempSettings.hero.subEn} onChange={v => setTempSettings(p=>({...p, hero:{...p.hero, subEn: v}}))} />
                        <ImageField label="Fondo Portada" url={tempSettings.hero.imageUrl} onUpload={handleImageUpload} />
                      </section>
                    )}

                    {activeTab === 'benefits' && (
                      <section className="space-y-6">
                        <Title icon={<Star/>} label="CARACTERÍSTICAS" />
                        <Field label="Título Sección (ES)" value={tempSettings.benefits.titleEs} onChange={v => setTempSettings(p=>({...p, benefits:{...p.benefits, titleEs: v}}))} />
                        
                        <div className="space-y-4 pt-4 border-t">
                          <label className="text-xs font-black uppercase text-ocean-blue tracking-widest">Editar Beneficios (ES)</label>
                          {tempSettings.benefits.itemsEs.map((item, i) => (
                            <div key={i} className="p-4 bg-gray-50 rounded-xl space-y-3">
                              <Field label={`Beneficio ${i+1} - Título`} value={item.title} onChange={v => {
                                const newItems = [...tempSettings.benefits.itemsEs];
                                newItems[i] = {...newItems[i], title: v};
                                setTempSettings(p=>({...p, benefits:{...p.benefits, itemsEs: newItems}}));
                              }} />
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {activeTab === 'packs' && (
                      <section className="space-y-6">
                        <Title icon={<Briefcase/>} label="CATÁLOGO DE PACKS" />
                        <Field label="Título Packs (ES)" value={tempSettings.packs.titleEs} onChange={v => setTempSettings(p=>({...p, packs:{...p.packs, titleEs: v}}))} />
                        <Field label="Slogan (ES)" value={tempSettings.packs.subEs} onChange={v => setTempSettings(p=>({...p, packs:{...p.packs, subEs: v}}))} />
                        
                        <div className="space-y-4 pt-4 border-t">
                          <Field label="Pack Budget (ES)" value={tempSettings.packs.budgetEs.name} onChange={v => setTempSettings(p=>({...p, packs:{...p.packs, budgetEs:{...p.packs.budgetEs, name: v}}}))} />
                          <Field label="Pack Couple (ES)" value={tempSettings.packs.coupleEs.name} onChange={v => setTempSettings(p=>({...p, packs:{...p.packs, coupleEs:{...p.packs.coupleEs, name: v}}}))} />
                          <Field label="Pack Luxury (ES)" value={tempSettings.packs.luxuryEs.name} onChange={v => setTempSettings(p=>({...p, packs:{...p.packs, luxuryEs:{...p.packs.luxuryEs, name: v}}}))} />
                        </div>
                      </section>
                    )}

                    {activeTab === 'testimonials' && (
                      <section className="space-y-8">
                        <Title icon={<User/>} label="TESTIMONIOS DE CLIENTES" />
                        {tempSettings.testimonials.reviews.map((rev, idx) => (
                          <div key={idx} className="p-6 bg-gray-50 rounded-2xl space-y-4 border border-gray-100">
                             <div className="flex items-center gap-4 mb-2">
                                <img src={rev.img} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                                <label className="text-xs bg-white px-3 py-1.5 border rounded-lg cursor-pointer hover:bg-gray-100 font-bold uppercase">
                                  Cambiar Foto
                                  <input type="file" hidden onChange={e => handleImageUpload(e, idx)} accept="image/*" />
                                </label>
                             </div>
                            <Field label="Nombre" value={rev.name} onChange={v => {
                              const newReviews = [...tempSettings.testimonials.reviews];
                              newReviews[idx] = {...newReviews[idx], name: v};
                              setTempSettings(p=>({...p, testimonials:{...p.testimonials, reviews: newReviews}}));
                            }} />
                            <Field label="Comentario" isTextArea value={rev.text} onChange={v => {
                              const newReviews = [...tempSettings.testimonials.reviews];
                              newReviews[idx] = {...newReviews[idx], text: v};
                              setTempSettings(p=>({...p, testimonials:{...p.testimonials, reviews: newReviews}}));
                            }} />
                          </div>
                        ))}
                      </section>
                    )}

                    {activeTab === 'how' && (
                      <section className="space-y-6">
                        <Title icon={<Info/>} label="MÉTODO DE TRABAJO" />
                        <Field label="Título Sección (ES)" value={tempSettings.howItWorks.titleEs} onChange={v => setTempSettings(p=>({...p, howItWorks:{...p.howItWorks, titleEs: v}}))} />
                        <div className="space-y-4 pt-4 border-t">
                          {tempSettings.howItWorks.stepsEs.map((step, i) => (
                            <div key={i} className="p-4 bg-gray-50 rounded-xl space-y-2">
                              <Field label={`Paso ${i+1} - Título`} value={step.title} onChange={v => {
                                const newSteps = [...tempSettings.howItWorks.stepsEs];
                                newSteps[i] = {...newSteps[i], title: v};
                                setTempSettings(p=>({...p, howItWorks:{...p.howItWorks, stepsEs: newSteps}}));
                              }} />
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {activeTab === 'contact' && (
                      <section className="space-y-6">
                        <Title icon={<MessageSquare/>} label="SECCIÓN DE CAPTACIÓN" />
                        <Field label="Título Formulario (ES)" value={tempSettings.contact.titleEs} onChange={v => setTempSettings(p=>({...p, contact:{...p.contact, titleEs: v}}))} />
                        <Field label="Llamada a la acción (ES)" isTextArea value={tempSettings.contact.subEs} onChange={v => setTempSettings(p=>({...p, contact:{...p.contact, subEs: v}}))} />
                      </section>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="w-full bg-ocean-blue text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-red-900/10 hover:bg-[#B71C1C] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isSaving ? 'Guardando...' : (
                  <>
                    <Save size={24} />
                    PUBLICAR EN VIVO
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Title({ icon, label }: { icon: any; label: string }) {
  return (
    <h3 className="text-lg font-black flex items-center gap-2 text-premium-black uppercase tracking-tighter">
      <span className="text-ocean-blue">{icon}</span>
      {label}
    </h3>
  );
}

function ImageField({ label, url, onUpload, idx }: { label: string; url: string; onUpload: any; idx?: number }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-black uppercase text-gray-400 tracking-tighter">{label}</label>
      <div className="flex gap-4 items-center">
        <img src={url} className="w-32 h-20 object-cover rounded-xl border-2 border-gray-100 shadow-md" />
        <label className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-ocean-blue hover:bg-blue-50 transition-all">
          <Upload size={20} className="text-ocean-blue mb-1" />
          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Subir Archivo</span>
          <input type="file" hidden onChange={e => onUpload(e, idx)} accept="image/*" />
        </label>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, isTextArea = false }: { label: string; value: string; onChange: (v: string) => void; isTextArea?: boolean }) {
  return (
    <div className="space-y-1.5 text-left">
      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{label}</label>
      {isTextArea ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-4 focus:ring-ocean-blue/10 focus:bg-white outline-none transition-all h-28 resize-none font-medium text-premium-black text-sm"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-4 focus:ring-ocean-blue/10 focus:bg-white outline-none transition-all font-medium text-premium-black text-sm"
        />
      )}
    </div>
  );
}
