/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
  Check,
  Crown,
  ExternalLink,
  Heart,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  COUNTRIES,
  HERO_CARD_IMAGE_URL,
  MERCHANT_TRADE_TYPES,
  buildWhatsAppUrl,
  type RegistrationFormData,
  type RegistrationType,
} from './data/options';
import {isFormValid, validateForm, type FormErrors} from './utils/validation';

const INITIAL_FORM: RegistrationFormData = {
  type: null,
  fullName: '',
  whatsapp: '',
  country: '',
  tradeType: '',
  otherTradeType: '',
};

type TouchedFields = Partial<Record<keyof RegistrationFormData, boolean>>;

export default function App() {
  const [formData, setFormData] = useState<RegistrationFormData>(INITIAL_FORM);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const whatsappRef = useRef<HTMLInputElement | null>(null);
  const countryRef = useRef<HTMLSelectElement | null>(null);
  const tradeTypeRef = useRef<HTMLSelectElement | null>(null);
  const otherTradeTypeRef = useRef<HTMLInputElement | null>(null);
  const typeSectionRef = useRef<HTMLDivElement | null>(null);

  const allErrors = useMemo(() => validateForm(formData), [formData]);
  const valid = useMemo(() => isFormValid(formData), [formData]);

  const getFieldError = (field: keyof FormErrors): string | undefined => {
    if (submitAttempted || touched[field]) {
      return allErrors[field];
    }
    return undefined;
  };

  const handleSelectType = (type: RegistrationType) => {
    setFormData((prev) => ({
      ...prev,
      type,
      tradeType: type === 'customer' ? '' : prev.tradeType,
      otherTradeType: type === 'customer' ? '' : prev.otherTradeType,
    }));
    setSubmittedUrl(null);
    setSubmitAttempted(false);
    setTouched((prev) => ({...prev, type: true}));

    window.setTimeout(() => {
      formSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
    }, 60);
  };

  const handleFieldChange = (field: keyof RegistrationFormData, value: string) => {
    setFormData((prev) => {
      const next: RegistrationFormData = {...prev, [field]: value};
      if (field === 'tradeType' && value !== 'أخرى') {
        next.otherTradeType = '';
      }
      return next;
    });
  };

  const handleBlur = (field: keyof RegistrationFormData) => {
    setTouched((prev) => ({...prev, [field]: true}));
  };

  const focusFirstError = (errors: FormErrors) => {
    if (errors.type) {
      typeSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
      return;
    }
    if (errors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (errors.whatsapp) {
      whatsappRef.current?.focus();
      return;
    }
    if (errors.country) {
      countryRef.current?.focus();
      return;
    }
    if (errors.tradeType) {
      tradeTypeRef.current?.focus();
      return;
    }
    if (errors.otherTradeType) {
      otherTradeTypeRef.current?.focus();
    }
  };

  const openWhatsApp = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      focusFirstError(errors);
      return;
    }

    const url = buildWhatsAppUrl(formData);
    setSubmittedUrl(url);
    openWhatsApp(url);

    window.setTimeout(() => {
      formSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 60);
  };

  const handleEditData = () => {
    setSubmittedUrl(null);
  };

  const handleResetAll = () => {
    setFormData(INITIAL_FORM);
    setTouched({});
    setSubmitAttempted(false);
    setSubmittedUrl(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const fullNameError = getFieldError('fullName');
  const whatsappError = getFieldError('whatsapp');
  const countryError = getFieldError('country');
  const tradeTypeError = getFieldError('tradeType');
  const otherTradeTypeError = getFieldError('otherTradeType');
  const typeError = submitAttempted ? allErrors.type : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#060607] text-[#F4EFE6]">
      {/* Minimal Luxury Header */}
      <header className="w-full border-b border-[#D4AF37]/15 bg-[#060607]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-center sm:justify-between px-5 sm:px-8 h-16 sm:h-[72px]">
          <a
            href="#top"
            dir="ltr"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded"
            aria-label="LOVE STORIES CARD"
          >
            <Heart
              className="h-5 w-5 text-[#C41E3A] fill-[#C41E3A] drop-shadow-[0_0_10px_rgba(196,30,58,0.55)]"
              aria-hidden="true"
            />
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-gold-metallic">
              LOVE STORIES
            </span>
          </a>
          <span
            dir="ltr"
            className="hidden sm:inline-block text-xs tracking-[0.26em] text-[#A89F91] whitespace-nowrap shrink-0"
          >
            CARD
          </span>
        </div>
      </header>

      <main id="top" className="flex-1 w-full">
        {/* Hero Proposition */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Exact Main Headline */}
            <div className="lg:col-span-7 text-center lg:text-right">
              <div
                dir="ltr"
                className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#D4AF37]/85"
              >
                <Heart className="h-3.5 w-3.5 text-[#C41E3A] fill-[#C41E3A]" aria-hidden="true" />
                <span>LOVE STORIES CARD</span>
              </div>

              <h1
                className="font-display font-bold leading-[1.45] sm:leading-[1.4] text-gold-metallic"
                style={{
                  fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)',
                  textWrap: 'balance',
                }}
              >
                اطلب بطاقة{' '}
                <span dir="ltr" className="inline-block whitespace-nowrap">
                  LOVE STORIES
                </span>{' '}
                <span className="inline-block border-b-2 border-[#D4AF37] pb-0.5 text-[#FCEBB6] drop-shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                  مجانا لمدة عام
                </span>{' '}
                واحصل على عروض مخصصة فقط لحملة البطاقة
              </h1>

              <div className="mt-6 h-px w-24 bg-gradient-to-l from-[#D4AF37]/70 via-[#C41E3A]/45 to-transparent mx-auto lg:mx-0" />
            </div>

            {/* Luxury Obsidian & Gold Card Visual (No QR code, no text) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0C0C0E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                {!imageError ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={HERO_CARD_IMAGE_URL}
                      alt="بطاقة LOVE STORIES CARD الفاخرة باللون الأسود والذهبي"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060607]/55 via-transparent to-[#060607]/20"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/9] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] via-[#0B0B0D] to-[#060607] p-6">
                    <div className="h-full w-full rounded-xl border border-[#D4AF37]/45 flex flex-col items-center justify-center gap-3">
                      <Heart
                        className="h-8 w-8 text-[#D4AF37] fill-[#C41E3A]/85"
                        aria-hidden="true"
                      />
                      <span
                        dir="ltr"
                        className="font-display text-lg tracking-[0.22em] text-gold-metallic"
                      >
                        LOVE STORIES
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Registration Experience */}
        <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-16 sm:pb-24">
          <div
            ref={typeSectionRef}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#0D0D10]/95 p-5 sm:p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)]"
          >
            {/* Step 1: Registration Type Selection */}
            <div className="mb-7">
              <h2 className="text-base sm:text-lg font-semibold text-[#F4EFE6] mb-1.5">
                اختر نوع التسجيل
              </h2>
              <p className="text-sm text-[#A89F91] mb-5">
                حدّد الفئة المناسبة لإظهار نموذج التسجيل الخاص بك.
              </p>

              <div
                role="radiogroup"
                aria-label="نوع التسجيل"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {/* Customer Choice */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={formData.type === 'customer'}
                  onClick={() => handleSelectType('customer')}
                  className={`group relative flex items-center justify-between gap-4 rounded-xl border px-5 py-5 text-right transition-all duration-200 cursor-pointer min-h-[76px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    formData.type === 'customer'
                      ? 'border-[#D4AF37] bg-gradient-to-l from-[#D4AF37]/16 via-[#C41E3A]/8 to-[#121216] shadow-[0_0_28px_-12px_rgba(212,175,55,0.55)]'
                      : 'border-[#D4AF37]/22 bg-[#111115] hover:border-[#D4AF37]/55 hover:bg-[#15151A]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        formData.type === 'customer'
                          ? 'border-[#C41E3A]/70 bg-[#C41E3A]/18'
                          : 'border-[#D4AF37]/25 bg-[#0A0A0C]'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="text-xl leading-none">❤️</span>
                    </span>
                    <span className="text-base font-semibold text-[#F4EFE6] truncate">
                      عميل LOVE STORIES
                    </span>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      formData.type === 'customer'
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#060607]'
                        : 'border-[#D4AF37]/35 bg-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    {formData.type === 'customer' && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                </button>

                {/* Merchant Choice */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={formData.type === 'merchant'}
                  onClick={() => handleSelectType('merchant')}
                  className={`group relative flex items-center justify-between gap-4 rounded-xl border px-5 py-5 text-right transition-all duration-200 cursor-pointer min-h-[76px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    formData.type === 'merchant'
                      ? 'border-[#D4AF37] bg-gradient-to-l from-[#D4AF37]/18 to-[#121216] shadow-[0_0_28px_-12px_rgba(212,175,55,0.55)]'
                      : 'border-[#D4AF37]/22 bg-[#111115] hover:border-[#D4AF37]/55 hover:bg-[#15151A]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        formData.type === 'merchant'
                          ? 'border-[#D4AF37]/80 bg-[#D4AF37]/18'
                          : 'border-[#D4AF37]/25 bg-[#0A0A0C]'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="text-xl leading-none">👑</span>
                    </span>
                    <span className="text-base font-semibold text-[#F4EFE6] truncate">
                      تاجر LOVE STORIES
                    </span>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      formData.type === 'merchant'
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#060607]'
                        : 'border-[#D4AF37]/35 bg-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    {formData.type === 'merchant' && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                </button>
              </div>

              {typeError && (
                <p
                  role="alert"
                  className="mt-3 flex items-center gap-2 text-sm text-[#FF7B8E]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{typeError}</span>
                </p>
              )}
            </div>

            {/* Step 2: Form or Confirmation */}
            <div ref={formSectionRef}>
              {submittedUrl ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="animate-fade-in-up border-t border-[#D4AF37]/20 pt-7 text-center"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/12">
                    <Heart
                      className="h-7 w-7 text-[#C41E3A] fill-[#C41E3A]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mx-auto max-w-lg space-y-4 text-base sm:text-lg leading-relaxed text-[#F4EFE6]">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-gold-metallic">
                      شكراً لك ❤️
                    </p>
                    <p className="font-medium text-[#FCEBB6]">
                      تم تجهيز طلب التسجيل الخاص بك.
                    </p>
                    <p className="text-[#E6DEC8]">
                      يرجى الضغط على زر إرسال داخل واتساب لإتمام تقديم الطلب.
                    </p>
                    <p className="text-sm sm:text-base text-[#A89F91]">
                      سيتم مراجعة بياناتك وإصدار بطاقة LOVE STORIES QR الخاصة بك وإرسالها إليك بعد اعتماد العضوية.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-luxury inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-base font-bold transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DA8B]"
                    >
                      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>فتح واتساب لإرسال الطلب</span>
                      <ExternalLink className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
                    <button
                      type="button"
                      onClick={handleEditData}
                      className="text-[#D4AF37] hover:text-[#FCEBB6] underline underline-offset-4 transition-colors cursor-pointer py-1"
                    >
                      تعديل البيانات
                    </button>
                    <span className="text-[#D4AF37]/30" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="inline-flex items-center gap-1.5 text-[#A89F91] hover:text-[#F4EFE6] transition-colors cursor-pointer py-1"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>تسجيل طلب جديد</span>
                    </button>
                  </div>
                </div>
              ) : formData.type ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="animate-fade-in-up border-t border-[#D4AF37]/20 pt-7 space-y-5"
                >
                  <div className="flex items-center gap-2.5 pb-1">
                    {formData.type === 'customer' ? (
                      <Heart
                        className="h-4 w-4 text-[#C41E3A] fill-[#C41E3A] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Crown
                        className="h-4 w-4 text-[#D4AF37] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="text-base font-semibold text-[#FCEBB6]">
                      {formData.type === 'customer'
                        ? 'بيانات تسجيل عميل LOVE STORIES'
                        : 'بيانات تسجيل تاجر LOVE STORIES'}
                    </h3>
                  </div>

                  {/* Field 1: Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-medium text-[#E8E0D2]"
                    >
                      الاسم الكامل <span className="text-[#C41E3A]">*</span>
                    </label>
                    <input
                      ref={fullNameRef}
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      placeholder="أدخل اسمك الكامل"
                      aria-invalid={Boolean(fullNameError)}
                      aria-describedby={fullNameError ? 'fullName-error' : undefined}
                      className={`w-full rounded-xl border bg-[#09090B] px-4 py-3.5 text-base text-[#F4EFE6] placeholder:text-[#6E675C] transition-colors focus:outline-none focus:ring-2 ${
                        fullNameError
                          ? 'border-[#C41E3A] focus:border-[#E0435B] focus:ring-[#C41E3A]/30'
                          : 'border-[#D4AF37]/28 hover:border-[#D4AF37]/48 focus:border-[#D4AF37] focus:ring-[#D4AF37]/25'
                      }`}
                    />
                    {fullNameError && (
                      <p
                        id="fullName-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-sm text-[#FF7B8E]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{fullNameError}</span>
                      </p>
                    )}
                  </div>

                  {/* Field 2: WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="mb-2 block text-sm font-medium text-[#E8E0D2]"
                    >
                      رقم الواتساب <span className="text-[#C41E3A]">*</span>
                    </label>
                    <input
                      ref={whatsappRef}
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                      onBlur={() => handleBlur('whatsapp')}
                      placeholder="+962 79 123 4567"
                      aria-invalid={Boolean(whatsappError)}
                      aria-describedby={
                        whatsappError ? 'whatsapp-error whatsapp-hint' : 'whatsapp-hint'
                      }
                      className={`w-full rounded-xl border bg-[#09090B] px-4 py-3.5 text-right text-base text-[#F4EFE6] tabular-nums placeholder:text-[#6E675C] transition-colors focus:outline-none focus:ring-2 ${
                        whatsappError
                          ? 'border-[#C41E3A] focus:border-[#E0435B] focus:ring-[#C41E3A]/30'
                          : 'border-[#D4AF37]/28 hover:border-[#D4AF37]/48 focus:border-[#D4AF37] focus:ring-[#D4AF37]/25'
                      }`}
                    />
                    <p id="whatsapp-hint" className="mt-1.5 text-xs text-[#9C9385]">
                      يرجى إدخال الرقم مع رمز الدولة (مثال:{' '}
                      <span dir="ltr" className="inline-block">
                        +962
                      </span>{' '}
                      أو{' '}
                      <span dir="ltr" className="inline-block">
                        00962
                      </span>
                      ).
                    </p>
                    {whatsappError && (
                      <p
                        id="whatsapp-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-sm text-[#FF7B8E]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{whatsappError}</span>
                      </p>
                    )}
                  </div>

                  {/* Field 3: Country */}
                  <div>
                    <label
                      htmlFor="country"
                      className="mb-2 block text-sm font-medium text-[#E8E0D2]"
                    >
                      البلد <span className="text-[#C41E3A]">*</span>
                    </label>
                    <select
                      ref={countryRef}
                      id="country"
                      name="country"
                      required
                      value={formData.country}
                      onChange={(e) => handleFieldChange('country', e.target.value)}
                      onBlur={() => handleBlur('country')}
                      aria-invalid={Boolean(countryError)}
                      aria-describedby={countryError ? 'country-error' : undefined}
                      className={`luxury-select w-full rounded-xl border bg-[#09090B] py-3.5 pr-4 pl-10 text-base transition-colors focus:outline-none focus:ring-2 cursor-pointer ${
                        formData.country ? 'text-[#F4EFE6]' : 'text-[#8C8375]'
                      } ${
                        countryError
                          ? 'border-[#C41E3A] focus:border-[#E0435B] focus:ring-[#C41E3A]/30'
                          : 'border-[#D4AF37]/28 hover:border-[#D4AF37]/48 focus:border-[#D4AF37] focus:ring-[#D4AF37]/25'
                      }`}
                    >
                      <option value="">اختر البلد</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {countryError && (
                      <p
                        id="country-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-sm text-[#FF7B8E]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{countryError}</span>
                      </p>
                    )}
                  </div>

                  {/* Field 4 (Merchant Only): Trade Type */}
                  {formData.type === 'merchant' && (
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="tradeType"
                          className="mb-2 block text-sm font-medium text-[#E8E0D2]"
                        >
                          نوع التجارة <span className="text-[#C41E3A]">*</span>
                        </label>
                        <select
                          ref={tradeTypeRef}
                          id="tradeType"
                          name="tradeType"
                          required
                          value={formData.tradeType}
                          onChange={(e) => handleFieldChange('tradeType', e.target.value)}
                          onBlur={() => handleBlur('tradeType')}
                          aria-invalid={Boolean(tradeTypeError)}
                          aria-describedby={tradeTypeError ? 'tradeType-error' : undefined}
                          className={`luxury-select w-full rounded-xl border bg-[#09090B] py-3.5 pr-4 pl-10 text-base transition-colors focus:outline-none focus:ring-2 cursor-pointer ${
                            formData.tradeType ? 'text-[#F4EFE6]' : 'text-[#8C8375]'
                          } ${
                            tradeTypeError
                              ? 'border-[#C41E3A] focus:border-[#E0435B] focus:ring-[#C41E3A]/30'
                              : 'border-[#D4AF37]/28 hover:border-[#D4AF37]/48 focus:border-[#D4AF37] focus:ring-[#D4AF37]/25'
                          }`}
                        >
                          <option value="">اختر نوع التجارة</option>
                          {MERCHANT_TRADE_TYPES.map((trade) => (
                            <option key={trade} value={trade}>
                              {trade}
                            </option>
                          ))}
                        </select>
                        {tradeTypeError && (
                          <p
                            id="tradeType-error"
                            role="alert"
                            className="mt-2 flex items-center gap-1.5 text-sm text-[#FF7B8E]"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{tradeTypeError}</span>
                          </p>
                        )}
                      </div>

                      {formData.tradeType === 'أخرى' && (
                        <div className="animate-fade-in-up">
                          <label
                            htmlFor="otherTradeType"
                            className="mb-2 block text-sm font-medium text-[#E8E0D2]"
                          >
                            حدد نوع التجارة <span className="text-[#C41E3A]">*</span>
                          </label>
                          <input
                            ref={otherTradeTypeRef}
                            id="otherTradeType"
                            name="otherTradeType"
                            type="text"
                            required
                            value={formData.otherTradeType}
                            onChange={(e) =>
                              handleFieldChange('otherTradeType', e.target.value)
                            }
                            onBlur={() => handleBlur('otherTradeType')}
                            placeholder="اكتب نوع تجارتك هنا"
                            aria-invalid={Boolean(otherTradeTypeError)}
                            aria-describedby={
                              otherTradeTypeError ? 'otherTradeType-error' : undefined
                            }
                            className={`w-full rounded-xl border bg-[#09090B] px-4 py-3.5 text-base text-[#F4EFE6] placeholder:text-[#6E675C] transition-colors focus:outline-none focus:ring-2 ${
                              otherTradeTypeError
                                ? 'border-[#C41E3A] focus:border-[#E0435B] focus:ring-[#C41E3A]/30'
                                : 'border-[#D4AF37]/28 hover:border-[#D4AF37]/48 focus:border-[#D4AF37] focus:ring-[#D4AF37]/25'
                            }`}
                          />
                          {otherTradeTypeError && (
                            <p
                              id="otherTradeType-error"
                              role="alert"
                              className="mt-2 flex items-center gap-1.5 text-sm text-[#FF7B8E]"
                            >
                              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{otherTradeTypeError}</span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Submit Action */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className={`w-full inline-flex items-center justify-center gap-3 rounded-xl px-6 py-4 text-base sm:text-lg font-bold transition-all duration-200 cursor-pointer min-h-[58px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DA8B] ${
                        valid
                          ? 'btn-gold-luxury'
                          : 'border border-[#D4AF37]/35 bg-[#151412] text-[#C8B06B] hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">إرسال طلب التسجيل عبر واتساب</span>
                    </button>
                    {!valid && (
                      <p className="mt-2.5 text-center text-xs text-[#9C9385]">
                        أكمل جميع الحقول الإلزامية بشكل صحيح لتفعيل الإرسال عبر واتساب.
                      </p>
                    )}
                  </div>
                </form>
              ) : (
                <div className="border-t border-[#D4AF37]/15 pt-6 text-center">
                  <p className="text-sm text-[#A89F91]">
                    يرجى اختيار «عميل LOVE STORIES» أو «تاجر LOVE STORIES» للمتابعة.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="border-t border-[#D4AF37]/15 bg-[#060607]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8C8375]">
          <div dir="ltr" className="inline-flex items-center gap-2 tracking-[0.2em]">
            <Heart className="h-3.5 w-3.5 text-[#C41E3A] fill-[#C41E3A]" aria-hidden="true" />
            <span className="text-[#D4AF37]/85">LOVE STORIES CARD</span>
          </div>
          <span>جميع الحقوق محفوظة © {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
