'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductTable } from '@/components/admin/product-table';
import { Spinner } from '@/components/ui/spinner';
import { api } from '@/lib/api';
import { Product } from '@/types';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<{ products: Product[] }>('/api/products?limit=200')
      .then((data) => setProducts(data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDeleted = (id: string) => setProducts((prev) => prev.filter((p) => p._id !== id));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">{products.length} products in catalog</p>
        </div>
        <Link href="/admin/products/new">
          <Button><Plus size={16} className="mr-2" />Add Product</Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner className="h-8 w-8 text-violet-600" />
        </div>
      ) : (
        <ProductTable products={products} onDeleted={handleDeleted} />
      )}
    </div>
  );
}
