import { notFound } from 'next/navigation';
import { VideoPanel, VideoPlaceholder } from '@/components/product/video-panel';
import { DetailsPanel } from '@/components/product/details-panel';
import { Product } from '@/types';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API}/api/products/${slug}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left: Video (60%) */}
      <div className="w-[60%] h-full bg-black flex-shrink-0">
        {product.videoUrl ? (
          <VideoPanel videoUrl={product.videoUrl} title={product.title} imageUrl={product.imageUrl} />
        ) : (
          <VideoPlaceholder imageUrl={product.imageUrl} title={product.title} />
        )}
      </div>

      {/* Right: Details (40%) */}
      <div className="w-[40%] h-full border-l border-gray-200 bg-white">
        <DetailsPanel product={product} />
      </div>
    </div>
  );
}
