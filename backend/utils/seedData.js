import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Setting from '../models/Setting.js';
import { ensureAdminExists } from './seedAdmin.js';

dotenv.config();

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

export const seedInitialData = async () => {
  const existingSettings = await Setting.findOne();
  if (!existingSettings) {
    await Setting.create({});
  }

  const categoryMap = {};
  for (const cat of sampleCategories) {
    let doc = await Category.findOne({ slug: cat.slug });
    if (!doc) {
      doc = await Category.create(cat);
    }
    categoryMap[cat.slug] = doc._id;
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    const sampleProducts = [
      {
        name: 'Amir Emerald Zardozi Chopon',
        slug: 'amir-emerald-zardozi-chopon',
        description:
          'Masterfully hand-embroidered in Bukhara using authentic metallic gold thread on deep emerald velvet. Lined with breathable Margilan silk for effortless drape and ceremonial prestige.',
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
          'Hand-dyed and woven on traditional wooden looms in Margilan. Features subtle ivory and gold geometric abrbandi motifs with a softly structured collar.',
        price: 340,
        discountPrice: null,
        category: categoryMap['bukhara-silk-adras'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Ivory', 'Sand Gold'],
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
          {
            url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
      {
        name: 'Samarkand Midnight Velvet Coat',
        slug: 'samarkand-midnight-velvet-coat',
        description:
          'Inspired by the starlit domes of Registan, this tailored velvet chopon pairs deep emerald-black pile with understated gold piping along the lapels and cuffs.',
        price: 390,
        discountPrice: 349,
        category: categoryMap['velvet-evening-chopons'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Midnight', 'Emerald'],
        stock: 11,
        material: 'Italian Silk Velvet & Satin Lining',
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
          'A refined, lightweight chopon tailored for modern city wear. Crafted in warm cream and sand tones with hand-finished seams and concealed side pockets.',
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
      {
        name: 'Khiva Heritage Quilted Chopon',
        slug: 'khiva-heritage-quilted-chopon',
        description:
          'Traditional quilted silhouette reimagined with ultra-fine cotton batting and hand-stitched vertical channeling for warmth without bulk.',
        price: 310,
        discountPrice: 275,
        category: categoryMap['bukhara-silk-adras'],
        sizes: ['M', 'L', 'XL'],
        colors: ['Emerald', 'Cream'],
        stock: 9,
        material: 'Adras Silk-Cotton & Natural Cotton Batting',
        isFeatured: false,
        isActive: true,
        soldCount: 15,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1483985988635-f937e1938b91?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
      {
        name: 'Registan Gold Brocade Chopon',
        slug: 'registan-gold-brocade-chopon',
        description:
          'An heirloom-grade ceremonial chopon woven with jacquard gold motifs and finished with artisanal braided trim.',
        price: 560,
        discountPrice: null,
        category: categoryMap['zardozi-royal-chopons'],
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Royal Gold', 'Emerald'],
        stock: 6,
        material: 'Silk Jacquard Brocade & Zardozi Trim',
        isFeatured: true,
        isActive: true,
        soldCount: 12,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
            publicId: '',
          },
        ],
      },
    ];

    await Product.insertMany(sampleProducts);
    console.log(`Seeded ${sampleProducts.length} chopon products.`);
  }
};

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  connectDB()
    .then(async () => {
      await ensureAdminExists();
      await seedInitialData();
      console.log('Database seed completed.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}
