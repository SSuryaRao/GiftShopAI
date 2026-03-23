'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import { AmazonUrlImporter } from './amazon-url-importer';
import { Toast, useToast } from '@/components/ui/toast';
import { api } from '@/lib/api';
import { Product } from '@/types';

interface Props {
  product?: Product;
}

const CATEGORIES = ['Electronics', 'Books', 'Toys', 'Home & Kitchen', 'Fashion', 'Sports', 'Beauty', 'Other'];

export function ProductForm({ product }: Props) {
  const router = useRouter();
  const { toast, show: showToast, hide: hideToast } = useToast();

  const [form, setForm] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product?.price?.toString() || '',
    currency: product?.currency || 'USD',
    amazonUrl: product?.amazonUrl || '',
    videoUrl: product?.videoUrl || '',
    imageUrl: product?.imageUrl || '',
    category: product?.category || '',
    tags: product?.tags?.join(', ') || '',
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
  });

  const [saving, setSaving] = useState(false);

  const set = (field: string, value: unknown) => setForm((f) => ({ ...f, [field]: value }));

  const handleParsed = (data: { title: string; description: string; price: number; imageUrl: string; suggestedTags: string[] }) => {
    setForm((f) => ({
      ...f,
      title: data.title || f.title,
      description: data.description || f.description,
      price: data.price ? data.price.toString() : f.price,
      imageUrl: data.imageUrl || f.imageUrl,
      tags: data.suggestedTags?.join(', ') || f.tags,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };

      if (product) {
        await api.put(`/api/products/${product._id}`, payload);
        showToast('Product updated');
      } else {
        await api.post('/api/products', payload);
        showToast('Product created');
        router.push('/admin/products');
      }
    } catch (err: any) {
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <AmazonUrlImporter onParsed={handleParsed} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <Input value={form.title} onChange={(e) => set('title', e.target.value)} required placeholder="Product title" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <Textarea
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required
              rows={4}
              placeholder="Describe the product..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              required
              placeholder="29.99"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            >
              <option value="">Select category...</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags <span className="text-gray-400">(comma-separated)</span></label>
            <Input value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="dad, birthday, tech-lover, under-50" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Video URL <span className="text-gray-400">(YouTube / Vimeo embed or direct MP4)</span></label>
            <Input value={form.videoUrl} onChange={(e) => set('videoUrl', e.target.value)} placeholder="https://www.youtube.com/embed/..." />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <Input value={form.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} placeholder="https://..." />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Amazon URL <span className="text-gray-400">(for reference)</span></label>
            <Input value={form.amazonUrl} onChange={(e) => set('amazonUrl', e.target.value)} placeholder="https://www.amazon.com/..." />
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={form.inStock} onChange={(e) => set('inStock', e.target.checked)} className="rounded" />
              In Stock
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} className="rounded" />
              Featured
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={saving}>
            {saving ? <><Spinner className="h-4 w-4 mr-2" />Saving...</> : (product ? 'Update Product' : 'Create Product')}
          </Button>
          <Button type="button" variant="secondary" onClick={() => router.push('/admin/products')}>
            Cancel
          </Button>
        </div>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </>
  );
}
