import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../hooks/useSiteData';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const { posts, projects } = useSiteData();

  const recentPosts = posts.filter(p => p.published).slice(0, 3);
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="space-y-32">
      {/* Recent Posts */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-white/10 pb-8">
          <h2 className="text-4xl font-bold italic font-serif">I. Los Escritos</h2>
          <Link to="/blog" className="text-ash hover:text-white flex items-center gap-2 uppercase tracking-widest text-xs font-bold transition-colors">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {recentPosts.map((post, i) => (
            <Link 
              key={post.id} 
              to={`/blog/${post.slug}`} 
              className={`glass-card p-8 pt-12 flex flex-col items-start group ${i % 2 === 0 ? 'shape-1' : 'shape-2'}`}
            >
              <div className="aspect-[4/5] w-full bg-neutral-800 rounded-[2rem] overflow-hidden mb-8">
                <img
                  src={`https://picsum.photos/seed/${post.slug}/800/1000`}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <div className="flex gap-2 text-[10px] uppercase tracking-widest text-gold/50 font-bold">
                  {post.tags?.map(tag => <span key={tag}>#{tag}</span>)}
                </div>
                <h3 className="text-3xl font-bold font-serif group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-ash line-clamp-2 leading-relaxed font-light">{post.excerpt}</p>
                <div className="mystic-btn mt-4">Sumergirse</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-white/10 pb-8">
          <h2 className="text-4xl font-bold italic font-serif">II. Las Visiones</h2>
          <Link to="/projects" className="text-ash hover:text-white flex items-center gap-2 uppercase tracking-widest text-xs font-bold transition-colors">
            Explorar más <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Featured Interactive Project */}
          <div className="glass-card shape-1 p-12 flex flex-col group border-[#c9b037]/20">
            <div className="aspect-video bg-[#1a0326] rounded-[2rem] overflow-hidden mb-8 flex items-center justify-center relative border border-[#c9b037]/10">
              <span className="text-8xl group-hover:scale-110 transition-transform duration-700">🦅</span>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0326] to-transparent opacity-40"></div>
            </div>
            <div className="space-y-4">
              <div className="text-[10px] uppercase tracking-widest text-[#c9b037]/50 font-bold">Experimento Interactivo</div>
              <h3 className="text-4xl font-bold italic font-serif text-white group-hover:text-[#c9b037] transition-colors">El Ojo del Cuervo</h3>
              <p className="text-ash text-lg leading-relaxed font-light">Un oráculo digital basado en las runas de la bruja. Encuentra respuestas en el movimiento del caos.</p>
              <div className="mt-8">
                <Link to="/projects/rune-reader" className="mystic-btn" style={{ color: '#c9b037' }}>Lanzar las Runas</Link>
              </div>
            </div>
          </div>

          {featuredProjects.map((project, i) => (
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
              <div className="space-y-4">
                <h3 className="text-4xl font-bold italic font-serif group-hover:text-white transition-colors">{project.title}</h3>
                <p className="text-ash text-lg leading-relaxed font-light">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags?.map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-white/5 text-ash rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-8">
                  <div className="mystic-btn btn-white">Contemplar</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
