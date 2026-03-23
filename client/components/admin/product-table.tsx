'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { api } from '@/lib/api';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

interface Props {
  products: Product[];
  onDeleted: (id: string) => void;
}

export function ProductTable({ products, onDeleted }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await api.delete(`/api/products/${id}`);
      onDeleted(id);
    } catch (err: any) {
      alert(err.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-12 text-center text-gray-500">
        No products yet. Add your first product.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {products.map((p) => (
            <tr key={p._id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  {p.imageUrl && (
                    <img src={p.imageUrl} alt={p.title} className="h-10 w-10 rounded object-cover flex-shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{p.title}</p>
                    <p className="text-xs text-gray-400">{p.slug}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-gray-700">{formatPrice(p.price, p.currency)}</td>
              <td className="px-4 py-3">
                {p.category && <Badge>{p.category}</Badge>}
              </td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${p.inStock ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {p.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                {p.featured && <Badge className="ml-1">Featured</Badge>}
              </td>
              <td className="px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Link href={`/admin/products/${p._id}/edit`}>
                    <Button variant="ghost" size="sm"><Pencil size={14} /></Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleDelete(p._id, p.title)}
                    disabled={deletingId === p._id}
                  >
                    {deletingId === p._id ? <Spinner className="h-3.5 w-3.5" /> : <Trash2 size={14} />}
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
