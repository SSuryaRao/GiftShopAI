import Link from 'next/link';
import { MessageCircle, Package, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/types';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API}/api/products?featured=true&limit=4`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎁</span>
          <span className="font-bold text-gray-900 text-lg">GiftsShopAI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/products" className="text-sm text-gray-600 hover:text-gray-900">Products</Link>
          <Link href="/chat" className="text-sm text-gray-600 hover:text-gray-900">Chat</Link>
          <Link href="/admin/login" className="text-sm text-gray-500 hover:text-gray-900">Admin</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-sm text-violet-700 mb-6">
          <Sparkles size={14} />
          AI-Powered Gift Discovery
        </span>
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Find the perfect gift<br />
          <span className="text-violet-600">with a little AI magic</span>
        </h1>
        <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          Tell our AI assistant who you&apos;re shopping for. It&apos;ll match you with curated gifts from our hand-picked catalog — no ads, no clutter.
        </p>
        <Link href="/chat">
          <Button size="lg" className="rounded-full px-8">
            <MessageCircle size={18} className="mr-2" />
            Start finding gifts
          </Button>
        </Link>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💬', title: 'Describe the person', body: "Tell the AI who you're shopping for — their age, interests, occasion, and budget." },
              { icon: '🤖', title: 'AI finds matches', body: 'Gemini searches our curated catalog and suggests the best fits for your request.' },
              { icon: '🎁', title: 'Discover & buy', body: 'Browse product pages with videos, reviews, and details. Click through to purchase.' },
            ].map(({ icon, title, body }) => (
              <div key={title} className="text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Picks</h2>
            <Link href="/chat" className="text-sm text-violet-600 hover:underline">Browse with AI →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <Link key={p._id} href={`/products/${p.slug}`} className="group rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🎁</div>
                  )}
                </div>
                <div className="p-4">
                  {p.category && <Badge className="mb-1">{p.category}</Badge>}
                  <h3 className="font-medium text-gray-900 line-clamp-2 text-sm mt-1">{p.title}</h3>
                  <p className="text-violet-600 font-bold mt-2">{formatPrice(p.price, p.currency)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-violet-600 py-16 px-6 text-center">
        <Package size={36} className="text-violet-300 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-4">Not sure what to get?</h2>
        <p className="text-violet-200 mb-8 max-w-md mx-auto">Our AI assistant is ready to help. Just describe who you&apos;re shopping for.</p>
        <Link href="/chat">
          <Button variant="secondary" size="lg" className="rounded-full px-8">
            Chat with AI Gift Finder
          </Button>
        </Link>
      </section>

      <footer className="py-8 text-center text-sm text-gray-400 border-t border-gray-100">
        © {new Date().getFullYear()} GiftsShopAI — Curated gifts, powered by AI
      </footer>
    </div>
  );
}
