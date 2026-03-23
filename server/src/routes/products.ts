import { Router, Request, Response } from 'express';
import Product from '../models/Product';
import { protect } from '../middleware/authMiddleware';
import { slugify } from '../utils/slugify';

const router = Router();

// GET /api/products
router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { category, featured, limit = '50' } = req.query;
  const filter: Record<string, unknown> = { inStock: true };
  if (category) filter.category = category;
  if (featured === 'true') filter.featured = true;

  const products = await Product.find(filter)
    .select('-reviews')
    .limit(parseInt(limit as string))
    .sort({ createdAt: -1 });

  res.json({ products, total: products.length });
});

// GET /api/products/:idOrSlug
router.get('/:idOrSlug', async (req: Request, res: Response): Promise<void> => {
  const { idOrSlug } = req.params;
  const idOrSlugStr = Array.isArray(idOrSlug) ? idOrSlug[0] : idOrSlug;
  const isObjectId = /^[a-f\d]{24}$/i.test(idOrSlugStr);
  const product = await Product.findOne(
    isObjectId ? { _id: idOrSlugStr } : { slug: idOrSlugStr }
  );

  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }
  res.json(product);
});

// POST /api/products (admin)
router.post('/', protect, async (req: Request, res: Response): Promise<void> => {
  const { title, slug: rawSlug, ...rest } = req.body;
  if (!title) {
    res.status(400).json({ message: 'Title is required' });
    return;
  }

  const slug = rawSlug ? slugify(rawSlug) : slugify(title);

  // Ensure unique slug
  let finalSlug = slug;
  let counter = 1;
  while (await Product.findOne({ slug: finalSlug })) {
    finalSlug = `${slug}-${counter++}`;
  }

  const product = await Product.create({ title, slug: finalSlug, ...rest });
  res.status(201).json(product);
});

// PUT /api/products/:id (admin)
router.put('/:id', protect, async (req: Request, res: Response): Promise<void> => {
  const { slug: rawSlug, ...rest } = req.body;
  const update = rawSlug ? { ...rest, slug: slugify(rawSlug) } : rest;

  const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }
  res.json(product);
});

// DELETE /api/products/:id (admin)
router.delete('/:id', protect, async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }
  res.json({ message: 'Product deleted' });
});

export default router;
