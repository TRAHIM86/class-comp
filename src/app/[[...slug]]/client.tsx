// компонент работает в браузере
'use client';

import dynamic from 'next/dynamic';

// спец функция next для динамической загрузки. App не подключится сразу,
// а грузится только в браузере, когда понадобиться. Т.к. App содержит
// браузерные штуки (window.location) - то на сервере упадет с ошшибкой
const App = dynamic(() => import('../../App'), { ssr: false });

// возвращает динамически App
export function Clientonly() {
  return <App />;
}
