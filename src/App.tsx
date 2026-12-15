import { useEffect, useState } from 'react';
import { BrandIntroduction } from './components/BrandIntroduction';
import { ContactOptions } from './components/ContactOptions';
import { TattooInquiryForm } from './components/TattooInquiryForm';
import { translations, type Language } from './i18n/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === 'fil' ? 'tl' : 'en';
  }, [language]);

  return (
    <div className="min-h-screen bg-[#F1F1EE] text-[#1A1A18]">
      <div className="mx-auto w-full max-w-xl px-5 sm:px-8">
        {/* Minimal top-right language switcher */}
        <div className="flex items-center justify-end pt-4 sm:pt-6">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-4"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[44px] px-1 inline-flex items-center text-[13px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                language === 'en'
                  ? 'text-[#1A1A18] font-medium'
                  : 'text-[#767872] hover:text-[#1A1A18]'
              }`}
            >
              <span
                className={
                  language === 'en'
                    ? 'border-b border-[#1A1A18] pb-0.5'
                    : 'pb-0.5'
                }
              >
                English
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fil')}
              aria-pressed={language === 'fil'}
              className={`min-h-[44px] px-1 inline-flex items-center text-[13px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                language === 'fil'
                  ? 'text-[#1A1A18] font-medium'
                  : 'text-[#767872] hover:text-[#1A1A18]'
              }`}
            >
              <span
                className={
                  language === 'fil'
                    ? 'border-b border-[#1A1A18] pb-0.5'
                    : 'pb-0.5'
                }
              >
                Filipino
              </span>
            </button>
          </div>
        </div>

        <main className="pb-16">
          <BrandIntroduction t={t} />
          <ContactOptions t={t} />
          <TattooInquiryForm t={t} />
        </main>
      </div>
    </div>
  );
}
