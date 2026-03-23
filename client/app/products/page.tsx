import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/types';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function getAllProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API}/api/products?limit=100`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getAllProducts();

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))] as string[];

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎁</span>
          <span className="font-bold text-gray-900 text-lg">GiftsShopAI</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/chat" className="text-sm text-gray-600 hover:text-gray-900">Chat with AI</Link>
          <Link href="/admin/login" className="text-sm text-gray-500 hover:text-gray-900">Admin</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
            <p className="text-gray-500 mt-1">{products.length} curated gifts in our catalog</p>
          </div>
          <Link href="/chat">
            <Button>
              <MessageCircle size={16} className="mr-2" />
              Find with AI
            </Button>
          </Link>
        </div>

        {/* Category filter pills */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <Badge key={cat} className="cursor-default">{cat}</Badge>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🎁</p>
            <p className="text-lg font-medium">No products yet</p>
            <p className="text-sm mt-1">The admin hasn&apos;t added any products. Check back soon!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link
                key={p._id}
                href={`/products/${p.slug}`}
                className="group rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-gray-100 overflow-hidden relative">
                  {p.imageUrl ? (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl">🎁</div>
                  )}
                  {p.featured && (
                    <span className="absolute top-2 left-2 bg-violet-600 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                  {p.videoUrl && (
                    <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                      ▶ Video
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  {p.category && <Badge className="mb-2 w-fit">{p.category}</Badge>}
                  <h2 className="font-semibold text-gray-900 line-clamp-2 text-sm leading-snug group-hover:text-violet-700 transition-colors">
                    {p.title}
                  </h2>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-1.5 flex-1">{p.description}</p>

                  {/* Tags */}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-xs text-gray-400">#{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <p className="text-lg font-bold text-violet-600">{formatPrice(p.price, p.currency)}</p>
                    <span className="text-xs text-violet-600 font-medium group-hover:underline">View details →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center rounded-2xl bg-violet-50 border border-violet-100 p-10">
          <p className="text-2xl font-bold text-gray-900 mb-2">Not sure which one?</p>
          <p className="text-gray-500 mb-6">Let our AI assistant narrow it down based on who you&apos;re shopping for.</p>
          <Link href="/chat">
            <Button size="lg" className="rounded-full px-8">
              <MessageCircle size={18} className="mr-2" />
              Chat with Gift Finder AI
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
