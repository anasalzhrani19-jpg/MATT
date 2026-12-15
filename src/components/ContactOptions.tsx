import { ArrowUpRight } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface ContactOptionsProps {
  t: Translations;
}

export function ContactOptions({ t }: ContactOptionsProps) {
  return (
    <section aria-label="Direct contact" className="pb-10">
      <div className="flex items-center justify-center gap-8 border-y border-[#1A1A18]/12 py-3.5">
        <a
          href="https://www.instagram.com/mattgregana/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-medium text-[#1A1A18] hover:opacity-65 transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
        >
          <span>{t.instagramLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#6E706A]" strokeWidth={1.75} />
        </a>

        <span aria-hidden="true" className="h-4 w-px bg-[#1A1A18]/15" />

        <a
          href="https://wa.me/966534381012"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-medium text-[#1A1A18] hover:opacity-65 transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
        >
          <span>{t.whatsappLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#6E706A]" strokeWidth={1.75} />
        </a>
      </div>
    </section>
  );
}
