import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

export const ensureAdminExists = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Zarbaft Administrator';

  if (!email || !password) {
    console.warn('ADMIN_EMAIL or ADMIN_PASSWORD not set; skipping automatic admin seed.');
    return null;
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
    return existing;
  }

  const admin = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    role: 'admin',
    phone: '+998 71 200 45 67',
    address: 'Tashkent, Uzbekistan',
  });
  console.log(`Initial admin account created: ${admin.email}`);
  return admin;
};

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  connectDB()
    .then(async () => {
      await ensureAdminExists();
      process.exit(0);
    })
    .catch((err) => {
      console.error('Admin seed failed:', err);
      process.exit(1);
    });
}
