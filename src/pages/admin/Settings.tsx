import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useSiteData, SiteSettings } from '../../hooks/useSiteData';
import { Save, Check, Globe, User, Share2 } from 'lucide-react';

const AdminSettings: React.FC = () => {
  const { settings } = useSiteData();
  const [formData, setFormData] = useState<SiteSettings>({
    siteName: '',
    bio: '',
    footerText: '',
    socialLinks: {
      github: '',
      twitter: '',
      linkedin: '',
    }
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'global'), formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-12 max-w-4xl">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold italic font-serif tracking-tight text-white">Ajustes del Oráculo</h1>
          <p className="text-ash mt-2 font-serif italic">Configura la identidad global de tu archivo personal.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 transition-all shadow-lg border ${
            saved 
              ? 'bg-green-900/20 text-green-400 border-green-500/50' 
              : 'bg-neutral-900 text-gold border-gold/20 hover:border-gold/50 hover:bg-neutral-800'
          }`}
        >
          {saved ? <Check size={14} /> : <Save size={14} />}
          {saving ? 'Codificando...' : saved ? 'Archivado' : 'Guardar Cambios'}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* General Settings */}
        <section className="glass-card shape-1 p-10 space-y-8">
          <div className="flex items-center gap-3 text-gold/50">
            <Globe size={18} />
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">Configuración del Vacío</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">Nombre del Sitio</label>
              <input
                type="text"
                value={formData.siteName}
                onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all font-serif italic text-xl text-white"
                placeholder="La Vorágine"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">Manifiesto / Biografía</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all h-40 resize-none font-serif text-lg text-ash leading-relaxed"
                placeholder="Este es mi archivo personal. Un vertedero de pensamientos..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">Sello del Footer</label>
              <input
                type="text"
                value={formData.footerText}
                onChange={(e) => setFormData({ ...formData, footerText: e.target.value })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all font-mono text-xs text-ash"
                placeholder="© 2026 La Vorágine"
              />
            </div>
          </div>
        </section>

        {/* Social Links */}
        <section className="glass-card shape-2 p-10 space-y-8">
          <div className="flex items-center gap-3 text-gold/50">
            <Share2 size={18} />
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">Enlaces Etéreos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">GitHub</label>
              <input
                type="text"
                value={formData.socialLinks.github}
                onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, github: e.target.value } })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all text-sm text-ash"
                placeholder="https://github.com/..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">Twitter / X</label>
              <input
                type="text"
                value={formData.socialLinks.twitter}
                onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, twitter: e.target.value } })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all text-sm text-ash"
                placeholder="https://twitter.com/..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gold/30">LinkedIn</label>
              <input
                type="text"
                value={formData.socialLinks.linkedin}
                onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, linkedin: e.target.value } })}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-gold/30 transition-all text-sm text-ash"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettings;
