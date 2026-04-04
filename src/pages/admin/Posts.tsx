import React, { useState } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { useSiteData, Post } from '../../hooks/useSiteData';
import { useAuth } from '../../components/AuthContext';
import { Plus, Edit2, Trash2, X, Check, Eye, EyeOff, Sparkles } from 'lucide-react';
import MDEditor from '@uiw/react-md-editor';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';

const AdminPosts: React.FC = () => {
  const { posts } = useSiteData();
  const { user } = useAuth();
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !user) return;

    const postData = {
      ...editingPost,
      updatedAt: serverTimestamp(),
      authorId: user.uid,
      slug: editingPost.title?.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') || '',
    };

    try {
      if (editingPost.id) {
        const { id, ...data } = postData;
        await updateDoc(doc(db, 'posts', id), data);
      } else {
        await addDoc(collection(db, 'posts'), {
          ...postData,
          createdAt: serverTimestamp(),
          published: false,
          tags: editingPost.tags || [],
          interactiveComponent: editingPost.interactiveComponent || '',
        });
      }
      setIsModalOpen(false);
      setEditingPost(null);
    } catch (error) {
      console.error('Error saving post:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este post?')) {
      try {
        await deleteDoc(doc(db, 'posts', id));
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const togglePublish = async (post: Post) => {
    try {
      await updateDoc(doc(db, 'posts', post.id), {
        published: !post.published,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error toggling publish status:', error);
    }
  };

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white font-serif italic">El Archivo</h1>
          <p className="text-ash mt-2 font-serif">Registra tus pensamientos y visiones en la vorágine.</p>
        </div>
        <button
          onClick={() => {
            setEditingPost({ title: '', content: '', excerpt: '', tags: [], interactiveComponent: '' });
            setIsModalOpen(true);
          }}
          className="mystic-btn"
        >
          <Plus size={18} /> Nueva Entrada
        </button>
      </header>

      <div className="glass-card overflow-hidden border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gold/50">Entrada</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gold/50">Estado</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gold/50">Fecha</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gold/50 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-void rounded-xl overflow-hidden flex-shrink-0 border border-white/10 flex items-center justify-center">
                      {post.interactiveComponent ? (
                        <Sparkles size={20} className="text-gold" />
                      ) : (
                        <img src={`https://picsum.photos/seed/${post.slug}/100/100`} alt="" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-ethereal font-serif text-lg">{post.title}</p>
                      <p className="text-[10px] text-ash font-mono mt-1 tracking-tighter">/{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <button
                    onClick={() => togglePublish(post)}
                    className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all border ${
                      post.published ? 'bg-gold/10 text-gold border-gold/20' : 'bg-white/5 text-ash border-white/10'
                    }`}
                  >
                    {post.published ? <Eye size={12} /> : <EyeOff size={12} />}
                    {post.published ? 'Publicado' : 'Borrador'}
                  </button>
                </td>
                <td className="px-8 py-6 text-xs text-ash font-serif italic">
                  {new Date(post.createdAt?.seconds ? post.createdAt.seconds * 1000 : post.createdAt).toLocaleDateString()}
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setIsModalOpen(true);
                      }}
                      className="p-2 text-ash hover:text-gold transition-colors rounded-lg hover:bg-white/5"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-ash hover:text-blood transition-colors rounded-lg hover:bg-white/5"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-void/80 backdrop-blur-xl">
          <div className="glass-card w-full max-w-4xl max-h-full overflow-y-auto flex flex-col border-gold/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <header className="p-8 border-b border-white/10 flex items-center justify-between sticky top-0 bg-void/90 backdrop-blur-md z-10">
              <h2 className="text-2xl font-bold text-white font-serif italic">{editingPost?.id ? 'Editar Entrada' : 'Nueva Entrada'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-ash hover:text-white transition-colors">
                <X size={24} />
              </button>
            </header>

            <form onSubmit={handleSave} className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gold/50">Título</label>
                  <input
                    type="text"
                    required
                    value={editingPost?.title || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-gold/50 transition-all text-lg font-bold text-white font-serif"
                    placeholder="El título de tu post..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gold/50">Componente Interactivo (Opcional)</label>
                  <select
                    value={editingPost?.interactiveComponent || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, interactiveComponent: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-gold/50 transition-all text-white font-serif"
                  >
                    <option value="" className="bg-void">Ninguno</option>
                    <option value="RuneReader" className="bg-void">El Ojo del Cuervo (Runas)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gold/50">Extracto / Resumen</label>
                <textarea
                  required
                  value={editingPost?.excerpt || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-gold/50 transition-all h-24 resize-none text-ash font-serif italic"
                  placeholder="Un breve resumen para la lista..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gold/50">Contenido (Markdown)</label>
                <div data-color-mode="dark">
                  <MDEditor
                    value={editingPost?.content || ''}
                    onChange={(val) => setEditingPost({ ...editingPost, content: val || '' })}
                    preview="live"
                    height={500}
                    className="rounded-2xl overflow-hidden border border-white/10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gold/50">Tags (separados por coma)</label>
                <input
                  type="text"
                  value={editingPost?.tags?.join(', ') || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, tags: e.target.value.split(',').map(t => t.trim()) })}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-gold/50 transition-all text-ash font-mono"
                  placeholder="reflexion, caos, runas..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-8 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 text-ash font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="mystic-btn"
                >
                  <Check size={18} /> Guardar Entrada
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPosts;
