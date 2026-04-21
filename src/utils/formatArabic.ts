export function formatArabic(text: string) {
  return {
    text: text.trim(),
    dir: 'rtl' as const,
    lang: 'ar' as const,
    className: 'arabic-text',
  }
}
