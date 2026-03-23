import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product';

// Confirmed embeddable video IDs:
// Sony WH-1000XM5   → MKBHD review (confirmed)
// AirPods Pro 2     → MKBHD review (confirmed)
// LEGO Orchid       → Jay's Brick Blog review (confirmed)
// Kindle Paperwhite → Dave Taylor tech review
// Instant Pot       → Simply Mama Cooks demo
const updates: { slug: string; videoUrl: string }[] = [
  {
    slug: 'sony-wh1000xm5-headphones',
    videoUrl: 'https://www.youtube.com/embed/6CsJZxfZsL0',
  },
  {
    slug: 'apple-airpods-pro-2nd-gen',
    videoUrl: 'https://www.youtube.com/embed/f3DfJxvkN-8',
  },
  {
    slug: 'lego-icons-orchid-10311',
    videoUrl: 'https://www.youtube.com/embed/WLk3I12YwAs',
  },
  {
    slug: 'kindle-paperwhite-signature',
    videoUrl: 'https://www.youtube.com/embed/y8bfxLAjkjw',
  },
  {
    slug: 'instant-pot-duo-7-in-1',
    videoUrl: 'https://www.youtube.com/embed/L8IEPB0Pkz0',
  },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI as string);
  console.log('Connected');

  for (const u of updates) {
    const res = await Product.updateOne({ slug: u.slug }, { $set: { videoUrl: u.videoUrl } });
    console.log(`${u.slug}: ${res.modifiedCount ? 'updated' : 'not found'}`);
  }

  await mongoose.disconnect();
  console.log('Done');
}

run().catch(console.error);
