'use client';

import React, { useState, useEffect } from 'react';
import { Category, MenuItem } from '@/types';
import { deleteCategory, getCategories, getMenuItems, saveCategory } from '@/lib/firebase/firestore';
import { Plus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState('1');

  useEffect(() => {
    Promise.all([getCategories(), getMenuItems()]).then(([cats, items]) => {
      setCategories(cats);
      setMenuItems(items);
    });
  }, []);

  const openAdd = () => {
    setErrorMsg('');
    setEditingCategory(null);
    setName('');
    setDescription('');
    setSortOrder((categories.length + 1).toString());
    setIsModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setErrorMsg('');
    setEditingCategory(cat);
    setName(cat.name);
    setDescription(cat.description || '');
    setSortOrder(cat.sortOrder.toString());
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const newCat: Category = {
      id: editingCategory ? editingCategory.id : 'cat_' + Date.now(),
      restaurantId: 'aurelia',
      name: name.toUpperCase(),
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description,
      sortOrder: parseInt(sortOrder, 10) || 1,
      isActive: true,
    };

    await saveCategory('aurelia', newCat);
    setCategories(prev => {
      const idx = prev.findIndex(c => c.id === newCat.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = newCat;
        return next;
      }
      return [...prev, newCat];
    });

    setIsModalOpen(false);
  };

  const handleDelete = async (catId: string) => {
    setErrorMsg('');
    const assignedItems = menuItems.filter(item => item.categoryId === catId);
    if (assignedItems.length > 0) {
      alert(`Cannot delete category! There are ${assignedItems.length} menu items assigned to this category. Reassign or delete those menu items first.`);
      return;
    }

    if (!confirm('Are you sure you want to delete this category?')) return;
    await deleteCategory('aurelia', catId);
    setCategories(prev => prev.filter(c => c.id !== catId));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Category Management</h1>
          <p className="text-xs text-soft-beige/70">Manage menu categories & sort orders.</p>
        </div>

        <button
          onClick={openAdd}
          className="px-4 py-2 bg-gold text-espresso font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:bg-gold-light"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="bg-warm-black rounded-xl border border-gold/20 p-6 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-gold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Category Name</th>
                <th className="py-3 px-4">Assigned Items</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {categories.map(cat => {
                const count = menuItems.filter(i => i.categoryId === cat.id).length;
                return (
                  <tr key={cat.id} className="hover:bg-espresso/50">
                    <td className="py-4 px-4 font-bold text-gold">{cat.sortOrder}</td>
                    <td className="py-4 px-4 font-semibold text-cream">{cat.name}</td>
                    <td className="py-4 px-4 text-soft-beige/80">
                      <span className="px-2 py-0.5 rounded bg-espresso border border-gold/20 text-[10px]">
                        {count} {count === 1 ? 'item' : 'items'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-soft-beige/80">{cat.description || '—'}</td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(cat)}
                          className="p-1.5 rounded bg-warm-black text-gold hover:bg-gold hover:text-espresso border border-gold/30"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="p-1.5 rounded bg-warm-black text-red-400 hover:bg-red-900 border border-red-900/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-md">
          <div className="bg-warm-black border border-gold/30 rounded-2xl p-6 max-w-md w-full relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-soft-beige/60">
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-serif text-xl font-bold text-cream mb-4">
              {editingCategory ? 'Edit Category' : 'Add Category'}
            </h2>
            <form onSubmit={handleSave} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Category Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>
              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Sort Order</label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>
              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>
              <button type="submit" className="mt-2 py-3 bg-gold text-espresso font-semibold rounded uppercase">
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
