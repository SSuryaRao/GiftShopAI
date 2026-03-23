import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product';

const products = [
  {
    slug: 'sony-wh1000xm5-headphones',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    description:
      'Industry-leading noise cancellation with two processors and eight microphones. Up to 30 hours battery life, multipoint connection to two devices simultaneously, and crystal-clear hands-free calling. Lightweight foldable design with ultra-comfortable earpads.',
    price: 279.99,
    currency: 'USD',
    amazonUrl: 'https://www.amazon.com/Sony-WH-1000XM5-Canceling-Headphones-Hands-Free/dp/B09XS7JWHH',
    videoUrl: 'https://www.youtube.com/embed/GrBBgtzZaew',
    imageUrl: 'https://m.media-amazon.com/images/I/61vJiLRWbAL._AC_SL1500_.jpg',
    category: 'Electronics',
    tags: ['music-lover', 'dad', 'tech', 'premium', 'birthday', 'travel'],
    inStock: true,
    featured: true,
    reviews: [
      { author: 'TechReviewer99', rating: 5, body: 'Best noise cancelling headphones I have ever owned. The sound quality is phenomenal.', verified: true },
      { author: 'MusicFan2024', rating: 5, body: 'Crystal clear audio, amazing ANC. Worth every penny!', verified: true },
      { author: 'DailyCommuter', rating: 4, body: 'Great for commuting. Blocks out all the noise on the subway. Battery lasts all day.', verified: false },
    ],
  },
  {
    slug: 'kindle-paperwhite-signature',
    title: 'Kindle Paperwhite Signature Edition (32 GB)',
    description:
      'Our best Kindle yet — 6.8" display with adjustable warm light, wireless charging, auto-adjusting front light, and 32 GB storage. Waterproof (IPX8 rated), glare-free, reads like real paper even in bright sunlight. A reader\'s dream gift.',
    price: 139.99,
    currency: 'USD',
    amazonUrl: 'https://www.amazon.com/Kindle-Paperwhite-adjustable-Ad-Supported/dp/B08N2QK2TG',
    videoUrl: 'https://www.youtube.com/embed/q0J6f0a3oEw',
    imageUrl: 'https://m.media-amazon.com/images/I/61Q1-RXdFFL._AC_SL1000_.jpg',
    category: 'Books',
    tags: ['book-lover', 'mom', 'reader', 'under-150', 'birthday', 'graduation'],
    inStock: true,
    featured: true,
    reviews: [
      { author: 'BookwormJane', rating: 5, body: 'Changed my reading life. The warm light makes nighttime reading so easy on the eyes.', verified: true },
      { author: 'AvidReader', rating: 5, body: 'Waterproof is a game changer for reading in the bath. Holds thousands of books!', verified: true },
      { author: 'GiftIdeas101', rating: 4, body: 'Bought this as a gift for my mom, she absolutely loves it. Very easy to set up.', verified: false },
    ],
  },
  {
    slug: 'lego-icons-orchid-10311',
    title: 'LEGO Icons Orchid Building Kit (608 pieces)',
    description:
      'Build a beautiful botanical masterpiece — a stunning Phalaenopsis Orchid with an adjustable stem, poseable petals, and a realistic terracotta-style pot. 608 pieces. A perfect stress-relief hobby for adults and an elegant home décor piece when complete.',
    price: 49.99,
    currency: 'USD',
    amazonUrl: 'https://www.amazon.com/LEGO-Icons-Orchid-Building-10311/dp/B0C3V1B7YC',
    videoUrl: 'https://www.youtube.com/embed/2HrDd5ruhQQ',
    imageUrl: 'https://m.media-amazon.com/images/I/71yFHIGPTVL._AC_SL1500_.jpg',
    category: 'Toys',
    tags: ['mom', 'adult', 'hobby', 'home-decor', 'under-50', 'birthday', 'creative'],
    inStock: true,
    featured: true,
    reviews: [
      { author: 'LegoAdult', rating: 5, body: 'Absolutely beautiful. Took about 3 hours to build and looks stunning on my desk.', verified: true },
      { author: 'GiftForMom', rating: 5, body: 'My mom loved this gift! She built it over the weekend and was so proud of it.', verified: true },
      { author: 'PlantLover', rating: 4, body: 'Great for plant lovers who kill real plants like me. Looks super realistic.', verified: false },
    ],
  },
  {
    slug: 'instant-pot-duo-7-in-1',
    title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker (6 Quart)',
    description:
      'Replace 7 kitchen appliances in one: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer. 6 Qt. with 13 customizable programs. Cooks up to 70% faster than conventional cooking. Easy to use and clean.',
    price: 79.99,
    currency: 'USD',
    amazonUrl: 'https://www.amazon.com/Instant-Pot-Multi-Use-Programmable-Pressure/dp/B00FLYWNYQ',
    videoUrl: 'https://www.youtube.com/embed/2qm2OKOWsLo',
    imageUrl: 'https://m.media-amazon.com/images/I/71V1swFCstL._AC_SL1500_.jpg',
    category: 'Home & Kitchen',
    tags: ['cook', 'home', 'kitchen', 'under-100', 'practical', 'couple', 'housewarming'],
    inStock: true,
    featured: false,
    reviews: [
      { author: 'HomeCook', rating: 5, body: 'This changed the way I cook. I use it every single day. Best kitchen purchase ever!', verified: true },
      { author: 'BusyParent', rating: 5, body: 'Perfect for quick weeknight dinners. Chicken soup in 30 minutes from scratch!', verified: true },
      { author: 'NewlyWed', rating: 4, body: 'Great housewarming gift. Little learning curve but once you get it, it\'s amazing.', verified: false },
    ],
  },
  {
    slug: 'apple-airpods-pro-2nd-gen',
    title: 'Apple AirPods Pro (2nd Generation) with MagSafe Case',
    description:
      'Rebuilt from the ground up — up to 2× more Active Noise Cancellation than the previous generation. Transparency mode lets you hear the world around you. Adaptive Audio, Personalized Spatial Audio, and up to 30 hours total listening time with the case. H2 chip for incredible performance.',
    price: 189.00,
    currency: 'USD',
    amazonUrl: 'https://www.amazon.com/Apple-Generation-Cancellation-Transparency-Personalized/dp/B0BDHWDR12',
    videoUrl: 'https://www.youtube.com/embed/GCxSMtGT5Ow',
    imageUrl: 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SL1500_.jpg',
    category: 'Electronics',
    tags: ['apple', 'tech', 'iphone-user', 'music-lover', 'under-200', 'birthday', 'premium'],
    inStock: true,
    featured: true,
    reviews: [
      { author: 'AppleFan', rating: 5, body: 'The ANC is insanely good. I can\'t hear anything with them in. Perfect for the office.', verified: true },
      { author: 'RunnerMike', rating: 5, body: 'Use these for running every day. The fit is secure and they stay in no matter what.', verified: true },
      { author: 'GiftRecipient', rating: 4, body: 'Got these as a birthday gift and they are incredible. Integration with iPhone is seamless.', verified: false },
    ],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI as string;
  if (!uri) throw new Error('MONGODB_URI not set');

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  let inserted = 0;
  for (const p of products) {
    const exists = await Product.findOne({ slug: p.slug });
    if (exists) {
      console.log(`  skip  ${p.slug} (already exists)`);
      continue;
    }
    await Product.create(p);
    console.log(`  added ${p.slug}`);
    inserted++;
  }

  console.log(`\nDone — ${inserted} product(s) inserted.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
