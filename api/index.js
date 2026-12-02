import app from '../backend/app.js';
import connectDB from '../backend/config/db.js';
import { configureCloudinary } from '../backend/config/cloudinary.js';
import { ensureAdminExists } from '../backend/utils/seedAdmin.js';
import { seedInitialData } from '../backend/utils/seedData.js';

let isInitialized = false;
let initPromise = null;

const initServerless = async () => {
  if (isInitialized) return;
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      configureCloudinary();
      await ensureAdminExists();
      await seedInitialData();
      isInitialized = true;
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
};

export default async function handler(req, res) {
  try {
    await initServerless();
    return app(req, res);
  } catch (error) {
    console.error('Serverless initialization error:', error.message);
    return res.status(500).json({
      success: false,
      message: `Database/Server configuration error: ${error.message}`,
    });
  }
}
