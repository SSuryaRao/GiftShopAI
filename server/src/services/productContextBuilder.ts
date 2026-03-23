import { IProduct } from '../models/Product';

export function buildProductCatalog(products: IProduct[]): string {
  if (products.length === 0) return 'No products available yet.';

  return products
    .map((p) => {
      const price = `$${p.price.toFixed(2)} ${p.currency}`;
      const tags = p.tags.length ? p.tags.join(', ') : 'general';
      const category = p.category || 'Uncategorized';
      return `[${p.slug}] "${p.title}" | ${price} | Category: ${category} | Tags: ${tags}`;
    })
    .join('\n');
}
