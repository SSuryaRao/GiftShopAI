'use client';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { api } from '@/lib/api';

interface ParsedProduct {
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  suggestedTags: string[];
}

interface Props {
  onParsed: (data: ParsedProduct) => void;
}

export function AmazonUrlImporter({ onParsed }: Props) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleParse = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.post<ParsedProduct>('/api/admin/parse-amazon', { url });
      onParsed(data);
    } catch (err: any) {
      setError(err.message || 'Failed to parse. Please fill the form manually.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-dashed border-violet-300 bg-violet-50 p-4">
      <p className="text-sm font-medium text-violet-800 mb-2">
        <Sparkles size={14} className="inline mr-1" />
        Auto-fill from Amazon URL
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="Paste Amazon product URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="bg-white"
        />
        <Button onClick={handleParse} disabled={loading || !url.trim()} size="sm">
          {loading ? <Spinner className="h-4 w-4" /> : 'Parse'}
        </Button>
      </div>
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
