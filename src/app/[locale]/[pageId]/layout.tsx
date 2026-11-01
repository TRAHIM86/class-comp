import { ReactNode } from 'react';
import { MainPage } from '../../../views/mainPage';

export default function PageIdLayout({ children }: { children: ReactNode }) {
  return <MainPage>{children}</MainPage>;
}
