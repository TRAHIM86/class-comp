//Error Boundary в Next.js работает только на клиенте
'use client';

import { app } from '../styles/styles';

// компонет размещен в корне app. Автоматически ловит
// рендерные ошибки и работает как ErrorBoundary
export default function ErrorBoundary() {
  return (
    <div className={app}>
      SORRY!!! A simulated rendering error occurred. To remove this text, please
      submit a hero request
      <p>***** ErrorBoundary NEXT *****</p>
    </div>
  );
}
