import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useSiteData } from '../hooks/useSiteData';
import { ArrowLeft, Calendar, Tag, User } from 'lucide-react';
import RuneReader from './RuneReader';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { posts, loading } = useSiteData();

  if (loading) return <div className="min-h-screen flex items-center justify-center font-serif italic text-ash">Cargando post...</div>;

  const post = posts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/" />;

  const isRuneReader = post.interactiveComponent === 'RuneReader';

  return (
    <article className="max-w-4xl mx-auto space-y-12">
      <Link to="/" className="inline-flex items-center gap-2 text-ash hover:text-white transition-colors uppercase tracking-widest text-[10px] font-bold">
        <ArrowLeft size={14} /> Volver al archivo
      </Link>

      <header className="space-y-8">
        <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-widest text-gold/50 font-bold">
          <div className="flex items-center gap-2">
            <Calendar size={12} />
            {new Date(post.createdAt?.seconds ? post.createdAt.seconds * 1000 : post.createdAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center gap-2">
            <Tag size={12} />
            {post.tags?.join(', ')}
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold italic font-serif tracking-tight text-white leading-tight">
          {post.title}
        </h1>
        <p className="text-2xl text-ash italic font-serif leading-relaxed border-l-4 border-gold/20 pl-8">
          {post.excerpt}
        </p>
      </header>

      {isRuneReader ? (
        <div className="glass-card p-4 md:p-8 border-gold/20 shadow-[0_0_50px_rgba(197,160,89,0.1)]">
          <RuneReader />
        </div>
      ) : (
        <>
          <div className="aspect-video bg-neutral-800 rounded-[3rem] overflow-hidden glass-card shape-1">
            <img
              src={`https://picsum.photos/seed/${post.slug}/1600/900`}
              alt={post.title}
              className="w-full h-full object-cover opacity-70"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="prose prose-invert prose-stone prose-lg max-w-none prose-headings:italic prose-headings:font-serif prose-headings:font-bold prose-p:leading-relaxed prose-p:text-ash font-serif">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </>
      )}

      <footer className="pt-20 border-t border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-neutral-800 border border-gold/20 rounded-full flex items-center justify-center text-gold">
            <User size={32} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gold/50 font-bold">Escrito por</p>
            <p className="text-xl font-bold italic font-serif text-white">El Observador</p>
          </div>
        </div>
      </footer>
    </article>
  );
};

export default BlogPost;
