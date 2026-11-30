import Setting from '../models/Setting.js';

const getOrCreateSettings = async () => {
  let settings = await Setting.findOne();
  if (!settings) {
    settings = await Setting.create({});
  }
  return settings;
};

export const getPublicSettings = async (_req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.json({
      success: true,
      settings: {
        storeName: settings.storeName,
        storeTagline: settings.storeTagline,
        contactEmail: settings.contactEmail,
        contactPhone: settings.contactPhone,
        contactAddress: settings.contactAddress,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminSettings = async (_req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.json({
      success: true,
      settings: {
        ...settings.toObject(),
        telegramConfigured: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
        cloudinaryConfigured: Boolean(
          process.env.CLOUDINARY_CLOUD_NAME &&
            process.env.CLOUDINARY_API_KEY &&
            process.env.CLOUDINARY_API_SECRET
        ),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    const {
      storeName,
      storeTagline,
      contactEmail,
      contactPhone,
      contactAddress,
      telegramNotificationsEnabled,
    } = req.body;

    if (storeName !== undefined) settings.storeName = storeName;
    if (storeTagline !== undefined) settings.storeTagline = storeTagline;
    if (contactEmail !== undefined) settings.contactEmail = contactEmail;
    if (contactPhone !== undefined) settings.contactPhone = contactPhone;
    if (contactAddress !== undefined) settings.contactAddress = contactAddress;
    if (telegramNotificationsEnabled !== undefined) {
      settings.telegramNotificationsEnabled = Boolean(telegramNotificationsEnabled);
    }

    await settings.save();
    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};
