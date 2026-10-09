import { ReactNode } from 'react';
import type { Metadata } from 'next';

// зарезервированная переменная metadata. Next автоматически формирует
// <head> с тегами внутри и применяет на каждой странице
export const metadata: Metadata = {
  title: 'Class comp',
  description: 'App on nextJS',
};

// корневой файл в nextJS
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
