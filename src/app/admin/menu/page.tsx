'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Category, MenuItem } from '@/types';
import { deleteMenuItem, getCategories, getMenuItems, saveMenuItem } from '@/lib/firebase/firestore';
import { uploadImageToCloudinary } from '@/lib/cloudinary';
import { formatPrice } from '@/lib/utils';
import { Plus, Edit2, Trash2, Sparkles, X, Upload, Loader2 } from 'lucide-react';

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [uploading, setUploading] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [isVegetarian, setIsVegetarian] = useState(false);
  const [isVegan, setIsVegan] = useState(false);
  const [isSpicy, setIsSpicy] = useState(false);
  const [allergens, setAllergens] = useState('');
  const [calories, setCalories] = useState('');

  useEffect(() => {
    async function load() {
      const [m, c] = await Promise.all([getMenuItems(), getCategories()]);
      setItems(m);
      setCategories(c);
    }
    load();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    setName('');
    setDescription('');
    setPrice('');
    setCategoryId(categories[0]?.id || 'cat_coffee');
    setImageUrl('https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80');
    setIsFeatured(false);
    setIsAvailable(true);
    setIsVegetarian(false);
    setIsVegan(false);
    setIsSpicy(false);
    setAllergens('');
    setCalories('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price.toString());
    setCategoryId(item.categoryId);
    setImageUrl(item.imageUrl);
    setIsFeatured(item.isFeatured);
    setIsAvailable(item.isAvailable);
    setIsVegetarian(!!item.isVegetarian);
    setIsVegan(!!item.isVegan);
    setIsSpicy(!!item.isSpicy);
    setAllergens(item.allergens ? item.allergens.join(', ') : '');
    setCalories(item.calories ? item.calories.toString() : '');
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('File size exceeds 5MB limit.');
      return;
    }

    setUploading(true);
    try {
      const result = await uploadImageToCloudinary(file, 'aurelia-menu');
      setImageUrl(result.url);
    } catch (err: any) {
      alert('Cloudinary upload failed: ' + (err.message || 'Unknown error'));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find(c => c.id === categoryId);

    const itemData: MenuItem = {
      id: editingItem ? editingItem.id : 'item_' + Date.now(),
      restaurantId: 'aurelia',
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description,
      price: parseFloat(price) || 0,
      categoryId,
      categoryName: cat?.name || 'COFFEE',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
      isFeatured,
      isAvailable,
      isVegetarian,
      isVegan,
      isSpicy,
      allergens: allergens ? allergens.split(',').map(s => s.trim()) : [],
      calories: calories ? parseInt(calories, 10) : undefined,
      sortOrder: editingItem ? editingItem.sortOrder : items.length + 1,
      createdAt: editingItem ? editingItem.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveMenuItem('aurelia', itemData);
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === itemData.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = itemData;
        return next;
      }
      return [itemData, ...prev];
    });

    setIsModalOpen(false);
  };

  const handleDelete = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    await deleteMenuItem('aurelia', itemId);
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const toggleAvailable = async (item: MenuItem) => {
    const updated = { ...item, isAvailable: !item.isAvailable };
    await saveMenuItem('aurelia', updated);
    setItems(prev => prev.map(i => i.id === item.id ? updated : i));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Menu Items Management</h1>
          <p className="text-xs text-soft-beige/70">Add, edit, or upload images for menu dishes & drinks via Cloudinary.</p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-gold text-espresso font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:bg-gold-light transition-all shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Menu Item
        </button>
      </div>

      {/* Grid of Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div
            key={item.id}
            className="bg-warm-black border border-gold/20 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] w-full bg-espresso">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="400px" />
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  {item.isFeatured && (
                    <span className="bg-gold text-espresso text-[9px] font-bold px-2 py-0.5 rounded uppercase flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                  )}
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                      item.isAvailable ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'
                    }`}
                  >
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-lg font-bold text-cream">{item.name}</h3>
                  <span className="font-serif text-base font-bold text-gold">{formatPrice(item.price)}</span>
                </div>
                <p className="text-xs text-soft-beige/70 line-clamp-2">{item.description}</p>
                <div className="flex items-center gap-2 pt-1 text-[10px] text-soft-beige/50">
                  <span className="text-gold uppercase tracking-wider font-semibold">{item.categoryName}</span>
                  {item.isVegetarian && <span className="text-emerald-400">• Veg</span>}
                  {item.isVegan && <span className="text-green-400">• Vegan</span>}
                  {item.isSpicy && <span className="text-amber-400">• Spicy</span>}
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-espresso/60 border-t border-white/5 flex items-center justify-between">
              <button
                onClick={() => toggleAvailable(item)}
                className="text-[11px] font-semibold text-soft-beige/80 hover:text-gold uppercase tracking-wider"
              >
                Toggle {item.isAvailable ? 'Off' : 'On'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-1.5 rounded bg-warm-black text-gold hover:bg-gold hover:text-espresso transition-colors border border-gold/30"
                  title="Edit Item"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded bg-warm-black text-red-400 hover:bg-red-900 hover:text-white transition-colors border border-red-900/40"
                  title="Delete Item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-md overflow-y-auto">
          <div className="bg-warm-black border border-gold/30 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-soft-beige/60 hover:text-cream"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-serif text-2xl font-bold text-cream mb-6 border-b border-gold/20 pb-3">
              {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h2>

            <form onSubmit={handleSave} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                  />
                </div>

                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Category *</label>
                  <select
                    value={categoryId}
                    onChange={e => setCategoryId(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              {/* Cloudinary Image Upload Section */}
              <div className="p-4 bg-espresso/60 border border-gold/20 rounded-lg flex flex-col gap-3">
                <label className="block text-gold uppercase tracking-wider font-semibold">
                  Dish Image (Cloudinary Upload / URL)
                </label>

                <div className="flex items-center gap-3">
                  <label className="px-4 py-2 bg-gold/10 border border-gold/40 text-gold hover:bg-gold hover:text-espresso transition-all rounded text-xs font-semibold uppercase tracking-wider cursor-pointer flex items-center gap-1.5 shrink-0">
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    {uploading ? 'Uploading...' : 'Upload Image File'}
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                  <span className="text-[10px] text-soft-beige/50">Max 5MB</span>
                </div>

                <input
                  type="url"
                  placeholder="Or paste image URL"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <div className="flex flex-wrap gap-4 py-2 border-t border-b border-white/10">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} />
                  <span>Featured on Homepage</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isAvailable} onChange={e => setIsAvailable(e.target.checked)} />
                  <span>Currently Available</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isVegetarian} onChange={e => setIsVegetarian(e.target.checked)} />
                  <span className="text-emerald-400">Vegetarian</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isVegan} onChange={e => setIsVegan(e.target.checked)} />
                  <span className="text-green-400">Vegan</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isSpicy} onChange={e => setIsSpicy(e.target.checked)} />
                  <span className="text-amber-400">Spicy</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Allergens</label>
                  <input
                    type="text"
                    placeholder="Dairy, Gluten"
                    value={allergens}
                    onChange={e => setAllergens(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                  />
                </div>

                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Calories</label>
                  <input
                    type="number"
                    placeholder="250"
                    value={calories}
                    onChange={e => setCalories(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="mt-4 w-full py-3 bg-gold text-espresso font-semibold rounded uppercase tracking-wider"
              >
                Save Menu Item
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
