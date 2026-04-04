import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../hooks/useSiteData';
import { Search, Tag as TagIcon, X } from 'lucide-react';

const Home: React.FC = () => {
  const { posts } = useSiteData();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const publishedPosts = useMemo(() => 
    posts.filter(p => p.published).sort((a, b) => {
      const dateA = a.createdAt?.seconds ? a.createdAt.seconds : new Date(a.createdAt).getTime() / 1000;
      const dateB = b.createdAt?.seconds ? b.createdAt.seconds : new Date(b.createdAt).getTime() / 1000;
      return dateB - dateA;
    }), 
  [posts]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    publishedPosts.forEach(post => {
      post.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    return publishedPosts.filter(post => {
      const matchesTag = !selectedTag || post.tags?.includes(selectedTag);
      const matchesSearch = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTag && matchesSearch;
    });
  }, [publishedPosts, selectedTag, searchQuery]);

  return (
    <div className="space-y-16">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-b border-white/10 pb-8 sticky top-20 z-30 bg-void/80 backdrop-blur-md -mx-4 px-4 py-4 rounded-b-2xl">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ash group-focus-within:text-gold transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Buscar en la vorágine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-ethereal focus:outline-none focus:border-gold/50 transition-all font-serif italic"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ash hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 justify-center md:justify-end">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${!selectedTag ? 'bg-gold text-void border-gold' : 'bg-white/5 text-ash border-white/10 hover:border-white/30'}`}
          >
            Todos
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${selectedTag === tag ? 'bg-gold text-void border-gold' : 'bg-white/5 text-ash border-white/10 hover:border-white/30'}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, i) => {
            const isInteractive = post.interactiveComponent === 'RuneReader' || post.tags?.includes('interactivo');
            
            return (
              <Link 
                key={post.id} 
                to={post.interactiveComponent === 'RuneReader' ? '/projects/rune-reader' : `/blog/${post.slug}`} 
                className={`glass-card p-6 flex flex-col group transition-all duration-500 hover:-translate-y-2 ${isInteractive ? 'border-gold/30 shadow-[0_0_30px_rgba(197,160,89,0.1)]' : ''}`}
              >
                <div className="aspect-[16/10] w-full bg-neutral-900 rounded-2xl overflow-hidden mb-6 relative">
                  {isInteractive ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#1a0326]">
                      <span className="text-6xl group-hover:scale-125 transition-transform duration-700">
                        {post.interactiveComponent === 'RuneReader' ? '🦅' : '🔮'}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0326] to-transparent opacity-40"></div>
                    </div>
                  ) : (
                    <img
                      src={`https://picsum.photos/seed/${post.slug}/800/500`}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {isInteractive && (
                    <div className="absolute top-4 right-4 bg-gold text-void text-[8px] font-bold uppercase tracking-tighter px-2 py-1 rounded">
                      Interactivo
                    </div>
                  )}
                </div>

                <div className="space-y-3 flex-grow">
                  <div className="flex flex-wrap gap-2 text-[9px] uppercase tracking-widest text-gold/50 font-bold">
                    {post.tags?.map(tag => <span key={tag}>#{tag}</span>)}
                  </div>
                  <h3 className="text-2xl font-bold font-serif group-hover:text-gold transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-ash text-sm line-clamp-3 leading-relaxed font-light">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-ash/50 uppercase tracking-widest font-bold">
                    {new Date(post.createdAt?.seconds ? post.createdAt.seconds * 1000 : post.createdAt).toLocaleDateString('es-ES', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <div className={`text-[10px] uppercase tracking-widest font-bold group-hover:translate-x-1 transition-transform ${isInteractive ? 'text-gold' : 'text-ash'}`}>
                    {isInteractive ? 'Lanzar' : 'Leer'} →
                  </div>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="col-span-full py-32 text-center space-y-4">
            <div className="text-6xl opacity-20">🌑</div>
            <p className="text-ash font-serif italic text-xl">No se encontró nada en este rincón de la vorágine.</p>
            <button 
              onClick={() => { setSelectedTag(null); setSearchQuery(''); }}
              className="text-gold hover:underline uppercase tracking-widest text-xs font-bold"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
