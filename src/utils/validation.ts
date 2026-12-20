import type {RegistrationFormData} from '../data/options';

export interface FormErrors {
  type?: string;
  fullName?: string;
  whatsapp?: string;
  country?: string;
  tradeType?: string;
  otherTradeType?: string;
}

export function validateWhatsAppNumber(raw: string): string | undefined {
  const value = raw.trim();
  if (!value) {
    return 'يرجى إدخال رقم الواتساب مع رمز الدولة.';
  }

  // Allow leading + or 00, digits, spaces, hyphens, and parentheses only.
  if (!/^[+\d\s\-()]+$/.test(value)) {
    return 'يرجى إدخال أرقام فقط مع رمز الدولة (مثال: +962791234567).';
  }

  const hasPlus = value.startsWith('+');
  const hasDoubleZero = value.startsWith('00');

  if (!hasPlus && !hasDoubleZero) {
    return 'يرجى كتابة رمز الدولة في بداية الرقم (مثال: +962 أو 00962).';
  }

  // Ensure '+' appears only at the very start
  if (value.indexOf('+', 1) !== -1) {
    return 'صيغة رقم الواتساب غير صحيحة، تأكد من وضع علامة + في البداية فقط.';
  }

  const normalized = hasPlus ? value.slice(1) : value.slice(2);
  const digits = normalized.replace(/\D/g, '');

  if (digits.startsWith('0')) {
    return 'رمز الدولة لا يبدأ بصفر بعد علامة + أو 00 (مثال: +962791234567).';
  }

  if (digits.length < 9 || digits.length > 15) {
    return 'يرجى إدخال رقم واتساب صحيح وكامل مع رمز الدولة.';
  }

  return undefined;
}

export function validateForm(data: RegistrationFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.type) {
    errors.type = 'يرجى اختيار نوع التسجيل أولاً (عميل أو تاجر LOVE STORIES).';
  }

  const name = data.fullName.trim();
  if (!name) {
    errors.fullName = 'يرجى إدخال الاسم الكامل.';
  } else if (name.length < 2) {
    errors.fullName = 'يرجى إدخال الاسم الكامل بشكل صحيح.';
  }

  const whatsappError = validateWhatsAppNumber(data.whatsapp);
  if (whatsappError) {
    errors.whatsapp = whatsappError;
  }

  if (!data.country.trim()) {
    errors.country = 'يرجى اختيار البلد.';
  }

  if (data.type === 'merchant') {
    if (!data.tradeType.trim()) {
      errors.tradeType = 'يرجى اختيار نوع التجارة.';
    } else if (data.tradeType === 'أخرى') {
      const other = data.otherTradeType.trim();
      if (!other) {
        errors.otherTradeType = 'يرجى كتابة نوع التجارة.';
      } else if (other.length < 2) {
        errors.otherTradeType = 'يرجى توضيح نوع التجارة بشكل صحيح.';
      }
    }
  }

  return errors;
}

export function isFormValid(data: RegistrationFormData): boolean {
  return Object.keys(validateForm(data)).length === 0;
}
