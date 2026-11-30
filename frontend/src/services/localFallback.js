// Transparent localStorage fallback when backend/MongoDB is not connected

const STORAGE_KEY = 'zarbaft_local_db_v1';

const DEFAULT_CATEGORIES = [
  {
    _id: 'cat_zardozi',
    name: 'Zardozi Royal Chopons',
    slug: 'zardozi-royal-chopons',
    description: 'Hand-embroidered gold-thread Bukhara chopons crafted for ceremonial elegance.',
    image: {
      url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00.000Z',
  },
  {
    _id: 'cat_silk',
    name: 'Bukhara Silk & Adras',
    slug: 'bukhara-silk-adras',
    description: 'Luminous ikat-woven silk and cotton-silk adras coats with tailored modern silhouettes.',
    image: {
      url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
    isActive: true,
    createdAt: '2026-01-11T10:00:00.000Z',
  },
  {
    _id: 'cat_velvet',
    name: 'Velvet Evening Chopons',
    slug: 'velvet-evening-chopons',
    description: 'Deep emerald and midnight velvet chopons lined in pure Margilan silk.',
    image: {
      url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
    isActive: true,
    createdAt: '2026-01-12T10:00:00.000Z',
  },
  {
    _id: 'cat_minimal',
    name: 'Contemporary Minimalist',
    slug: 'contemporary-minimalist',
    description: 'Clean-lined everyday luxury chopons blending Uzbek heritage with modern tailoring.',
    image: {
      url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
      publicId: '',
    },
    isActive: true,
    createdAt: '2026-01-13T10:00:00.000Z',
  },
];

const DEFAULT_PRODUCTS = [
  {
    _id: 'prod_1',
    name: 'Amir Emerald Zardozi Chopon',
    slug: 'amir-emerald-zardozi-chopon',
    description:
      'Masterfully hand-embroidered in Bukhara using authentic metallic gold thread on deep emerald velvet. Lined with breathable Margilan silk for effortless drape.',
    price: 480,
    discountPrice: 420,
    category: 'cat_zardozi',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Emerald', 'Royal Gold'],
    stock: 14,
    material: 'Bukhara Velvet, Gold Zardozi Thread & Silk Lining',
    isFeatured: true,
    isActive: true,
    soldCount: 28,
    images: [
      {
        _id: 'img_1a',
        url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
      {
        _id: 'img_1b',
        url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-01T10:00:00.000Z',
  },
  {
    _id: 'prod_2',
    name: 'Margilan Ikat Silk Chopon',
    slug: 'margilan-ikat-silk-chopon',
    description:
      'Hand-dyed and woven on traditional wooden looms in Margilan. Features subtle ivory and gold geometric abrbandi motifs with a softly structured collar.',
    price: 340,
    discountPrice: null,
    category: 'cat_silk',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Cream'],
    stock: 20,
    material: '100% Handwoven Margilan Silk',
    isFeatured: true,
    isActive: true,
    soldCount: 19,
    images: [
      {
        _id: 'img_2a',
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-02T10:00:00.000Z',
  },
  {
    _id: 'prod_3',
    name: 'Samarkand Midnight Velvet Coat',
    slug: 'samarkand-midnight-velvet-coat',
    description:
      'Inspired by the starlit domes of Registan, pairing deep velvet with understated gold piping along the lapels and cuffs.',
    price: 390,
    discountPrice: 349,
    category: 'cat_velvet',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight', 'Emerald'],
    stock: 11,
    material: 'Silk Velvet & Satin Lining',
    isFeatured: true,
    isActive: true,
    soldCount: 24,
    images: [
      {
        _id: 'img_3a',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-03T10:00:00.000Z',
  },
  {
    _id: 'prod_4',
    name: 'Tashkent Atelier Linen-Silk Chopon',
    slug: 'tashkent-atelier-linen-silk-chopon',
    description:
      'A refined, lightweight chopon tailored for modern city wear in warm cream and sand tones with hand-finished seams.',
    price: 260,
    discountPrice: null,
    category: 'cat_minimal',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Beige'],
    stock: 25,
    material: 'Organic Linen & Raw Silk Blend',
    isFeatured: true,
    isActive: true,
    soldCount: 31,
    images: [
      {
        _id: 'img_4a',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-04T10:00:00.000Z',
  },
  {
    _id: 'prod_5',
    name: 'Khiva Heritage Quilted Chopon',
    slug: 'khiva-heritage-quilted-chopon',
    description:
      'Traditional quilted silhouette reimagined with ultra-fine cotton batting and hand-stitched vertical channeling.',
    price: 310,
    discountPrice: 275,
    category: 'cat_silk',
    sizes: ['M', 'L', 'XL'],
    colors: ['Emerald', 'Cream'],
    stock: 9,
    material: 'Adras Silk-Cotton & Natural Cotton Batting',
    isFeatured: false,
    isActive: true,
    soldCount: 15,
    images: [
      {
        _id: 'img_5a',
        url: 'https://images.unsplash.com/photo-1483985988635-f937e1938b91?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-05T10:00:00.000Z',
  },
  {
    _id: 'prod_6',
    name: 'Registan Gold Brocade Chopon',
    slug: 'registan-gold-brocade-chopon',
    description:
      'An heirloom-grade ceremonial chopon woven with jacquard gold motifs and finished with artisanal braided trim.',
    price: 560,
    discountPrice: null,
    category: 'cat_zardozi',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Royal Gold', 'Emerald'],
    stock: 6,
    material: 'Silk Jacquard Brocade & Zardozi Trim',
    isFeatured: true,
    isActive: true,
    soldCount: 12,
    images: [
      {
        _id: 'img_6a',
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
        publicId: '',
      },
    ],
    createdAt: '2026-02-06T10:00:00.000Z',
  },
];

const getInitialDb = () => ({
  categories: DEFAULT_CATEGORIES,
  products: DEFAULT_PRODUCTS,
  orders: [],
  orderSeq: 0,
  users: [
    {
      _id: 'admin_1',
      name: 'Zarbaft Administrator',
      email: 'admin@zarbaft.uz',
      password: 'AdminPassword123!',
      phone: '+998 71 200 45 67',
      address: 'Tashkent, Uzbekistan',
      role: 'admin',
      isActive: true,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  ],
  wishlists: {},
  settings: {
    storeName: 'ZARBAFT',
    storeTagline: 'House of Uzbek Chopon',
    contactEmail: 'atelier@zarbaft.uz',
    contactPhone: '+998 71 200 45 67',
    contactAddress: 'Amir Temur Avenue 14, Tashkent, Uzbekistan',
    telegramNotificationsEnabled: false,
    telegramConfigured: false,
    cloudinaryConfigured: false,
  },
});

const loadDb = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const init = getInitialDb();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
      return init;
    }
    return JSON.parse(raw);
  } catch {
    return getInitialDb();
  }
};

const saveDb = (db) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};

const fileToDataUrl = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });

const effectivePrice = (p) =>
  p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price ? p.discountPrice : p.price;

const populateProduct = (p, db) => ({
  ...p,
  category: db.categories.find((c) => c._id === (p.category?._id || p.category)) || null,
});

const getAuthUser = (config, db) => {
  const auth = config.headers?.Authorization || '';
  const token = auth.replace('Bearer ', '');
  if (!token.startsWith('local_')) return null;
  const userId = token.replace('local_', '');
  return db.users.find((u) => u._id === userId) || null;
};

const parseBody = async (data) => {
  if (data instanceof FormData) {
    const obj = {};
    const files = [];
    for (const [k, v] of data.entries()) {
      if (v instanceof File) {
        files.push({ field: k, file: v });
      } else {
        obj[k] = v;
      }
    }
    return { obj, files };
  }
  if (typeof data === 'string') {
    try {
      return { obj: JSON.parse(data), files: [] };
    } catch {
      return { obj: {}, files: [] };
    }
  }
  return { obj: data || {}, files: [] };
};

const reject = (status, message) => {
  const err = new Error(message);
  err.response = { status, data: { success: false, message } };
  return Promise.reject(err);
};

export const handleLocalFallback = async (config) => {
  const db = loadDb();
  const method = (config.method || 'get').toUpperCase();
  const rawUrl = (config.url || '').replace(/^\/api/, '');
  const [path, queryString] = rawUrl.split('?');
  const params = new URLSearchParams(queryString || '');
  const { obj: body, files } = await parseBody(config.data);
  const currentUser = getAuthUser(config, db);

  // AUTH
  if (path === '/auth/register' && method === 'POST') {
    if (db.users.some((u) => u.email === String(body.email).toLowerCase())) {
      return reject(409, 'An account with this email already exists');
    }
    const newUser = {
      _id: `user_${Date.now()}`,
      name: body.name,
      email: String(body.email).toLowerCase(),
      phone: body.phone || '',
      address: body.address || '',
      password: body.password,
      role: 'customer',
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    db.users.push(newUser);
    saveDb(db);
    const { password: _, ...safe } = newUser;
    return { data: { success: true, token: `local_${newUser._id}`, user: safe } };
  }

  if (path === '/auth/login' && method === 'POST') {
    const user = db.users.find(
      (u) => u.email === String(body.email).toLowerCase() && u.password === body.password
    );
    if (!user) return reject(401, 'Invalid email or password');
    const { password: _, ...safe } = user;
    return { data: { success: true, token: `local_${user._id}`, user: safe } };
  }

  if (path === '/auth/admin/login' && method === 'POST') {
    const user = db.users.find(
      (u) => u.email === String(body.email).toLowerCase() && u.password === body.password
    );
    if (!user) return reject(401, 'Invalid administrator credentials');
    if (user.role !== 'admin') return reject(403, 'Access denied: Administrator privileges required');
    const { password: _, ...safe } = user;
    return { data: { success: true, token: `local_${user._id}`, user: safe } };
  }

  if (path === '/auth/me' && method === 'GET') {
    if (!currentUser) return reject(401, 'Not authorized');
    const { password: _, ...safe } = currentUser;
    return { data: { success: true, user: safe } };
  }

  if (path === '/auth/profile' && method === 'PUT') {
    if (!currentUser) return reject(401, 'Not authorized');
    if (body.name !== undefined) currentUser.name = body.name;
    if (body.phone !== undefined) currentUser.phone = body.phone;
    if (body.address !== undefined) currentUser.address = body.address;
    saveDb(db);
    const { password: _, ...safe } = currentUser;
    return { data: { success: true, user: safe } };
  }

  if (path === '/auth/change-password' && method === 'PUT') {
    if (!currentUser) return reject(401, 'Not authorized');
    if (currentUser.password !== body.currentPassword) return reject(400, 'Current password is incorrect');
    currentUser.password = body.newPassword;
    saveDb(db);
    return { data: { success: true, message: 'Password updated successfully' } };
  }

  // CATEGORIES
  if (path === '/categories' && method === 'GET') {
    return { data: { success: true, categories: db.categories } };
  }

  if (path === '/categories' && method === 'POST') {
    let image = { url: '', publicId: '' };
    if (files[0]) image.url = await fileToDataUrl(files[0].file);
    const cat = {
      _id: `cat_${Date.now()}`,
      name: body.name,
      slug: String(body.name).toLowerCase().replace(/\s+/g, '-'),
      description: body.description || '',
      image,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    db.categories.unshift(cat);
    saveDb(db);
    return { data: { success: true, category: cat } };
  }

  if (path.startsWith('/categories/') && method === 'PUT') {
    const id = path.split('/')[2];
    const cat = db.categories.find((c) => c._id === id);
    if (!cat) return reject(404, 'Category not found');
    if (body.name) cat.name = body.name;
    if (body.description !== undefined) cat.description = body.description;
    if (files[0]) cat.image = { url: await fileToDataUrl(files[0].file), publicId: '' };
    saveDb(db);
    return { data: { success: true, category: cat } };
  }

  if (path.startsWith('/categories/') && method === 'DELETE') {
    const id = path.split('/')[2];
    db.categories = db.categories.filter((c) => c._id !== id);
    saveDb(db);
    return { data: { success: true } };
  }

  // PRODUCTS
  if (path === '/products' && method === 'GET') {
    let list = db.products.map((p) => populateProduct(p, db));
    const includeInactive = params.get('includeInactive') === 'true';
    if (!includeInactive) list = list.filter((p) => p.isActive);
    if (params.get('featured') === 'true') list = list.filter((p) => p.isFeatured);

    const cat = params.get('category');
    if (cat && cat !== 'all') {
      list = list.filter((p) => p.category?._id === cat || p.category?.slug === cat);
    }

    const search = (params.get('search') || '').trim().toLowerCase();
    if (search) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          (p.material || '').toLowerCase().includes(search)
      );
    }

    const size = params.get('size');
    if (size) list = list.filter((p) => p.sizes?.includes(size));

    const color = params.get('color');
    if (color) list = list.filter((p) => p.colors?.some((c) => c.toLowerCase() === color.toLowerCase()));

    const minP = params.get('minPrice');
    const maxP = params.get('maxPrice');
    if (minP) list = list.filter((p) => effectivePrice(p) >= Number(minP));
    if (maxP) list = list.filter((p) => effectivePrice(p) <= Number(maxP));

    const sort = params.get('sort') || 'newest';
    if (sort === 'price_asc') list.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    else if (sort === 'price_desc') list.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    else if (sort === 'bestselling') list.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const page = Math.max(1, Number(params.get('page')) || 1);
    const limit = Math.max(1, Number(params.get('limit')) || 12);
    const total = list.length;
    const totalPages = Math.ceil(total / limit);
    const paged = list.slice((page - 1) * limit, page * limit);

    return { data: { success: true, products: paged, total, page, totalPages } };
  }

  const productImgMatch = path.match(/^\/products\/([^/]+)\/images\/([^/]+)$/);
  if (productImgMatch) {
    const [, prodId, imgId] = productImgMatch;
    const prod = db.products.find((p) => p._id === prodId);
    if (!prod) return reject(404, 'Product not found');
    if (method === 'PUT' && files[0]) {
      const idx = prod.images.findIndex((i) => i._id === imgId);
      if (idx > -1) prod.images[idx] = { _id: imgId, url: await fileToDataUrl(files[0].file), publicId: '' };
    } else if (method === 'DELETE') {
      prod.images = prod.images.filter((i) => i._id !== imgId);
    }
    saveDb(db);
    return { data: { success: true, product: populateProduct(prod, db) } };
  }

  if (path.startsWith('/products/') && method === 'GET') {
    const id = path.split('/')[2];
    const prod = db.products.find((p) => p._id === id || p.slug === id);
    if (!prod) return reject(404, 'Product not found');
    const related = db.products
      .filter((p) => p._id !== prod._id && p.category === prod.category && p.isActive)
      .slice(0, 4)
      .map((p) => populateProduct(p, db));
    return { data: { success: true, product: populateProduct(prod, db), relatedProducts: related } };
  }

  if (path === '/products' && method === 'POST') {
    const uploaded = [];
    for (const f of files) {
      uploaded.push({ _id: `img_${Date.now()}_${Math.random()}`, url: await fileToDataUrl(f.file), publicId: '' });
    }
    const newProd = {
      _id: `prod_${Date.now()}`,
      name: body.name,
      slug: `${String(body.name).toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      description: body.description,
      price: Number(body.price),
      discountPrice: body.discountPrice ? Number(body.discountPrice) : null,
      category: body.category,
      sizes: JSON.parse(body.sizes || '["M","L","XL"]'),
      colors: JSON.parse(body.colors || '["Emerald"]'),
      stock: Number(body.stock) || 0,
      material: body.material || 'Handwoven Silk & Cotton',
      isFeatured: body.isFeatured === 'true' || body.isFeatured === true,
      isActive: body.isActive !== 'false' && body.isActive !== false,
      soldCount: 0,
      images: uploaded,
      createdAt: new Date().toISOString(),
    };
    db.products.unshift(newProd);
    saveDb(db);
    return { data: { success: true, product: populateProduct(newProd, db) } };
  }

  if (path.startsWith('/products/') && method === 'PUT') {
    const id = path.split('/')[2];
    const prod = db.products.find((p) => p._id === id);
    if (!prod) return reject(404, 'Product not found');
    if (body.name !== undefined) prod.name = body.name;
    if (body.description !== undefined) prod.description = body.description;
    if (body.price !== undefined) prod.price = Number(body.price);
    if (body.discountPrice !== undefined) {
      prod.discountPrice = body.discountPrice === '' ? null : Number(body.discountPrice);
    }
    if (body.category !== undefined) prod.category = body.category;
    if (body.sizes !== undefined) prod.sizes = JSON.parse(body.sizes);
    if (body.colors !== undefined) prod.colors = JSON.parse(body.colors);
    if (body.stock !== undefined) prod.stock = Number(body.stock);
    if (body.material !== undefined) prod.material = body.material;
    if (body.isFeatured !== undefined) prod.isFeatured = body.isFeatured === 'true' || body.isFeatured === true;
    if (body.isActive !== undefined) prod.isActive = body.isActive === 'true' || body.isActive === true;

    for (const f of files) {
      prod.images.push({ _id: `img_${Date.now()}_${Math.random()}`, url: await fileToDataUrl(f.file), publicId: '' });
    }
    saveDb(db);
    return { data: { success: true, product: populateProduct(prod, db) } };
  }

  if (path.startsWith('/products/') && method === 'DELETE') {
    const id = path.split('/')[2];
    db.products = db.products.filter((p) => p._id !== id);
    saveDb(db);
    return { data: { success: true } };
  }

  // ORDERS
  if (path === '/orders' && method === 'POST') {
    const items = [];
    let subtotal = 0;
    for (const item of body.items || []) {
      const prod = db.products.find((p) => p._id === item.productId);
      if (!prod || prod.stock < item.quantity) {
        return reject(400, `Insufficient stock for ${prod?.name || 'product'}`);
      }
      prod.stock -= item.quantity;
      prod.soldCount = (prod.soldCount || 0) + item.quantity;
      const price = effectivePrice(prod);
      subtotal += price * item.quantity;
      items.push({
        product: prod._id,
        name: prod.name,
        image: prod.images?.[0]?.url || '',
        priceAtPurchase: price,
        quantity: item.quantity,
        size: item.size || '',
        color: item.color || '',
      });
    }
    db.orderSeq += 1;
    const orderId = `CHP-${new Date().getFullYear()}-${String(db.orderSeq).padStart(6, '0')}`;
    const order = {
      _id: `ord_${Date.now()}`,
      orderId,
      customer: currentUser?._id || null,
      customerInfo: body.customerInfo,
      items,
      subtotal,
      totalAmount: subtotal,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    db.orders.unshift(order);
    saveDb(db);
    return { data: { success: true, order } };
  }

  if (path === '/orders/my-orders' && method === 'GET') {
    const list = currentUser ? db.orders.filter((o) => o.customer === currentUser._id) : [];
    return { data: { success: true, orders: list } };
  }

  if (path === '/orders' && method === 'GET') {
    let list = [...db.orders];
    const status = params.get('status');
    if (status && status !== 'all') list = list.filter((o) => o.status === status);
    const search = (params.get('search') || '').trim().toLowerCase();
    if (search) {
      list = list.filter(
        (o) =>
          o.orderId.toLowerCase().includes(search) ||
          o.customerInfo.fullName.toLowerCase().includes(search) ||
          o.customerInfo.phone.toLowerCase().includes(search)
      );
    }
    return { data: { success: true, orders: list, total: list.length, page: 1, totalPages: 1 } };
  }

  if (path.match(/^\/orders\/[^/]+\/status$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const order = db.orders.find((o) => o._id === id);
    if (!order) return reject(404, 'Order not found');
    order.status = body.status;
    saveDb(db);
    return { data: { success: true, order } };
  }

  // DASHBOARD & CUSTOMERS & WISHLIST & SETTINGS
  if (path === '/dashboard/stats' && method === 'GET') {
    const activeOrders = db.orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = activeOrders.reduce((s, o) => s + o.totalAmount, 0);
    return {
      data: {
        success: true,
        stats: {
          totalRevenue,
          totalOrders: db.orders.length,
          pendingOrders: db.orders.filter((o) => o.status === 'Pending').length,
          deliveredOrders: db.orders.filter((o) => o.status === 'Delivered').length,
          totalProducts: db.products.length,
          totalCustomers: db.users.filter((u) => u.role === 'customer').length,
          recentOrders: db.orders.slice(0, 6),
          bestSellingProducts: [...db.products]
            .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
            .slice(0, 5)
            .map((p) => populateProduct(p, db)),
          monthlySales: [
            {
              label: new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' }),
              revenue: totalRevenue,
              orders: activeOrders.length,
            },
          ],
        },
      },
    };
  }

  if (path === '/customers' && method === 'GET') {
    const search = (params.get('search') || '').trim().toLowerCase();
    const customers = db.users
      .filter((u) => u.role === 'customer')
      .filter(
        (u) =>
          !search ||
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          (u.phone || '').toLowerCase().includes(search)
      )
      .map((u) => {
        const custOrders = db.orders.filter((o) => o.customer === u._id);
        return {
          ...u,
          orderCount: custOrders.length,
          totalSpent: custOrders
            .filter((o) => o.status !== 'Cancelled')
            .reduce((s, o) => s + o.totalAmount, 0),
        };
      });
    return { data: { success: true, customers } };
  }

  if (path.startsWith('/customers/') && method === 'GET') {
    const id = path.split('/')[2];
    const customer = db.users.find((u) => u._id === id);
    if (!customer) return reject(404, 'Customer not found');
    const orders = db.orders.filter((o) => o.customer === id);
    return { data: { success: true, customer, orders } };
  }

  if (path === '/wishlist' && method === 'GET') {
    const ids = currentUser ? db.wishlists[currentUser._id] || [] : [];
    const products = ids
      .map((id) => db.products.find((p) => p._id === id))
      .filter(Boolean)
      .map((p) => populateProduct(p, db));
    return { data: { success: true, products } };
  }

  if (path === '/wishlist/toggle' && method === 'POST') {
    if (!currentUser) return reject(401, 'Not authorized');
    const ids = db.wishlists[currentUser._id] || [];
    const idx = ids.indexOf(body.productId);
    if (idx > -1) ids.splice(idx, 1);
    else ids.push(body.productId);
    db.wishlists[currentUser._id] = ids;
    saveDb(db);
    const products = ids
      .map((id) => db.products.find((p) => p._id === id))
      .filter(Boolean)
      .map((p) => populateProduct(p, db));
    return { data: { success: true, products } };
  }

  if (path === '/settings/public' || path === '/settings/admin') {
    if (method === 'PUT') {
      db.settings = { ...db.settings, ...body };
      saveDb(db);
    }
    return { data: { success: true, settings: db.settings } };
  }

  return reject(404, 'Endpoint not found');
};
