// настройки языкового роутинга. Здесь en/ru

// функция для описания настроек роутинга intl
import { defineRouting } from 'next-intl/routing';

export const routingIntl = defineRouting({
  // список поддерживаемых языков
  locales: ['en', 'ru'],

  // дефолтный язык
  defaultLocale: 'en',
});
