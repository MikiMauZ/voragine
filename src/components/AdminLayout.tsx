import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Briefcase, Settings, LogOut, ExternalLink } from 'lucide-react';
import { useAuth } from './AuthContext';

const AdminLayout: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Posts', path: '/admin/posts', icon: FileText },
    { name: 'Proyectos', path: '/admin/projects', icon: Briefcase },
    { name: 'Ajustes', path: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-void flex font-sans text-ethereal relative">
      <div className="texture-overlay"></div>
      
      {/* Sidebar */}
      <aside className="w-72 bg-neutral-950/80 border-r border-gold/10 flex flex-col sticky top-0 h-screen backdrop-blur-xl z-50">
        <div className="p-10 border-b border-gold/10">
          <Link to="/admin" className="group">
            <h1 className="text-2xl font-bold italic font-serif tracking-tighter text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-900 border border-gold/30 rounded-lg flex items-center justify-center text-gold text-xs group-hover:border-gold transition-colors">
                <Settings size={20} className="sigil-spin" />
              </div>
              El Oráculo
            </h1>
          </Link>
        </div>

        <nav className="flex-grow p-6 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-5 py-4 rounded-lg transition-all duration-500 group relative overflow-hidden ${
                location.pathname === item.path
                  ? 'bg-gold/10 text-gold border border-gold/20 shadow-[0_0_20px_rgba(197,160,89,0.1)]'
                  : 'text-ash hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={18} className={location.pathname === item.path ? 'text-gold' : 'text-ash group-hover:text-gold transition-colors'} />
              <span className="font-serif italic text-lg tracking-wide">{item.name}</span>
              {location.pathname === item.path && (
                <div className="absolute right-0 top-0 h-full w-1 bg-gold shadow-[0_0_10px_var(--gold-alchemy)]"></div>
              )}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-gold/10 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-4 px-5 py-4 rounded-lg text-ash hover:text-white hover:bg-white/5 transition-all group"
          >
            <ExternalLink size={18} className="group-hover:text-gold transition-colors" />
            <span className="font-serif italic text-lg">Ver Sitio</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-lg text-blood hover:bg-blood/10 transition-all group"
          >
            <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
            <span className="font-serif italic text-lg">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-16 overflow-y-auto relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
