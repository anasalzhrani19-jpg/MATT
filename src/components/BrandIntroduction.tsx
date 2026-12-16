import type { Translations } from '../i18n/translations';

interface BrandIntroductionProps {
  t: Translations;
}

export function BrandIntroduction({ t }: BrandIntroductionProps) {
  return (
    <section aria-labelledby="studio-heading" className="pt-4 sm:pt-6 pb-8">
      <div className="flex flex-col items-center text-center">
        <div
          className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-1 ring-[#1A1A18]/12 shadow-[0_16px_38px_-14px_rgba(26,26,24,0.22)] bg-[#283E40]"
          aria-label="MATT STUDIO emblem"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_a3872ed0.png`}
            alt="MATT STUDIO official emblem"
            referrerPolicy="no-referrer"
            className="absolute max-w-none w-[165%] h-auto left-1/2 top-1/2 -translate-x-[49.38%] -translate-y-[57.91%] brightness-[1.03] contrast-[1.03] select-none pointer-events-none"
          />
        </div>

        <p className="mt-5 text-[11px] tracking-[0.2em] uppercase text-[#6E706A]">
          {t.studioName} · {t.studioCity}
        </p>

        <h1
          id="studio-heading"
          className="mt-4 max-w-lg text-[clamp(1.65rem,4.2vw,2.25rem)] font-normal leading-[1.22] tracking-[-0.025em] text-[#1A1A18] text-balance"
        >
          {t.welcomeHeading}
        </h1>

        <p className="mt-3.5 max-w-md text-[15px] leading-[1.65] text-[#555753]">
          {t.introCopy}
        </p>
      </div>
    </section>
  );
}
