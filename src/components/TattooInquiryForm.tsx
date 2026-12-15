import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ImagePlus } from 'lucide-react';
import type { Translations } from '../i18n/translations';

type TattooSize = 'Small' | 'Medium' | 'Large';
type TattooStyle = 'Black & Grey' | 'Colored';
type SubmissionPhase = 'editing' | 'awaiting_return' | 'confirmed';

interface FormErrors {
  idea?: boolean;
  size?: boolean;
  style?: boolean;
  placement?: boolean;
}

interface TattooInquiryFormProps {
  t: Translations;
}

const WHATSAPP_NUMBER = '966534381012';
const SIZES: TattooSize[] = ['Small', 'Medium', 'Large'];
const STYLES: TattooStyle[] = ['Black & Grey', 'Colored'];

export function TattooInquiryForm({ t }: TattooInquiryFormProps) {
  const [idea, setIdea] = useState('');
  const [size, setSize] = useState<TattooSize | ''>('');
  const [style, setStyle] = useState<TattooStyle | ''>('');
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreviewUrl, setReferencePreviewUrl] = useState<string | null>(null);
  const [placement, setPlacement] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [phase, setPhase] = useState<SubmissionPhase>('editing');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ideaRef = useRef<HTMLTextAreaElement | null>(null);
  const placementRef = useRef<HTMLInputElement | null>(null);
  const awaitingReturnRef = useRef<HTMLDivElement | null>(null);
  const confirmedRef = useRef<HTMLElement | null>(null);
  const launchTimeRef = useRef<number>(0);
  const leftPageRef = useRef<boolean>(false);

  useEffect(() => {
    return () => {
      if (referencePreviewUrl) {
        URL.revokeObjectURL(referencePreviewUrl);
      }
    };
  }, [referencePreviewUrl]);

  useEffect(() => {
    if (phase !== 'awaiting_return') return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        leftPageRef.current = true;
      } else if (document.visibilityState === 'visible' && leftPageRef.current) {
        setPhase('confirmed');
      }
    };

    const handleWindowBlur = () => {
      leftPageRef.current = true;
    };

    const handleWindowFocus = () => {
      const elapsed = Date.now() - launchTimeRef.current;
      if (leftPageRef.current && elapsed > 800) {
        setPhase('confirmed');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'awaiting_return') {
      awaitingReturnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (phase === 'confirmed') {
      confirmedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [phase]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setReferenceFile(file);
    setReferencePreviewUrl(objectUrl);
  };

  const handleRemoveImage = () => {
    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    setReferenceFile(null);
    setReferencePreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReplaceImage = () => {
    fileInputRef.current?.click();
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      t.waMessageGreeting,
      '',
      `${t.waMessageIdea}: ${idea.trim()}`,
      `${t.waMessageSize}: ${size ? t.sizes[size] : ''}`,
      `${t.waMessageStyle}: ${style ? t.styles[style] : ''}`,
      `${t.waMessagePlacement}: ${placement.trim()}`,
    ];

    if (referenceFile) {
      lines.push(t.waMessageRefImage);
    }

    return lines.join('\n');
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!idea.trim()) nextErrors.idea = true;
    if (!size) nextErrors.size = true;
    if (!style) nextErrors.style = true;
    if (!placement.trim()) nextErrors.placement = true;
    return nextErrors;
  };

  const triggerWhatsAppLink = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.idea) {
        ideaRef.current?.focus();
      } else if (validationErrors.placement) {
        placementRef.current?.focus();
      }
      return;
    }

    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setPreparedWhatsAppUrl(url);
    launchTimeRef.current = Date.now();
    leftPageRef.current = false;
    setPhase('awaiting_return');

    triggerWhatsAppLink(url);
  };

  const handleReset = () => {
    handleRemoveImage();
    setIdea('');
    setSize('');
    setStyle('');
    setPlacement('');
    setErrors({});
    setPreparedWhatsAppUrl('');
    setPhase('editing');
  };

  if (phase === 'confirmed') {
    return (
      <section
        ref={confirmedRef}
        aria-live="polite"
        className="py-10 text-center"
      >
        <p className="text-xl sm:text-2xl font-normal text-[#1A1A18] text-balance leading-snug">
          {t.confirmedHeading}
        </p>

        {referenceFile && (
          <p className="mt-3 text-sm text-[#5E605B]">{t.confirmedImageNote}</p>
        )}

        <div className="mt-7 flex items-center justify-center gap-6">
          {preparedWhatsAppUrl && (
            <a
              href={preparedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#1A1A18] border-b border-[#1A1A18] pb-0.5 hover:opacity-65 transition-opacity whitespace-nowrap"
            >
              <span>{t.openWhatsAppChat}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] text-sm text-[#6E706A] hover:text-[#1A1A18] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.startAnother}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Tattoo inquiry form" className="pt-2">
      <form onSubmit={handleSubmit} noValidate className="space-y-9">
        {/* What would you like to get? */}
        <div>
          <label
            htmlFor="tattoo-idea"
            className="block text-sm font-medium text-[#1A1A18]"
          >
            {t.q1Label}
          </label>
          <textarea
            ref={ideaRef}
            id="tattoo-idea"
            rows={3}
            value={idea}
            onChange={(e) => {
              setIdea(e.target.value);
              if (errors.idea) setErrors((prev) => ({ ...prev, idea: undefined }));
            }}
            placeholder={t.q1Placeholder}
            aria-invalid={Boolean(errors.idea)}
            aria-describedby={errors.idea ? 'idea-error' : undefined}
            className="mt-2 w-full bg-transparent border-b border-[#1A1A18]/22 px-0 py-2.5 text-[15px] text-[#1A1A18] placeholder:text-[#8A8C86] focus:border-[#1A1A18] focus:outline-none transition-colors resize-y min-h-[84px] rounded-none"
          />
          {errors.idea && (
            <p id="idea-error" className="mt-1.5 text-xs text-[#B53D2C]">
              {t.q1Error}
            </p>
          )}
        </div>

        {/* Size */}
        <div>
          <span
            id="size-label"
            className="block text-sm font-medium text-[#1A1A18]"
          >
            {t.q2Label}
          </span>
          <div
            role="radiogroup"
            aria-labelledby="size-label"
            className="mt-2 grid grid-cols-3 border-b border-[#1A1A18]/15"
          >
            {SIZES.map((option) => {
              const selected = size === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setSize(option);
                    if (errors.size) setErrors((prev) => ({ ...prev, size: undefined }));
                  }}
                  className={`min-h-[46px] pb-2.5 pt-2 text-sm text-center transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                    selected
                      ? 'border-[#1A1A18] text-[#1A1A18] font-medium'
                      : 'border-transparent text-[#767872] hover:text-[#1A1A18]'
                  }`}
                >
                  {t.sizes[option]}
                </button>
              );
            })}
          </div>
          {errors.size && (
            <p className="mt-1.5 text-xs text-[#B53D2C]">{t.q2Error}</p>
          )}
        </div>

        {/* Style / Color */}
        <div>
          <span
            id="style-label"
            className="block text-sm font-medium text-[#1A1A18]"
          >
            {t.q3Label}
          </span>
          <div
            role="radiogroup"
            aria-labelledby="style-label"
            className="mt-2 grid grid-cols-2 border-b border-[#1A1A18]/15"
          >
            {STYLES.map((option) => {
              const selected = style === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setStyle(option);
                    if (errors.style) setErrors((prev) => ({ ...prev, style: undefined }));
                  }}
                  className={`min-h-[46px] pb-2.5 pt-2 text-sm text-center transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                    selected
                      ? 'border-[#1A1A18] text-[#1A1A18] font-medium'
                      : 'border-transparent text-[#767872] hover:text-[#1A1A18]'
                  }`}
                >
                  {t.styles[option]}
                </button>
              );
            })}
          </div>
          {errors.style && (
            <p className="mt-1.5 text-xs text-[#B53D2C]">{t.q3Error}</p>
          )}
        </div>

        {/* Reference Image */}
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="reference-image-input"
              className="block text-sm font-medium text-[#1A1A18]"
            >
              {t.q4Label}
            </label>
            <span className="text-xs text-[#7E807A]">{t.optional}</span>
          </div>

          <input
            ref={fileInputRef}
            id="reference-image-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="sr-only"
          />

          {!referencePreviewUrl ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 w-full min-h-[48px] border-b border-[#1A1A18]/22 py-2.5 flex items-center justify-between text-left text-[15px] text-[#6E706A] hover:text-[#1A1A18] hover:border-[#1A1A18] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
            >
              <span>{t.chooseImage}</span>
              <ImagePlus className="w-4 h-4 shrink-0" strokeWidth={1.6} />
            </button>
          ) : (
            <div className="mt-3 pb-4 border-b border-[#1A1A18]/18 flex items-start gap-4">
              <img
                src={referencePreviewUrl}
                alt="Selected tattoo reference preview"
                referrerPolicy="no-referrer"
                className="w-20 h-20 object-cover shrink-0 bg-[#E5E4DF]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A1A18] truncate">
                  {referenceFile?.name || t.q4Label}
                </p>
                <p className="mt-1 text-xs text-[#5E605B] leading-relaxed">
                  {t.imageNote}
                </p>
                <div className="mt-2 flex items-center gap-5">
                  <button
                    type="button"
                    onClick={handleReplaceImage}
                    className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#1A1A18] border-b border-[#1A1A18] pb-0.5 hover:opacity-65 transition-opacity whitespace-nowrap cursor-pointer"
                  >
                    {t.replace}
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="min-h-[44px] inline-flex items-center text-xs text-[#6E706A] hover:text-[#B53D2C] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.remove}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Placement */}
        <div>
          <label
            htmlFor="tattoo-placement"
            className="block text-sm font-medium text-[#1A1A18]"
          >
            {t.q5Label}
          </label>
          <input
            ref={placementRef}
            id="tattoo-placement"
            type="text"
            value={placement}
            onChange={(e) => {
              setPlacement(e.target.value);
              if (errors.placement) {
                setErrors((prev) => ({ ...prev, placement: undefined }));
              }
            }}
            placeholder={t.q5Placeholder}
            aria-invalid={Boolean(errors.placement)}
            aria-describedby={errors.placement ? 'placement-error' : undefined}
            className="mt-2 w-full min-h-[46px] bg-transparent border-b border-[#1A1A18]/22 px-0 py-2.5 text-[15px] text-[#1A1A18] placeholder:text-[#8A8C86] focus:border-[#1A1A18] focus:outline-none transition-colors rounded-none"
          />
          {errors.placement && (
            <p id="placement-error" className="mt-1.5 text-xs text-[#B53D2C]">
              {t.q5Error}
            </p>
          )}
        </div>

        {/* Submission */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[50px] px-6 py-3 bg-[#1A1A18] text-[#F1F1EE] text-sm font-medium hover:bg-[#323430] active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
          >
            {t.submitBtn}
          </button>
        </div>

        {/* Awaiting Return State */}
        {phase === 'awaiting_return' && (
          <div
            ref={awaitingReturnRef}
            aria-live="polite"
            className="pt-4 border-t border-[#1A1A18]/12 space-y-3"
          >
            <p className="text-sm text-[#1A1A18] leading-relaxed">
              {referenceFile ? t.awaitingWithImg : t.awaitingNoImg}
            </p>
            <div className="flex items-center gap-6">
              <a
                href={preparedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#1A1A18] border-b border-[#1A1A18] pb-0.5 hover:opacity-65 transition-opacity whitespace-nowrap"
              >
                <span>{t.openWhatsApp}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setPhase('confirmed')}
                className="min-h-[44px] text-xs text-[#5E605B] hover:text-[#1A1A18] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.iveSentIt}
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}
