import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    storeName: { type: String, default: 'ZARBAFT' },
    storeTagline: { type: String, default: 'House of Uzbek Chopon' },
    contactEmail: { type: String, default: 'atelier@zarbaft.uz' },
    contactPhone: { type: String, default: '+998 71 200 45 67' },
    contactAddress: { type: String, default: 'Amir Temur Avenue 14, Tashkent, Uzbekistan' },
    telegramNotificationsEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Setting = mongoose.model('Setting', settingSchema);
export default Setting;
