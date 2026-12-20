export type RegistrationType = 'customer' | 'merchant';

export const OWNER_WHATSAPP_NUMBER = '962797129537';
export const OWNER_WHATSAPP_BASE_URL = `https://wa.me/${OWNER_WHATSAPP_NUMBER}`;

export const HERO_CARD_IMAGE_URL = '/src/assets/images/love_stories_card_hero_1797772076701.jpg';

export const MERCHANT_TRADE_TYPES = [
  'متجر تجزئة',
  'سوبر ماركت',
  'مطعم ومقهى',
  'مصنع',
  'شركة تجارية',
  'مورد وتاجر جملة',
  'ملابس وأزياء',
  'إلكترونيات',
  'مستحضرات تجميل',
  'خدمات ومهن',
  'تجارة إلكترونية',
  'أخرى',
] as const;

export const COUNTRIES = [
  'الأردن',
  'المملكة العربية السعودية',
  'الإمارات العربية المتحدة',
  'الكويت',
  'قطر',
  'البحرين',
  'سلطنة عُمان',
  'فلسطين',
  'مصر',
  'لبنان',
  'سوريا',
  'العراق',
  'المغرب',
  'الجزائر',
  'تونس',
  'ليبيا',
  'السودان',
  'اليمن',
  'تركيا',
  'ألمانيا',
  'المملكة المتحدة',
  'الولايات المتحدة الأمريكية',
  'كندا',
  'فرنسا',
  'هولندا',
  'السويد',
  'النمسا',
  'إسبانيا',
  'إيطاليا',
  'ماليزيا',
  'دولة أخرى',
] as const;

export interface RegistrationFormData {
  type: RegistrationType | null;
  fullName: string;
  whatsapp: string;
  country: string;
  tradeType: string;
  otherTradeType: string;
}

export function buildWhatsAppMessage(data: RegistrationFormData): string {
  const fullName = data.fullName.trim();
  const whatsapp = data.whatsapp.trim();
  const country = data.country.trim();

  if (data.type === 'customer') {
    return [
      'طلب عضوية جديد ❤️',
      '',
      'LOVE STORIES CARD',
      '',
      'نوع التسجيل: عميل LOVE STORIES',
      '',
      `الاسم الكامل: ${fullName}`,
      '',
      `رقم الواتساب: ${whatsapp}`,
      '',
      `البلد: ${country}`,
      '',
      'الطلب: الحصول على بطاقة LOVE STORIES المجانية لمدة عام.',
      '',
      'يرجى مراجعة الطلب وإصدار بطاقة العضوية الإلكترونية وإرسالها للعميل.',
    ].join('\n');
  }

  const finalTradeType =
    data.tradeType === 'أخرى' ? data.otherTradeType.trim() : data.tradeType.trim();

  return [
    'طلب انضمام تاجر جديد 👑',
    '',
    'LOVE STORIES CARD',
    '',
    'نوع التسجيل: تاجر LOVE STORIES',
    '',
    `الاسم الكامل: ${fullName}`,
    '',
    `رقم الواتساب: ${whatsapp}`,
    '',
    `البلد: ${country}`,
    '',
    `نوع التجارة: ${finalTradeType}`,
    '',
    'الطلب: الانضمام إلى شبكة LOVE STORIES والاستفادة من الحملة والعروض التجارية.',
    '',
    'يرجى مراجعة الطلب والتواصل مع التاجر لاعتماد عضويته.',
  ].join('\n');
}

export function buildWhatsAppUrl(data: RegistrationFormData): string {
  const message = buildWhatsAppMessage(data);
  return `${OWNER_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
