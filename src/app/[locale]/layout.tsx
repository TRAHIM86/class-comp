// NextIntlClientProvider - провайдер, кот дает доступ
// к переводу клиентским компонентам
import { NextIntlClientProvider } from 'next-intl';

// функция библ загружает словарь текущего языка (создан нами отдельно)
import { getMessages, setRequestLocale } from 'next-intl/server';

// показать 404 если язык не валидный (из нашего спискаы)
import { notFound } from 'next/navigation';

// наша настройка роутинга (импорт языков)
import { routingIntl } from '@/i18n/routing';
import { Navigation } from '@/src/components/navigation/navigation';
import { app } from '@/src/styles/styles';

// получить список языков. generateStateParams - зарезервированне
// название - запускается автоматом. может лежать ТОЛЬКО в
// layout.tsx или в page.tsx. В других некст не запустит!!
export function generateStaticParams() {
  return routingIntl.locales.map((locale) => ({ locale }));
}

// компонент локали для языка
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  //
  const { locale } = await params;

  setRequestLocale(locale);

  // проверяем есть ли язык из урла в нашем списке
  // Приведи locales к string[] через Array.from
  if (Array.from<string>(routingIntl.locales).indexOf(locale) === -1) {
    notFound();
  }

  // если есть - получить словарь
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className={app}>
            <Navigation />
            <div className="flex-1 flex justify-center items-center w-full">
              {children}
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
