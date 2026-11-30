import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function AdminSettingsPage() {
  const { adminUser, setAdminUser } = useAuth();

  const [profile, setProfile] = useState({
    name: adminUser?.name || '',
    phone: adminUser?.phone || '',
  });
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
  });
  const [store, setStore] = useState({
    storeName: 'ZARBAFT',
    storeTagline: 'House of Uzbek Chopon',
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    telegramNotificationsEnabled: true,
    telegramConfigured: false,
    cloudinaryConfigured: false,
  });

  useEffect(() => {
    api
      .get('/settings/admin')
      .then((res) => setStore((prev) => ({ ...prev, ...res.data.settings })))
      .catch(() => {});
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/auth/profile', profile);
      setAdminUser(res.data.user);
      toast.success('Admin profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/change-password', passwords);
      toast.success('Password changed successfully');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    }
  };

  const handleSaveStore = async (e) => {
    e.preventDefault();
    try {
      await api.put('/settings/admin', store);
      toast.success('Store & Telegram settings saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save settings');
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <h2 className="font-serif text-3xl font-semibold text-emerald-deep">Settings</h2>

      {/* Store & Telegram */}
      <form onSubmit={handleSaveStore} className="bg-white rounded-2xl border border-sand p-6 space-y-4">
        <h3 className="font-serif text-2xl font-semibold text-emerald-deep pb-2 border-b border-sand">
          Store & Integrations
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Store Name
            </label>
            <input
              type="text"
              value={store.storeName}
              onChange={(e) => setStore({ ...store, storeName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Contact Phone
            </label>
            <input
              type="text"
              value={store.contactPhone}
              onChange={(e) => setStore({ ...store, contactPhone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Contact Email
            </label>
            <input
              type="email"
              value={store.contactEmail}
              onChange={(e) => setStore({ ...store, contactEmail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Address
            </label>
            <input
              type="text"
              value={store.contactAddress}
              onChange={(e) => setStore({ ...store, contactAddress: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={store.telegramNotificationsEnabled}
              onChange={(e) =>
                setStore({ ...store, telegramNotificationsEnabled: e.target.checked })
              }
              className="w-4 h-4 accent-emerald-royal"
            />
            Send Telegram notifications on new orders
          </label>

          <div className="flex gap-2 text-xs">
            <span
              className={`px-3 py-1 rounded-full font-semibold ${
                store.telegramConfigured
                  ? 'bg-green-100 text-green-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              Telegram Env: {store.telegramConfigured ? 'Connected' : 'Not Configured'}
            </span>
            <span
              className={`px-3 py-1 rounded-full font-semibold ${
                store.cloudinaryConfigured
                  ? 'bg-green-100 text-green-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              Cloudinary Env: {store.cloudinaryConfigured ? 'Connected' : 'Not Configured'}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-emerald-royal text-gold text-sm font-semibold"
        >
          Save Store Settings
        </button>
      </form>

      {/* Admin Profile */}
      <form onSubmit={handleSaveProfile} className="bg-white rounded-2xl border border-sand p-6 space-y-4">
        <h3 className="font-serif text-2xl font-semibold text-emerald-deep pb-2 border-b border-sand">
          Admin Profile
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Name
            </label>
            <input
              type="text"
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Phone
            </label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-emerald-royal text-gold text-sm font-semibold"
        >
          Update Profile
        </button>
      </form>

      {/* Change Password */}
      <form onSubmit={handleChangePassword} className="bg-white rounded-2xl border border-sand p-6 space-y-4">
        <h3 className="font-serif text-2xl font-semibold text-emerald-deep pb-2 border-b border-sand">
          Change Password
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-emerald-deep/70 mb-1">
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-emerald-royal text-gold text-sm font-semibold"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
