import Link from 'next/link';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ReviewList } from './review-list';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

export function DetailsPanel({ product }: { product: Product }) {
  return (
    <div className="h-full flex flex-col overflow-y-auto p-6 space-y-5">
      {/* Header */}
      <div>
        {product.category && <Badge className="mb-2">{product.category}</Badge>}
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">{product.title}</h1>
        <p className="mt-2 text-3xl font-bold text-violet-600">{formatPrice(product.price, product.currency)}</p>
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">#{tag}</span>
          ))}
        </div>
      )}

      {/* Description */}
      <div>
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">About this product</h2>
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap gap-3">
        <Link href="/chat">
          <Button>
            <MessageCircle size={16} className="mr-2" />
            Find Similar with AI
          </Button>
        </Link>
        {product.amazonUrl && (
          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary">
              <ExternalLink size={16} className="mr-2" />
              View on Amazon
            </Button>
          </a>
        )}
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Customer Reviews</h2>
        <ReviewList reviews={product.reviews} />
      </div>
    </div>
  );
}
