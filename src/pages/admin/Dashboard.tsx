import React from 'react';
import { useSiteData } from '../../hooks/useSiteData';
import { FileText, Briefcase, Users, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { posts, projects } = useSiteData();

  const stats = [
    { name: 'Posts Totales', value: posts.length, icon: FileText, color: 'bg-blue-50 text-blue-600' },
    { name: 'Posts Publicados', value: posts.filter(p => p.published).length, icon: Eye, color: 'bg-green-50 text-green-600' },
    { name: 'Proyectos', value: projects.length, icon: Briefcase, color: 'bg-purple-50 text-purple-600' },
    { name: 'Usuarios', value: 1, icon: Users, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-stone-900">Dashboard</h1>
        <p className="text-stone-500 mt-2">Bienvenido de nuevo al panel de control de tu sitio personal.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className={`p-3 rounded-2xl ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <p className="text-stone-500 text-sm font-medium uppercase tracking-widest">{stat.name}</p>
            <p className="text-4xl font-bold text-stone-900 mt-2 tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Posts */}
        <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-stone-900">Posts Recientes</h2>
            <Link to="/admin/posts" className="text-stone-500 hover:text-stone-900 text-sm font-bold uppercase tracking-widest">Ver todos</Link>
          </div>
          <div className="space-y-6">
            {posts.slice(0, 5).map((post) => (
              <div key={post.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-50 rounded-xl overflow-hidden">
                    <img src={`https://picsum.photos/seed/${post.slug}/100/100`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 group-hover:underline">{post.title}</p>
                    <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mt-1">
                      {new Date(post.createdAt?.seconds * 1000).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${post.published ? 'bg-green-50 text-green-600' : 'bg-stone-100 text-stone-400'}`}>
                  {post.published ? 'Publicado' : 'Borrador'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
        <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-stone-900">Proyectos Recientes</h2>
            <Link to="/admin/projects" className="text-stone-500 hover:text-stone-900 text-sm font-bold uppercase tracking-widest">Ver todos</Link>
          </div>
          <div className="space-y-6">
            {projects.slice(0, 5).map((project) => (
              <div key={project.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-50 rounded-xl overflow-hidden">
                    <img src={project.imageUrl || `https://picsum.photos/seed/${project.id}/100/100`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 group-hover:underline">{project.title}</p>
                    <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mt-1">
                      {project.tags?.join(', ')}
                    </p>
                  </div>
                </div>
                <div className="text-stone-400">
                  <Briefcase size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
