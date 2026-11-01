// getRequestConfig - функция, которая загружает
// язык и словарь в next-intl
// вызывается авто при КАЖДОМ запросе. Return объект
// {locale - язык СЕЙЧАС и messages - словарь}
import { getRequestConfig } from 'next-intl/server';

// настройки роутинга - список наших языков и дефолтный
import { routingIntl } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const isValid = requested === 'en' || requested === 'ru';

  const locale = isValid ? requested : routingIntl.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
