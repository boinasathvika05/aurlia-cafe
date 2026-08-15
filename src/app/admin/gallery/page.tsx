'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { GalleryCategory, GalleryImage } from '@/types';
import { deleteGalleryImage, getGalleryImages, saveGalleryImage } from '@/lib/firebase/firestore';
import { deleteImageFromCloudinary, uploadImageToCloudinary } from '@/lib/cloudinary';
import { Plus, Trash2, X, Eye, EyeOff, Upload, Loader2 } from 'lucide-react';

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('FOOD');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    getGalleryImages().then(setGallery);
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('File size exceeds 5MB limit.');
      return;
    }

    setUploading(true);
    try {
      const result = await uploadImageToCloudinary(file, 'aurelia-gallery');
      setImageUrl(result.url);
    } catch (err: any) {
      alert('Cloudinary upload failed: ' + (err.message || 'Unknown error'));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const newImg: GalleryImage = {
      id: 'gal_' + Date.now(),
      restaurantId: 'aurelia',
      title,
      altText: title,
      category,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=80',
      sortOrder: gallery.length + 1,
      published: true,
    };

    await saveGalleryImage('aurelia', newImg);
    setGallery(prev => [newImg, ...prev]);
    setIsModalOpen(false);
  };

  const togglePublished = async (img: GalleryImage) => {
    const updated = { ...img, published: !img.published };
    await saveGalleryImage('aurelia', updated);
    setGallery(prev => prev.map(g => g.id === img.id ? updated : g));
  };

  const handleDelete = async (img: GalleryImage) => {
    if (!confirm('Delete this photo from gallery?')) return;
    await deleteGalleryImage('aurelia', img.id);
    setGallery(prev => prev.filter(g => g.id !== img.id));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Gallery Management</h1>
          <p className="text-xs text-soft-beige/70">Upload photos via Cloudinary, publish, or manage gallery categories.</p>
        </div>

        <button
          onClick={() => {
            setTitle('');
            setImageUrl('https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=80');
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-gold text-espresso font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:bg-gold-light"
        >
          <Plus className="w-4 h-4" /> Upload Photo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {gallery.map(img => (
          <div key={img.id} className="bg-warm-black border border-gold/20 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between">
            <div className="relative aspect-square w-full">
              <Image src={img.imageUrl} alt={img.title} fill className="object-cover" sizes="300px" />
              <div className="absolute top-2 right-2">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${img.published ? 'bg-emerald-900 text-emerald-300' : 'bg-stone-800 text-stone-400'}`}>
                  {img.published ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-1">
              <h3 className="font-serif text-sm font-bold text-cream truncate">{img.title}</h3>
              <span className="text-[10px] text-gold uppercase tracking-wider">{img.category}</span>
            </div>

            <div className="p-3 bg-espresso/60 border-t border-white/5 flex items-center justify-between">
              <button
                onClick={() => togglePublished(img)}
                className="text-[10px] font-semibold text-soft-beige/80 hover:text-gold uppercase flex items-center gap-1"
              >
                {img.published ? <EyeOff className="w-3 h-3 text-amber-400" /> : <Eye className="w-3 h-3 text-emerald-400" />}
                {img.published ? 'Unpublish' : 'Publish'}
              </button>

              <button
                onClick={() => handleDelete(img)}
                className="p-1 rounded text-red-400 hover:bg-red-950"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-md">
          <div className="bg-warm-black border border-gold/30 rounded-2xl p-6 max-w-md w-full relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-soft-beige/60">
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-serif text-xl font-bold text-cream mb-4">Upload Gallery Image</h2>
            <form onSubmit={handleSave} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Image Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Barista Pour Over"
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Category *</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as GalleryCategory)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                >
                  <option value="FOOD">FOOD</option>
                  <option value="COFFEE">COFFEE</option>
                  <option value="AMBIENCE">AMBIENCE</option>
                  <option value="EVENTS">EVENTS</option>
                  <option value="INTERIOR">INTERIOR</option>
                </select>
              </div>

              {/* Cloudinary File Upload Section */}
              <div className="p-4 bg-espresso/60 border border-gold/20 rounded-lg flex flex-col gap-3">
                <label className="block text-gold uppercase tracking-wider font-semibold">
                  Photo File (Cloudinary Upload / URL)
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
                  required
                  placeholder="Or paste image URL"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="mt-2 py-3 bg-gold text-espresso font-semibold rounded uppercase"
              >
                Save & Publish Photo
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
