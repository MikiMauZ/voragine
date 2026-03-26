import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';
import { useSiteData } from '../hooks/useSiteData';
import { LogIn, LogOut, Settings } from 'lucide-react';
import SacredGeometry from './SacredGeometry';
import EtherPanel from './EtherPanel';
import RitualOverlay from './RitualOverlay';

const PublicLayout: React.FC = () => {
  const { user, isAdmin, logout, login } = useAuth();
  const { settings } = useSiteData();
  const location = useLocation();
  const [isBloodMoon, setIsBloodMoon] = useState(false);
  const [isRitualActive, setIsRitualActive] = useState(false);
  const [isEyeAwake, setIsEyeAwake] = useState(false);

  useEffect(() => {
    if (isBloodMoon) {
      document.body.classList.add('blood-moon');
    } else {
      document.body.classList.remove('blood-moon');
    }
  }, [isBloodMoon]);

  return (
    <div className="min-h-screen flex flex-col relative antialiased selection:bg-gold/30 selection:text-white">
      <div className="texture-overlay"></div>
      <SacredGeometry />
      <EtherPanel />
      <RitualOverlay isActive={isRitualActive} onComplete={() => setIsRitualActive(false)} />

      {/* EASTER EGG 1: El Ojo Gigante */}
      <svg 
        id="hidden-eye" 
        viewBox="0 0 100 100" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.5"
        className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] pointer-events-none transition-opacity duration-[3000ms] z-0 mix-blend-screen text-gold/10 ${isEyeAwake ? 'opacity-100' : 'opacity-0'}`}
      >
        <path d="M10,50 Q50,10 90,50 Q50,90 10,50" />
        <circle cx="50" cy="50" r="18" />
        <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.5"/>
      </svg>

      {/* Header / Manifiesto */}
      <header className="p-6 md:p-16 mt-8 relative z-10 flex flex-col items-center text-center">
        <div className="max-w-4xl mx-auto relative w-full flex flex-col items-center">
          
          {/* EL LOGO ALQUÍMICO */}
          <div 
            className="text-gold/60 mb-6 flex justify-center cursor-pointer transition-all duration-700 hover:scale-110 hover:text-gold [filter:drop-shadow(0_0_10px_rgba(197,160,89,0.2))] hover:[filter:drop-shadow(0_0_20px_rgba(197,160,89,0.6))]" 
            id="sigil-btn" 
            title="El origen"
            onClick={() => setIsBloodMoon(!isBloodMoon)}
          >
            <svg width="48" height="48" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <g className="sigil-spin">
                <path d="M50 10 A 40 40 0 1 1 49.9 10" strokeWidth="1.5" strokeDasharray="8 4 2 6 12 4" />
                <circle cx="50" cy="50" r="46" strokeWidth="0.5" strokeDasharray="1 6" opacity="0.5" />
              </g>
              <path d="M25 35 L50 80 L75 35" strokeWidth="3" />
              <line x1="15" y1="45" x2="85" y2="45" strokeWidth="1" opacity="0.7" />
              <circle cx="50" cy="22" r="3" fill="currentColor" />
            </svg>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-light tracking-[0.1em] font-serif mb-6 hypnotic-title uppercase">
            {settings?.siteName || 'LA VORÁGINE'}
          </h1>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs text-ash uppercase tracking-[0.3em] mb-12 font-serif">
            <span>✦ EGO DEATH ✦</span>
            <span>✦ CREACIÓN BRUTA ✦</span>
            <span>✦ EL VACÍO ✦</span>
          </div>
          
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-gold/40 to-transparent mx-auto mb-12"></div>
          
          <div className="max-w-2xl mx-auto relative">
            <p className="text-2xl md:text-3xl text-ethereal font-light leading-relaxed font-serif italic mb-8 drop-shadow-md">
              "Atravesar el ruido para encontrar algo de silencio. &gt; No soy un maestro, no he alcanzado la iluminación y no tengo nada que venderte."
            </p>
            <p className="text-ash text-lg md:text-xl font-serif font-light mt-6 leading-relaxed">
              {settings?.bio || 'Este es mi archivo personal. Un vertedero de pensamientos, purgas mentales y registros de mi propio autodescubrimiento. Observando la vorágine desde dentro para intentar desentrañar el ego y demás mierdas. Pasa y mira, si quieres.'}
            </p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 py-6 flex justify-center gap-8 font-serif uppercase tracking-[0.2em] text-xs text-ash">
        <Link to="/" className={`hover:text-gold transition-colors ${location.pathname === '/' ? 'text-gold' : ''}`}>Inicio</Link>
        <Link to="/blog" className={`hover:text-gold transition-colors ${location.pathname.startsWith('/blog') ? 'text-gold' : ''}`}>Blog</Link>
        <Link to="/projects" className={`hover:text-gold transition-colors ${location.pathname === '/projects' ? 'text-gold' : ''}`}>Proyectos</Link>
        {isAdmin && <Link to="/admin" className="hover:text-gold transition-colors"><Settings size={14} /></Link>}
        {user ? (
          <button onClick={logout} className="hover:text-gold transition-colors"><LogOut size={14} /></button>
        ) : (
          <button onClick={login} className="hover:text-gold transition-colors"><LogIn size={14} /></button>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>

        {/* Botón de Ego Death */}
        <div className="mt-32 md:mt-48 text-center relative">
          <button 
            onClick={() => setIsRitualActive(true)}
            className="font-serif text-lg text-ash hover:text-white transition-all duration-700 tracking-[0.3em] uppercase pb-2 border-b border-transparent hover:border-white/50"
          >
            Disolver el Ego
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 mt-auto text-center relative z-20 flex flex-col items-center gap-4 text-gray-600 font-serif text-sm uppercase tracking-[0.2em]">
        <p 
          className={`transition-colors duration-1000 cursor-pointer select-none ${isEyeAwake ? 'text-gold [text-shadow:0_0_10px_rgba(197,160,89,0.5)]' : 'text-ash'}`}
          onMouseEnter={() => setIsEyeAwake(true)}
          onMouseLeave={() => setIsEyeAwake(false)}
          title="Mantén pulsado"
        >
          {isEyeAwake ? 'Y tú estás siendo observado.' : 'El creador es el observador.'}
        </p>
        <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
        <p className="text-[10px] text-gray-700 mt-4">
          {settings?.footerText || '© 2026 LA VORÁGINE. HECHO CON ALMA Y CÓDIGO.'}
        </p>
      </footer>
    </div>
  );
};

export default PublicLayout;
