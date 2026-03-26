import React, { useState } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { useSiteData, Post } from '../../hooks/useSiteData';
import { useAuth } from '../../components/AuthContext';
import { Plus, Edit2, Trash2, X, Check, Eye, EyeOff } from 'lucide-react';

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
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">Posts</h1>
          <p className="text-stone-500 mt-2">Gestiona tus artículos y reflexiones.</p>
        </div>
        <button
          onClick={() => {
            setEditingPost({ title: '', content: '', excerpt: '', tags: [] });
            setIsModalOpen(true);
          }}
          className="px-6 py-3 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-stone-800 transition-all shadow-lg shadow-stone-200"
        >
          <Plus size={18} /> Nuevo Post
        </button>
      </header>

      <div className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-100">
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-stone-400">Título</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-stone-400">Estado</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-stone-400">Fecha</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-stone-400 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-stone-50/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={`https://picsum.photos/seed/${post.slug}/100/100`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-stone-900">{post.title}</p>
                      <p className="text-xs text-stone-400 font-mono mt-1">/{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <button
                    onClick={() => togglePublish(post)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all ${
                      post.published ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
                    }`}
                  >
                    {post.published ? <Eye size={12} /> : <EyeOff size={12} />}
                    {post.published ? 'Publicado' : 'Borrador'}
                  </button>
                </td>
                <td className="px-8 py-6 text-sm text-stone-500 font-medium">
                  {new Date(post.createdAt?.seconds * 1000).toLocaleDateString()}
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setIsModalOpen(true);
                      }}
                      className="p-2 text-stone-400 hover:text-stone-900 transition-colors rounded-lg hover:bg-white"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-stone-400 hover:text-red-500 transition-colors rounded-lg hover:bg-white"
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-full overflow-y-auto rounded-[3rem] shadow-2xl flex flex-col">
            <header className="p-8 border-b border-stone-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-stone-900">{editingPost?.id ? 'Editar Post' : 'Nuevo Post'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                <X size={24} />
              </button>
            </header>

            <form onSubmit={handleSave} className="p-8 space-y-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Título</label>
                <input
                  type="text"
                  required
                  value={editingPost?.title || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all text-lg font-bold"
                  placeholder="El título de tu post..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Extracto</label>
                <textarea
                  required
                  value={editingPost?.excerpt || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all h-24 resize-none"
                  placeholder="Un breve resumen para la lista..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Contenido (Markdown)</label>
                <textarea
                  required
                  value={editingPost?.content || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all h-96 font-mono text-sm leading-relaxed"
                  placeholder="# Escribe aquí tu contenido..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Tags (separados por coma)</label>
                <input
                  type="text"
                  value={editingPost?.tags?.join(', ') || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, tags: e.target.value.split(',').map(t => t.trim()) })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                  placeholder="diseño, código, vida..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-8 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 text-stone-500 font-bold uppercase tracking-widest text-xs hover:text-stone-900 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-12 py-4 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-stone-800 transition-all shadow-lg shadow-stone-200 flex items-center gap-2"
                >
                  <Check size={18} /> Guardar Post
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
