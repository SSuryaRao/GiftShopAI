import { Router, Request, Response } from 'express';
import Product from '../models/Product';
import ChatSession from '../models/ChatSession';
import { buildProductCatalog } from '../services/productContextBuilder';
import { chatWithCatalog } from '../services/geminiService';

const router = Router();

// Simple in-memory catalog cache (5 min TTL)
let catalogCache: { data: string; products: Array<{ slug: string; title: string; imageUrl?: string; price: number }>; expiresAt: number } | null = null;

async function getCatalog() {
  if (catalogCache && Date.now() < catalogCache.expiresAt) return catalogCache;

  const products = await Product.find({ inStock: true }).select('slug title description price currency category tags imageUrl');
  const data = buildProductCatalog(products as any);
  catalogCache = {
    data,
    products: products.map((p) => ({ slug: p.slug, title: p.title, imageUrl: p.imageUrl, price: p.price })),
    expiresAt: Date.now() + 5 * 60 * 1000,
  };
  return catalogCache;
};

// POST /api/chat
router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { message, sessionId, history = [] } = req.body;

  if (!message || typeof message !== 'string') {
    res.status(400).json({ message: 'message is required' });
    return;
  }
  if (!sessionId || typeof sessionId !== 'string') {
    res.status(400).json({ message: 'sessionId is required' });
    return;
  }

  const catalog = await getCatalog();
  const reply = await chatWithCatalog(message, catalog.data, history);

  // Extract [[PRODUCT:slug]] tokens from reply
  const slugMatches = [...reply.matchAll(/\[\[PRODUCT:([^\]]+)\]\]/g)];
  const mentionedSlugs = slugMatches.map((m) => m[1]);
  const suggestedProducts = catalog.products.filter((p) => mentionedSlugs.includes(p.slug));

  // Persist to ChatSession
  await ChatSession.findOneAndUpdate(
    { sessionId },
    {
      $push: {
        messages: {
          $each: [
            { role: 'user', content: message, createdAt: new Date() },
            { role: 'assistant', content: reply, createdAt: new Date() },
          ],
        },
      },
    },
    { upsert: true, new: true }
  );

  res.json({ reply, suggestedProducts });
});

export default router;
