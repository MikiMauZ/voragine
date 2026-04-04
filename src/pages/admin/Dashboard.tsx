import React from 'react';
import { useSiteData } from '../../hooks/useSiteData';
import { FileText, Users, Eye, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { posts } = useSiteData();

  const stats = [
    { name: 'Entradas Totales', value: posts.length, icon: FileText, color: 'text-gold bg-gold/10' },
    { name: 'Publicadas', value: posts.filter(p => p.published).length, icon: Eye, color: 'text-green-400 bg-green-400/10' },
    { name: 'Interactivas', value: posts.filter(p => p.interactiveComponent).length, icon: Sparkles, color: 'text-purple-400 bg-purple-400/10' },
    { name: 'Observadores', value: 1, icon: Users, color: 'text-blue-400 bg-blue-400/10' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-white font-serif italic">El Oráculo</h1>
        <p className="text-ash mt-2 font-serif">Bienvenido de nuevo al centro de mando de tu archivo personal.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.name} className="glass-card p-8 border-white/5 group hover:border-gold/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className={`p-3 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <TrendingUp size={16} className="text-ash/30" />
            </div>
            <p className="text-ash text-[10px] font-bold uppercase tracking-widest">{stat.name}</p>
            <p className="text-4xl font-bold text-white mt-2 tracking-tight font-serif italic">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Posts */}
        <div className="glass-card p-8 border-white/5">
          <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold text-white font-serif italic">Últimas Entradas</h2>
            <Link to="/admin/posts" className="text-gold hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Ver Archivo Completo</Link>
          </div>
          <div className="space-y-6">
            {posts.slice(0, 5).map((post) => (
              <div key={post.id} className="flex items-center justify-between group p-4 rounded-2xl hover:bg-white/5 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-void rounded-xl overflow-hidden border border-white/10 flex items-center justify-center">
                    {post.interactiveComponent ? (
                      <Sparkles size={20} className="text-gold" />
                    ) : (
                      <img src={`https://picsum.photos/seed/${post.slug}/100/100`} alt="" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-ethereal font-serif text-lg group-hover:text-gold transition-colors">{post.title}</p>
                    <p className="text-[10px] text-ash uppercase tracking-widest font-bold mt-1">
                      {new Date(post.createdAt?.seconds ? post.createdAt.seconds * 1000 : post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border ${post.published ? 'bg-gold/10 text-gold border-gold/20' : 'bg-white/5 text-ash border-white/10'}`}>
                  {post.published ? 'Publicado' : 'Borrador'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips / Status */}
        <div className="glass-card p-8 border-white/5 flex flex-col justify-center items-center text-center space-y-6">
          <div className="w-24 h-24 bg-gold/5 rounded-full flex items-center justify-center border border-gold/20 relative">
            <div className="absolute inset-0 bg-gold/10 rounded-full animate-ping opacity-20"></div>
            <Sparkles size={40} className="text-gold" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white font-serif italic">Estado de la Vorágine</h3>
            <p className="text-ash font-serif italic max-w-xs mx-auto">
              "El caos no es un pozo, es una escalera. Cada entrada es un peldaño hacia el autodescubrimiento."
            </p>
          </div>
          <Link to="/admin/posts" className="mystic-btn">
            Crear Nueva Reflexión
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
