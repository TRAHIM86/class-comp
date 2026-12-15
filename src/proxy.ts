//

//
import createMiddleware from 'next-intl/middleware';

//
import { routingIntl } from '../i18n/routing';

//
export default createMiddleware(routingIntl);

//
export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
