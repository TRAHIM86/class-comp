import { basename } from 'path';

// плагин next-intl. Для автоматической подгрузки
// переводов для серверных компонентов
import createNextIntlPlugin from 'next-intl/plugin';

// провереряем NODE_ENV (прод или дев)
const isProd = process.env.NODE_ENV === 'production';

// репа на ГХ
const repoName = '/class-comp';

const nextConfig = {
  //distDir: './dist',
  // basePath для прод или пустой для http://localhost:3000/
  //basePath: isProd ? repoName : '',
  // тоже самое для ассестов, чтобы найти по адресу
  //assetPrefix: isProd ? repoName : '',
};

// createNextIntlPlugin - функия обертка. Получает конфиг
// и возвращает новый конфиг, в котором есть поддержка next-intl
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
