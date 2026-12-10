import { ReactNode } from 'react';

// переделать согласно задания 9 "Первоначальная загрузка
// страницы результатов поиска выполняется СЕРВЕРОМ"

// переделал, т.к. layout не получает searchParams по
// архитектурным причинам РЕАКТНЕКСТ

export default function PageIdLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
