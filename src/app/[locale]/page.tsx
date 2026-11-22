// нужна обертка для MainPage. Т.к. MainPage - динамический
// Suspense - покажет что-то (или пусто) пока идет загрузка,
// т.к. next не может генерировать компонент, который
// зависит от УРЛ. Сборка упадет с ошибкой!
import { Suspense } from 'react';
import { MainPage } from '../../views/mainPage';

//
import { setRequestLocale } from 'next-intl/server';

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <Suspense>
      <MainPage />
    </Suspense>
  );
}
