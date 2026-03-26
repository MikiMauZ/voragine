import React, { useState } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useSiteData, Project } from '../../hooks/useSiteData';
import { Plus, Edit2, Trash2, X, Check, Image as ImageIcon } from 'lucide-react';

const AdminProjects: React.FC = () => {
  const { projects } = useSiteData();
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      if (editingProject.id) {
        const { id, ...data } = editingProject;
        await updateDoc(doc(db, 'projects', id), data);
      } else {
        await addDoc(collection(db, 'projects'), {
          ...editingProject,
          order: projects.length,
          tags: editingProject.tags || [],
        });
      }
      setIsModalOpen(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">Proyectos</h1>
          <p className="text-stone-500 mt-2">Gestiona tu portafolio de trabajos.</p>
        </div>
        <button
          onClick={() => {
            setEditingProject({ title: '', description: '', imageUrl: '', link: '', tags: [] });
            setIsModalOpen(true);
          }}
          className="px-6 py-3 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-stone-800 transition-all shadow-lg shadow-stone-200"
        >
          <Plus size={18} /> Nuevo Proyecto
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm flex gap-8 group">
            <div className="w-32 h-32 bg-stone-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={project.imageUrl || `https://picsum.photos/seed/${project.id}/200/200`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-grow space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-stone-900">{project.title}</h3>
                  <p className="text-stone-500 text-sm line-clamp-2 mt-1">{project.description}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => {
                      setEditingProject(project);
                      setIsModalOpen(true);
                    }}
                    className="p-2 text-stone-400 hover:text-stone-900 transition-colors rounded-lg hover:bg-stone-50"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 text-stone-400 hover:text-red-500 transition-colors rounded-lg hover:bg-stone-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags?.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-stone-50 text-stone-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl flex flex-col">
            <header className="p-8 border-b border-stone-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-stone-900">{editingProject?.id ? 'Editar Proyecto' : 'Nuevo Proyecto'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                <X size={24} />
              </button>
            </header>

            <form onSubmit={handleSave} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Título</label>
                <input
                  type="text"
                  required
                  value={editingProject?.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Descripción</label>
                <textarea
                  required
                  value={editingProject?.description || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all h-24 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Imagen URL</label>
                  <input
                    type="text"
                    value={editingProject?.imageUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                    className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Link Externo</label>
                  <input
                    type="text"
                    value={editingProject?.link || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, link: e.target.value })}
                    className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Tags (separados por coma)</label>
                <input
                  type="text"
                  value={editingProject?.tags?.join(', ') || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, tags: e.target.value.split(',').map(t => t.trim()) })}
                  className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                  placeholder="React, Tailwind, Firebase..."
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
                  <Check size={18} /> Guardar Proyecto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
