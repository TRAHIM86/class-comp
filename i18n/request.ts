// getRequestConfig - функция, которая загружает
// язык и словарь в next-intl
import { getRequestConfig } from 'next-intl/server';

// вызывается авто при КАЖДОМ запросе. Return объект
// {locale - язык СЕЙЧАС и messages - словарь}
export default getRequestConfig(async () => {
  const locale = 'en';

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
