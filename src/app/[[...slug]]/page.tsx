// глоб стили
import '../../styles/index.css';
import '../../styles/fonts.css';

// зарезервированная имя - генерирует URL при сборке
export function geherateStaticParams() {
  return [{ slug: [''] }];
}

export default function Page() {
  return '...';
}
