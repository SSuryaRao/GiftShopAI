import { SuggestedProduct } from '@/types';
import { ProductCardChip } from './product-card-chip';

interface Props {
  role: 'user' | 'assistant';
  content: string;
  suggestedProducts?: SuggestedProduct[];
}

// Splits text on [[PRODUCT:slug]] tokens
function parseContent(text: string): Array<{ type: 'text' | 'product'; value: string }> {
  const parts: Array<{ type: 'text' | 'product'; value: string }> = [];
  const regex = /\[\[PRODUCT:([^\]]+)\]\]/g;
  let last = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push({ type: 'text', value: text.slice(last, match.index) });
    parts.push({ type: 'product', value: match[1] });
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}

export function MessageBubble({ role, content, suggestedProducts = [] }: Props) {
  const isUser = role === 'user';
  const parts = parseContent(content);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] space-y-2 ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-violet-600 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-900 rounded-bl-sm'
          }`}
        >
          {parts.map((part, i) => {
            if (part.type === 'product') {
              // Render inline placeholder text; chips appear below
              return (
                <span key={i} className={`font-medium ${isUser ? 'text-violet-200' : 'text-violet-700'}`}>
                  🎁
                </span>
              );
            }
            return <span key={i}>{part.value}</span>;
          })}
        </div>

        {/* Product chips below AI messages */}
        {!isUser && suggestedProducts.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {suggestedProducts.map((p) => (
              <ProductCardChip key={p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
