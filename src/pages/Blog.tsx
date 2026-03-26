import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../hooks/useSiteData';

const Blog: React.FC = () => {
  const { posts } = useSiteData();
  const publishedPosts = posts.filter(p => p.published);

  return (
    <div className="space-y-20">
      <header className="space-y-6 max-w-2xl">
        <h1 className="text-6xl font-bold italic font-serif tracking-tight">Blog</h1>
        <p className="text-xl text-ash leading-relaxed italic font-serif">
          Pensamientos, tutoriales y reflexiones sobre el diseño, el desarrollo y la vida en la red.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-24">
        {publishedPosts.map((post, i) => (
          <article key={post.id} className="group grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Link 
              to={`/blog/${post.slug}`} 
              className={`aspect-[16/10] bg-neutral-800 rounded-[3rem] overflow-hidden order-last md:order-first glass-card ${i % 2 === 0 ? 'shape-1' : 'shape-2'}`}
            >
              <img
                src={`https://picsum.photos/seed/${post.slug}/1200/800`}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
            </Link>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-[10px] uppercase tracking-widest text-gold/50 font-bold">
                  {new Date(post.createdAt?.seconds * 1000).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <div className="h-px w-8 bg-white/10"></div>
                <div className="flex gap-2 text-[10px] uppercase tracking-widest text-gold/50 font-bold">
                  {post.tags?.map(tag => <span key={tag}>#{tag}</span>)}
                </div>
              </div>
              <h2 className="text-5xl font-bold font-serif group-hover:text-gold transition-colors">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-xl text-ash leading-relaxed line-clamp-3 italic font-serif font-light">
                {post.excerpt}
              </p>
              <Link to={`/blog/${post.slug}`} className="mystic-btn">
                Sumergirse
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
