import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { toast } from 'react-toastify';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(t('contact.sentSuccess'));
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-emerald-deep">
          {t('contact.title')}
        </h1>
        <p className="mt-2 text-sm text-emerald-deep/75">{t('contact.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-emerald-deep text-cream rounded-3xl p-8 sm:p-10 space-y-8 uzbek-pattern-bg">
          <div className="flex items-start gap-4">
            <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-xl text-gold">{t('contact.addressLabel')}</h3>
              <p className="mt-1 text-sm text-cream/80">
                Amir Temur Avenue 14, Tashkent, Uzbekistan
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-gold shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-xl text-gold">{t('contact.phoneLabel')}</h3>
              <p className="mt-1 text-sm text-cream/80">+998 71 200 45 67</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Mail className="w-6 h-6 text-gold shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-xl text-gold">{t('contact.emailLabel')}</h3>
              <p className="mt-1 text-sm text-cream/80">atelier@zarbaft.uz</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-sand p-8 sm:p-10 space-y-5 shadow-sm"
        >
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('contact.formName')}
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('contact.formEmail')}
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('contact.formMessage')}
            </label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-emerald-royal hover:bg-emerald-deep text-gold text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" />
            {t('contact.sendBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}
