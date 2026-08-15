'use client';

import React, { useState, useEffect } from 'react';
import { Review } from '@/types';
import { deleteReview, getReviews, saveReview } from '@/lib/firebase/firestore';
import { Plus, Star, Trash2, X, Sparkles } from 'lucide-react';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState('5');
  const [reviewText, setReviewText] = useState('');
  const [featured, setFeatured] = useState(true);

  useEffect(() => {
    getReviews().then(setReviews);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const newRev: Review = {
      id: 'rev_' + Date.now(),
      restaurantId: 'aurelia',
      customerName,
      rating: parseInt(rating, 10),
      review: reviewText,
      published: true,
      featured,
      date: new Date().toISOString().split('T')[0],
    };

    await saveReview('aurelia', newRev);
    setReviews(prev => [newRev, ...prev]);
    setIsModalOpen(false);
  };

  const toggleFeatured = async (rev: Review) => {
    const updated = { ...rev, featured: !rev.featured };
    await saveReview('aurelia', updated);
    setReviews(prev => prev.map(r => r.id === rev.id ? updated : r));
  };

  const handleDelete = async (revId: string) => {
    if (!confirm('Delete review?')) return;
    await deleteReview('aurelia', revId);
    setReviews(prev => prev.filter(r => r.id !== revId));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Review & Testimonials Management</h1>
          <p className="text-xs text-soft-beige/70">Manage verified guest reviews featured on the homepage.</p>
        </div>

        <button
          onClick={() => {
            setCustomerName('');
            setReviewText('');
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-gold text-espresso font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:bg-gold-light"
        >
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map(rev => (
          <div key={rev.id} className="bg-warm-black border border-gold/20 rounded-xl p-6 shadow-lg flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                {rev.featured && (
                  <span className="text-[9px] font-bold text-gold uppercase tracking-wider flex items-center gap-1 bg-gold/10 px-2 py-0.5 rounded border border-gold/30">
                    <Sparkles className="w-3 h-3" /> Featured
                  </span>
                )}
              </div>

              <p className="text-xs text-soft-beige/90 italic">"{rev.review}"</p>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-4">
              <div>
                <h4 className="font-serif text-sm font-bold text-cream">{rev.customerName}</h4>
                <span className="text-[10px] text-soft-beige/40">{rev.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFeatured(rev)}
                  className="text-[10px] text-gold font-semibold uppercase hover:underline"
                >
                  {rev.featured ? 'Unfeature' : 'Feature'}
                </button>
                <button onClick={() => handleDelete(rev.id)} className="text-red-400 p-1 hover:bg-red-950 rounded">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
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
            <h2 className="font-serif text-xl font-bold text-cream mb-4">Add Guest Review</h2>
            <form onSubmit={handleSave} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Star Rating (1-5)</label>
                <select
                  value={rating}
                  onChange={e => setRating(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                </select>
              </div>

              <div>
                <label className="block text-gold uppercase tracking-wider mb-1 font-semibold">Review Text *</label>
                <textarea
                  rows={4}
                  required
                  value={reviewText}
                  onChange={e => setReviewText(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)} />
                <span>Feature on Homepage</span>
              </label>

              <button type="submit" className="mt-2 py-3 bg-gold text-espresso font-semibold rounded uppercase">
                Save Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
