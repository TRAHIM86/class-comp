// нужна обертка для MainPage. Т.к. MainPage - динамический
// Suspense - покажет что-то (или пусто) пока идет загрузка,
// т.к. next не может генерировать компонент, который
// зависит от УРЛ. Сборка упадет с ошибкой!
import { Suspense } from 'react';
import { MainPage } from '../../views/mainPage';

// setRequestLocale - останавливает чтение заголовков. При их
// компонент автоматом динамический. Не читаем заголовки, а
// использем конкретный locale.
import { setRequestLocale } from 'next-intl/server';

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // не читаем заголовки, а читаем конкретную locale
  setRequestLocale(locale);

  return (
    <Suspense>
      <MainPage />
    </Suspense>
  );
}
