import Link from 'next/link';
import { SuggestedProduct } from '@/types';
import { formatPrice } from '@/lib/utils';

export function ProductCardChip({ product }: { product: SuggestedProduct }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 hover:bg-violet-100 transition-colors group"
    >
      {product.imageUrl && (
        <img src={product.imageUrl} alt={product.title} className="h-8 w-8 rounded-lg object-cover flex-shrink-0" />
      )}
      <div className="min-w-0">
        <p className="text-sm font-medium text-violet-900 truncate max-w-[200px] group-hover:underline">{product.title}</p>
        <p className="text-xs text-violet-600">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
