import { GoogleGenerativeAI } from '@google/generative-ai';

const getModel = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
};

export async function chatWithCatalog(
  userMessage: string,
  catalogString: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }>
): Promise<string> {
  const model = getModel();

  const systemPrompt = `You are a friendly and enthusiastic gift recommendation assistant for GiftsShopAI.
Your ONLY job is to recommend products from the catalog below. NEVER suggest products not in this list.

RULES:
1. Suggest 1–3 products per response. More feels overwhelming.
2. When recommending a product, reference it EXACTLY as: [[PRODUCT:slug-here]] (replace slug-here with the actual slug from the catalog).
3. Ask clarifying questions if the request is vague (budget? age? interests? occasion?).
4. Be warm, concise, and enthusiastic.
5. If no products match the request, say so honestly and suggest broadening the criteria.

PRODUCT CATALOG:
${catalogString}`;

  // Build conversation turns for Gemini
  const historyTurns = history.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const chat = model.startChat({
    history: [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: 'Understood! I\'m ready to help find the perfect gift from the catalog. What are you looking for?' }] },
      ...historyTurns,
    ],
  });

  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}

export async function parseAmazonPage(pageText: string, url: string): Promise<{
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  suggestedTags: string[];
}> {
  const model = getModel();

  const prompt = `Extract product information from this Amazon product page text.
Return ONLY valid JSON with no markdown, no explanation. Use this exact structure:
{
  "title": "product title",
  "description": "2-3 sentence product description",
  "price": 99.99,
  "imageUrl": "",
  "suggestedTags": ["tag1", "tag2", "tag3"]
}

For suggestedTags, suggest 3-5 tags useful for gift matching (e.g., "dad", "birthday", "tech-lover", "under-50", "age-8-12").
If price is not found, use 0.
Amazon URL for context: ${url}

Page text:
${pageText.slice(0, 4000)}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Strip markdown code blocks if present
  const jsonText = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '');

  return JSON.parse(jsonText);
}
