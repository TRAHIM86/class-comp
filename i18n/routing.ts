// настройки языкового роутинга. Здесь en/ru

// функция для описания настроек роутинга intl
import { defineRouting } from 'next-intl/routing';

export const routingIntl = defineRouting({
  // список поддерживаемых языков
  locales: ['en', 'ru'],

  // дефолтный язык
  defaultLocale: 'en',
});

// тип локали - только значение из кортежа (en или ru)
export type Locale = (typeof routingIntl.locales)[number];
