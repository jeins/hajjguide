import localesID from '@/locales/id.json';
import localesEN from '@/locales/en.json';
import localesDE from '@/locales/de.json';

export type Locale = 'id' | 'en' | 'de';

type LocaleJson = { [key: string]: string };

const localeMap: Record<Locale, LocaleJson> = {
    id: localesID as LocaleJson,
    en: localesEN as LocaleJson,
    de: localesDE as LocaleJson,
};

export function t(
    key: string,
    locale: string = 'id',
    vars?: Record<string, string | number>,
) {
    const loc =
        locale === 'id' || locale === 'en' || locale === 'de' ? locale : 'id';
    let str = localeMap[loc][key] || localeMap['id'][key] || key;
    if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
            str = str.replace(`{${k}}`, String(v));
        });
    }
    return str;
}

export function getLocaleFromNavigator(): Locale {
    if (typeof window !== 'undefined') {
        const lang = navigator.language.split('-')[0];
        if (lang === 'en' || lang === 'de') return lang as Locale;
    }
    return 'id';
}

export function getCurrentLocaleFromUrl(): Locale {
    if (typeof window !== 'undefined') {
        // Try to parse locale from URL path: /id/... or /en/... or /de/...
        const path = window.location.pathname;
        const match = path.match(/^\/(id|en|de)(\/|$)/);
        if (match) {
            return match[1] as Locale;
        }
        // Fallback to browser language
        const lang = navigator.language.split('-')[0];
        if (lang === 'en' || lang === 'de') return lang as Locale;
    }
    return 'id';
}
