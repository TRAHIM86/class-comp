import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { app } from '../styles/styles';
import '../styles/index.css';
import '../styles/fonts.css';

import { Providers } from './providers';
//import { Navigation } from '../components/navigation/navigation';

// зарезервированная переменная metadata. Next автоматически формирует
// <head> с тегами внутри и применяет на каждой странице
export const metadata: Metadata = {
  title: 'Class comp',
  description: 'App on nextJS',
};

// корневой файл в nextJS
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <div className={app}>{children}</div>
    </Providers>
  );
}
