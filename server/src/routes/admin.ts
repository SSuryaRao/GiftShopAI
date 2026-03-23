import { Router, Request, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { parseAmazonPage } from '../services/geminiService';

const router = Router();

// POST /api/admin/parse-amazon
router.post('/parse-amazon', protect, async (req: Request, res: Response): Promise<void> => {
  const { url } = req.body;

  if (!url || typeof url !== 'string') {
    res.status(400).json({ message: 'url is required' });
    return;
  }

  // Fetch Amazon page
  let pageText = '';
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const html = await response.text();

    // Strip HTML tags and condense whitespace
    pageText = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  } catch (err) {
    res.status(422).json({
      message: 'Could not fetch Amazon page (Amazon may have blocked the request). Please fill in the form manually.',
      error: String(err),
    });
    return;
  }

  const parsed = await parseAmazonPage(pageText, url);
  res.json(parsed);
});

export default router;
