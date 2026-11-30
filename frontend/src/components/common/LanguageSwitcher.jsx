import { useLanguage } from '../../context/LanguageContext';

const LANGS = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export default function LanguageSwitcher({ dark = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full p-0.5 border ${
        dark ? 'border-gold/40 bg-emerald-deep/70' : 'border-sand bg-cream-warm'
      }`}
    >
      {LANGS.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            className={`px-2.5 py-1 text-xs font-semibold tracking-wider rounded-full transition-all ${
              active
                ? 'bg-emerald-royal text-gold shadow-sm'
                : dark
                ? 'text-cream/75 hover:text-white'
                : 'text-emerald-deep/70 hover:text-emerald-royal'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
