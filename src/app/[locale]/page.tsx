// нужна обертка для MainPage. Т.к. MainPage - динамический
// Suspense - покажет что-то (или пусто) пока идет загрузка,
// т.к. next не может генерировать компонент, который
// зависит от УРЛ. Сборка упадет с ошибкой!
//import { Suspense } from 'react';
//import { MainPage } from '../../views/mainPage';
import PageId from './[pageId]/page';

// setRequestLocale - останавливает чтение заголовков. При их
// компонент автоматом динамический. Не читаем заголовки, а
// использем конкретный locale.
import { setRequestLocale } from 'next-intl/server';

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; heroId?: string; page?: string }>;
}) {
  const { locale } = await params;

  // не читаем заголовки, а читаем конкретную locale
  setRequestLocale(locale);

  return (
    <PageId
      params={Promise.resolve({ pageId: '1' })}
      searchParams={searchParams}
    />
  );
}
