import { basename } from 'path';

// провереряем NODE_ENV (прод или дев)
const isProd = process.env.NODE_ENV === 'production';

// репа на ГХ
const repoName = '/class-comp';

const nextConfig = {
  distDir: './dist',

  // basePath для прод или пустой для http://localhost:3000/
  basePath: isProd ? repoName : '',

  // тоже самое для ассестов, чтобы найти по адресу
  assetPrefix: isProd ? repoName : '',
};

export default nextConfig;
