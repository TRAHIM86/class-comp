'use client';

import { Btn } from '../../ui/btn';
import { useContext } from 'react';
import { ThemeContext } from '../../store/ThemeContext';

import { NavItem } from './navItem';

export const Navigation = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex gap-5">
      <NavItem href="/">HOME</NavItem>

      <NavItem href="/about">ABOUT</NavItem>

      <Btn
        btnText={theme === 'dark' ? 'ligth' : 'dark'}
        onClickFunc={() => toggleTheme()}
      />
    </nav>
  );
};
