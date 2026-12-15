'use client';

import { Btn } from '../../ui/btn';
import { useContext, useEffect } from 'react';
import { ThemeContext } from '../../store/ThemeContext';

import { NavItem } from './navItem';

// библиотечный хук для переводов с использ локали
import { useLocale, useTranslations } from 'next-intl';

// импорт хуков. useRouter - для перехода (router.replace)
// usePathname - возрат тек пути БЕЗ языка (локали)
import { useRouter, usePathname } from '@/i18n/navigation';
import { navLinkBtn } from '@/src/styles/styles';

// возможные языки
const LANGS = { en: 'EN', ru: 'RU' };

export const Navigation = () => {
  // получить группу из словаря
  const t = useTranslations('Navigation');

  // получить текущую локаль
  const locale = useLocale();

  // роут для перехода
  const router = useRouter();

  // текущий путь БЕЗ локали
  const patname = usePathname();

  const { theme, toggleTheme } = useContext(ThemeContext);

  // после сменыы языка заново
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [locale, theme]);

  return (
    <nav className="top-0 flex items-center gap-5 p-2">
      <NavItem href="/">{t('home')}</NavItem>

      <NavItem href="/about">{t('about')}</NavItem>

      <div className={navLinkBtn}>
        <Btn
          btnText={theme === 'dark' ? t('theme-light') : t('theme-dark')}
          onClickFunc={() => toggleTheme()}
        />
      </div>

      <div className={navLinkBtn}>
        <Btn
          btnText={locale === 'en' ? LANGS.ru : LANGS.en}
          onClickFunc={() => {
            router.replace(patname, { locale: locale === 'en' ? 'ru' : 'en' });
          }}
        />
      </div>
    </nav>
  );
};
