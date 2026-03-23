import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin';

async function main() {
  const uri = process.env.MONGODB_URI as string;
  await mongoose.connect(uri);

  const email = process.env.ADMIN_EMAIL || 'admin@giftsshopai.com';
  const password = process.env.ADMIN_PASSWORD || 'Admin@123!';
  const name = process.env.ADMIN_NAME || 'Admin';

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin with email ${email} already exists.`);
  } else {
    await Admin.create({ email, password, name });
    console.log(`Admin created: ${email} / ${password}`);
  }

  await mongoose.disconnect();
}

main().catch(console.error);
