# ZARBAFT — Premium Uzbek Chopon E-Commerce Platform

A full-stack luxury e-commerce platform exclusively for traditional Uzbek **Chopons**, featuring a customer-facing storefront, a separate role-protected Admin Atelier dashboard, MongoDB persistence, Cloudinary image management, Telegram Bot order notifications, and Uzbek (default), Russian, and English multi-language support.

## Features

- **Customer Storefront**:
  - Luxury Emerald, Cream, Beige & Gold aesthetic with subtle Uzbek geometric patterns.
  - Multi-language switcher (**UZ** default, **RU**, **EN**) persisted in `localStorage`.
  - Home Page, Shop Page (search, category/price/size/color filters, sorting, load-more pagination), Product Details Page (multi-image gallery, size/color/quantity selection, wishlist, related chopons), Cart Page (live price sync with backend), Checkout Page (unique `CHP-YYYY-000001` Order ID), Wishlist, Profile & Order History, About Us, Contact Us, Login/Register, and 404.
- **Separate Admin Panel (`/admin/login`, `/admin/dashboard`)**:
  - Protected by JWT + `admin` role middleware.
  - Live MongoDB dashboard analytics (total revenue, orders, products, customers, pending/delivered counts, monthly revenue chart, best-selling chopons).
  - Full Product Management: create/edit/delete chopons, upload multiple images to Cloudinary with preview, replace or delete individual Cloudinary images, update prices/discounts/stock/sizes/colors/categories/featured/active status.
  - Category, Order (search by Order ID/name/phone, filter & update status), Customer, and Store/Telegram Settings management.
- **Security & Business Logic**:
  - All order prices and totals are calculated strictly on the backend from MongoDB.
  - Atomic stock decrement prevents overselling; historical orders preserve `priceAtPurchase`.
  - Automatic Telegram Bot notification sent to the admin on every new order.

---

## Project Structure

```text
project/
├── backend/
│   ├── config/          # MongoDB & Cloudinary configuration
│   ├── controllers/     # Route business logic
│   ├── middleware/      # JWT auth, role guard, Multer upload, error handler
│   ├── models/          # Mongoose schemas (User, Category, Product, Order, Wishlist, Setting, Counter)
│   ├── routes/          # Express REST API routes
│   ├── tests/           # Integration tests (node:test + supertest + mongodb-memory-server)
│   ├── utils/           # Order ID generator, Telegram notifier, Cloudinary helper, seed scripts
│   ├── app.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, Footer, ProductCard, LanguageSwitcher, ConfirmDialog, Skeletons
    │   ├── context/     # AuthContext, CartContext, WishlistContext, LanguageContext
    │   ├── i18n/        # uz, ru, en translations
    │   ├── layouts/     # StoreLayout & AdminLayout
    │   ├── pages/       # Store & Admin pages
    │   ├── services/    # Axios API client
    │   └── styles/      # Tailwind & Uzbek pattern CSS
    └── .env.example
```

---

## Setup & Installation

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in both `backend/` and `frontend/`:

#### `backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/zarbaft_chopon
JWT_SECRET=your_strong_random_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id

ADMIN_NAME=Zarbaft Administrator
ADMIN_EMAIL=admin@zarbaft.uz
ADMIN_PASSWORD=ChangeMeStrongPassword123!
```

#### `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Configure Services
- **MongoDB**: Use a local MongoDB instance or a MongoDB Atlas connection string in `MONGO_URI`.
- **Cloudinary**: Create a free account at cloudinary.com and copy your Cloud Name, API Key, and API Secret into `backend/.env`.
- **Telegram Bot**: Message `@BotFather` on Telegram to create a bot and obtain `TELEGRAM_BOT_TOKEN`. Get your `TELEGRAM_CHAT_ID` (e.g., via `@userinfobot` or `getUpdates` API) and add it to `backend/.env`.

### 4. Seed Initial Admin & Sample Chopons

When `backend/server.js` starts, it automatically ensures the initial admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD` exists. To also seed sample categories and chopons:

```bash
cd backend
npm run seed
```

### 5. Run the Application

```bash
# Terminal 1 — Backend API (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

### 6. Run Backend Integration Tests

```bash
cd backend
npm test
```
