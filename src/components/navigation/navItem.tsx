//import { usePathname } from 'next/navigation';
import type { LinkType } from '../../types';
import { Link, usePathname } from '@/i18n/navigation';

// т.к. перешли с роута на next, то убрал в навигации navLink,
// теперь просто link. Для стиля подсветкт активного линка
// используем usePathname() - возврат строки с текущим URL
// без домена и без параметров
export function NavItem({ href, children }: LinkType) {
  const pathName = usePathname();

  const activeLink =
    href === '/' ? pathName === '/' : pathName?.startsWith(href);

  return (
    <Link href={href} className={activeLink ? 'font-bold' : ''}>
      {children}
    </Link>
  );
}
