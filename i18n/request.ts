// getRequestConfig - функция, которая загружает
// язык и словарь в next-intl
// вызывается авто при КАЖДОМ запросе. Return объект
// {locale - язык СЕЙЧАС и messages - словарь}
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const locale = 'en';

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
