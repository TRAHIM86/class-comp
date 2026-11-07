'use client';

import { Btn } from '../../ui/btn';
import { useContext } from 'react';
import { ThemeContext } from '../../store/ThemeContext';

import { NavItem } from './navItem';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';

export const Navigation = () => {
  // получить группу из словаря
  const t = useTranslations('Navigation');

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex items-center gap-5 p-2">
      <NavItem href="/">{t('home')}</NavItem>

      <NavItem href="/about">{t('about')}</NavItem>

      <Btn
        btnText={theme === 'dark' ? t('theme-light') : t('theme-dark')}
        onClickFunc={() => toggleTheme()}
      />
    </nav>
  );
};
