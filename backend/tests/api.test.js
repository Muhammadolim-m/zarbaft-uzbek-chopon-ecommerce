import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_for_zarbaft_12345';
process.env.ADMIN_EMAIL = 'admin@zarbaft.uz';
process.env.ADMIN_PASSWORD = 'AdminPassword123!';
process.env.ADMIN_NAME = 'Test Admin';

import app from '../app.js';
import { ensureAdminExists } from '../utils/seedAdmin.js';

let mongoServer;
let adminToken;
let customerToken;
let categoryId;
let productId;
let createdOrderId;

test.before(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await ensureAdminExists();
});

test.after(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

test('GET /api/health returns 200', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
});

test('Customer registration, login, and admin route protection', async () => {
  const regRes = await request(app).post('/api/auth/register').send({
    name: 'Aziz Karimov',
    email: 'aziz@example.com',
    phone: '+998901234567',
    password: 'Password123!',
    role: 'admin', // Attempt privilege escalation — must be ignored
  });
  assert.equal(regRes.status, 201);
  assert.equal(regRes.body.user.role, 'customer');
  customerToken = regRes.body.token;

  // Customer cannot access admin dashboard
  const forbiddenRes = await request(app)
    .get('/api/dashboard/stats')
    .set('Authorization', `Bearer ${customerToken}`);
  assert.equal(forbiddenRes.status, 403);

  // Customer cannot use admin login endpoint
  const adminLoginFail = await request(app).post('/api/auth/admin/login').send({
    email: 'aziz@example.com',
    password: 'Password123!',
  });
  assert.equal(adminLoginFail.status, 403);
});

test('Admin login succeeds', async () => {
  const res = await request(app).post('/api/auth/admin/login').send({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.user.role, 'admin');
  adminToken = res.body.token;
});

test('Admin creates category and chopon product, then updates price', async () => {
  const catRes = await request(app)
    .post('/api/categories')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      name: 'Royal Zardozi',
      description: 'Gold-embroidered chopons',
    });
  assert.equal(catRes.status, 201);
  categoryId = catRes.body.category._id;

  const prodRes = await request(app)
    .post('/api/products')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      name: 'Bukhara Emerald Chopon',
      description: 'Handcrafted emerald velvet chopon',
      price: 400,
      discountPrice: 350,
      category: categoryId,
      sizes: JSON.stringify(['M', 'L', 'XL']),
      colors: JSON.stringify(['Emerald', 'Gold']),
      stock: 5,
      isFeatured: true,
    });
  assert.equal(prodRes.status, 201);
  productId = prodRes.body.product._id;
  assert.equal(prodRes.body.product.price, 400);
  assert.equal(prodRes.body.product.discountPrice, 350);
});

test('Order creation calculates price on backend, decrements stock, and preserves historical price', async () => {
  const orderRes = await request(app)
    .post('/api/orders')
    .set('Authorization', `Bearer ${customerToken}`)
    .send({
      customerInfo: {
        fullName: 'Aziz Karimov',
        phone: '+998901234567',
        address: 'Tashkent, Yunusabad 4',
        notes: 'Call before delivery',
      },
      items: [
        {
          productId,
          quantity: 2,
          size: 'L',
          color: 'Emerald',
          price: 1, // Attempted price tampering — must be ignored
        },
      ],
    });

  assert.equal(orderRes.status, 201);
  const order = orderRes.body.order;
  createdOrderId = order._id;
  assert.match(order.orderId, /^CHP-\d{4}-000001$/);
  assert.equal(order.totalAmount, 700); // 2 * 350 (discountPrice)
  assert.equal(order.items[0].priceAtPurchase, 350);

  // Verify stock decremented from 5 to 3
  const prodGet = await request(app).get(`/api/products/${productId}`);
  assert.equal(prodGet.body.product.stock, 3);

  // Overselling must fail
  const oversellRes = await request(app).post('/api/orders').send({
    customerInfo: {
      fullName: 'Test Buyer',
      phone: '+998909998877',
      address: 'Samarkand',
    },
    items: [{ productId, quantity: 10 }],
  });
  assert.equal(oversellRes.status, 400);

  // Admin changes product price to 500 (no discount)
  const updateRes = await request(app)
    .put(`/api/products/${productId}`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ price: 500, discountPrice: '' });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.product.price, 500);
  assert.equal(updateRes.body.product.discountPrice, null);

  // Historical order must still have priceAtPurchase = 350 and totalAmount = 700
  const histRes = await request(app)
    .get(`/api/orders/${createdOrderId}`)
    .set('Authorization', `Bearer ${customerToken}`);
  assert.equal(histRes.status, 200);
  assert.equal(histRes.body.order.items[0].priceAtPurchase, 350);
  assert.equal(histRes.body.order.totalAmount, 700);
});

test('Dashboard stats reflect real MongoDB data', async () => {
  const statsRes = await request(app)
    .get('/api/dashboard/stats')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(statsRes.status, 200);
  assert.equal(statsRes.body.stats.totalRevenue, 700);
  assert.equal(statsRes.body.stats.totalOrders, 1);
  assert.equal(statsRes.body.stats.pendingOrders, 1);
  assert.equal(statsRes.body.stats.totalProducts, 1);
  assert.equal(statsRes.body.stats.totalCustomers, 1);
});
