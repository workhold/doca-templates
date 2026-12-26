export const locales = ['zh', 'en', 'zh-Hant', 'ja', 'fr', 'ko', 'es', 'ru'];
export const stem = locale => locale === 'zh' ? 'doca-templates' : 'doca-templates.' + locale;
