import { StarRating } from '@/components/ui/star-rating';
import { Review } from '@/types';

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-gray-400 italic">No reviews yet.</p>;
  }

  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <StarRating rating={avg} />
        <span className="text-sm text-gray-600">{avg.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
      </div>

      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {reviews.map((r) => (
          <div key={r._id} className="rounded-lg bg-gray-50 p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-800">{r.author}</span>
                {r.verified && (
                  <span className="text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded">Verified</span>
                )}
              </div>
              <StarRating rating={r.rating} />
            </div>
            <p className="text-sm text-gray-600">{r.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
