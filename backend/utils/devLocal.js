import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

process.env.JWT_SECRET = process.env.JWT_SECRET || 'zarbaft_local_dev_jwt_secret_2026';
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@zarbaft.uz';
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'AdminPassword123!';
process.env.ADMIN_NAME = process.env.ADMIN_NAME || 'Zarbaft Administrator';
process.env.PORT = process.env.PORT || '5000';

import app from '../app.js';
import { configureCloudinary } from '../config/cloudinary.js';
import { ensureAdminExists } from './seedAdmin.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Setting from '../models/Setting.js';

const sampleCategories = [
  {
    name: 'Zardozi Royal Chopons',
    slug: 'zardozi-royal-chopons',
    description: 'Hand-embroidered gold-thread Bukhara chopons crafted for ceremonial elegance.',
    image: {
      url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
  },
  {
    name: 'Bukhara Silk & Adras',
    slug: 'bukhara-silk-adras',
    description: 'Luminous ikat-woven silk and cotton-silk adras coats with tailored modern silhouettes.',
    image: {
      url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
  },
  {
    name: 'Velvet Evening Chopons',
    slug: 'velvet-evening-chopons',
    description: 'Deep emerald and midnight velvet chopons lined in pure Margilan silk.',
    image: {
      url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
  },
  {
    name: 'Contemporary Minimalist',
    slug: 'contemporary-minimalist',
    description: 'Clean-lined everyday luxury chopons blending Uzbek heritage with modern tailoring.',
    image: {
      url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
  },
];

const startLocal = async () => {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  console.log('Local MongoDB Memory Server connected');

  configureCloudinary();
  await ensureAdminExists();

  if (!(await Setting.findOne())) {
    await Setting.create({});
  }

  const categoryMap = {};
  for (const cat of sampleCategories) {
    let doc = await Category.findOne({ slug: cat.slug });
    if (!doc) doc = await Category.create(cat);
    categoryMap[cat.slug] = doc._id;
  }

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany([
      {
        name: 'Amir Emerald Zardozi Chopon',
        slug: 'amir-emerald-zardozi-chopon',
        description:
          'Masterfully hand-embroidered in Bukhara using authentic metallic gold thread on deep emerald velvet. Lined with breathable Margilan silk.',
        price: 480,
        discountPrice: 420,
        category: categoryMap['zardozi-royal-chopons'],
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Emerald', 'Royal Gold'],
        stock: 14,
        material: 'Bukhara Velvet, Gold Zardozi Thread & Silk Lining',
        isFeatured: true,
        isActive: true,
        soldCount: 28,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
          {
            url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
      {
        name: 'Margilan Ikat Silk Chopon',
        slug: 'margilan-ikat-silk-chopon',
        description:
          'Hand-dyed and woven on traditional wooden looms in Margilan. Features subtle ivory and gold geometric abrbandi motifs.',
        price: 340,
        discountPrice: null,
        category: categoryMap['bukhara-silk-adras'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Ivory', 'Cream'],
        stock: 20,
        material: '100% Handwoven Margilan Silk',
        isFeatured: true,
        isActive: true,
        soldCount: 19,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
      {
        name: 'Samarkand Midnight Velvet Coat',
        slug: 'samarkand-midnight-velvet-coat',
        description:
          'Inspired by the starlit domes of Registan, pairing deep velvet with understated gold piping along the lapels and cuffs.',
        price: 390,
        discountPrice: 349,
        category: categoryMap['velvet-evening-chopons'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Midnight', 'Emerald'],
        stock: 11,
        material: 'Silk Velvet & Satin Lining',
        isFeatured: true,
        isActive: true,
        soldCount: 24,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
      {
        name: 'Tashkent Atelier Linen-Silk Chopon',
        slug: 'tashkent-atelier-linen-silk-chopon',
        description:
          'A refined, lightweight chopon tailored for modern city wear in warm cream and sand tones.',
        price: 260,
        discountPrice: null,
        category: categoryMap['contemporary-minimalist'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Cream', 'Beige'],
        stock: 25,
        material: 'Organic Linen & Raw Silk Blend',
        isFeatured: true,
        isActive: true,
        soldCount: 31,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
    ]);
  }

  const PORT = process.env.PORT;
  app.listen(PORT, () => {
    console.log(`ZARBAFT Local Backend running on http://localhost:${PORT}`);
  });
};

startLocal().catch((err) => {
  console.error(err);
  process.exit(1);
});
