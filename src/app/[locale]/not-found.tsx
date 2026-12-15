import { NavItem } from '@/src/components/navigation/navItem';
import { notFoundPage404 } from '../../styles/styles';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';

export default function NotFount404() {
  // получить группу из словаря
  const t = useTranslations('notFoundPage404');

  return (
    <div className={notFoundPage404}>
      <p>Sorry, error 404. The page does not exist.</p>
      <NavItem href="/">{t('home')}</NavItem>
    </div>
  );
}
