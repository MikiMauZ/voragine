import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../hooks/useSiteData';

const Projects: React.FC = () => {
  const { projects } = useSiteData();

  return (
    <div className="space-y-32">
      <header className="space-y-6 max-w-2xl">
        <h1 className="text-6xl font-bold italic font-serif tracking-tight">Proyectos</h1>
        <p className="text-xl text-ash leading-relaxed italic font-serif">
          Una selección de trabajos, experimentos y colaboraciones en el ámbito digital.
        </p>
      </header>

      {/* Interactive Experiments Section */}
      <section className="space-y-12">
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-4xl font-bold italic font-serif">III. Experimentos Interactivos</h2>
        </div>
        <div className="grid grid-cols-1 gap-12">
          <div className="glass-card shape-1 p-12 flex flex-col md:flex-row gap-12 items-center group">
            <div className="w-full md:w-1/2 aspect-square md:aspect-video bg-[#1a0326] rounded-[3rem] overflow-hidden relative border border-[#c9b037]/20">
              <div className="absolute inset-0 flex items-center justify-center text-[#c9b037] opacity-20">
                <svg width="60%" height="60%" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 10 L90 90 L10 90 Z" />
                </svg>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl">🦅</span>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <div className="text-xs text-[#c9b037]/50 tracking-[0.2em] uppercase font-bold font-serif">Oráculo Digital</div>
              <h3 className="text-5xl font-bold italic font-serif text-white group-hover:text-[#c9b037] transition-colors">El Ojo del Cuervo</h3>
              <p className="text-xl text-ash leading-relaxed font-light font-serif italic">
                Un sistema de lectura de runas de la bruja. Lanzamientos físicos simulados para encontrar respuestas en el caos.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Interactividad', 'Física', 'Esoterismo'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-[#c9b037]/5 text-[#c9b037] rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#c9b037]/20">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-8">
                <Link to="/projects/rune-reader" className="mystic-btn" style={{ color: '#c9b037' }}>
                  Lanzar las Runas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Projects */}
      <section className="space-y-12">
        <div className="border-b border-white/10 pb-8">
          <h2 className="text-4xl font-bold italic font-serif">IV. Archivo</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <div 
              key={project.id} 
              className={`glass-card p-12 flex flex-col group ${i % 2 === 0 ? 'shape-2' : 'shape-3'}`}
            >
              <div className="aspect-video bg-neutral-800 rounded-[2rem] overflow-hidden mb-8">
                <img
                  src={project.imageUrl || `https://picsum.photos/seed/${project.id}/1200/800`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 flex-grow">
                <h3 className="text-4xl font-bold italic font-serif group-hover:text-white transition-colors">{project.title}</h3>
                <p className="text-ash text-lg leading-relaxed font-light">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags?.map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-white/5 text-ash rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {project.link && (
                <div className="pt-8">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mystic-btn btn-white"
                  >
                    Contemplar
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
