// провайдеры перенес в отдельный файл, т.к. выполнются
// только в браузере. Т.к. провайдеры QueryClient и
// ThemeProvider содержат хуки. Внутри передадим серверного чилда
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';
import { ThemeProvider } from '../store/ThemeContext';

export function Providers({ children }: { children: ReactNode }) {
  // Providers может иметь ререндер, чтобы не вычислять каждый раз
  // QueryClient, передаем кк функцию (вычислит только при 1 рендере)
  const [queryClient] = useState(() => new QueryClient());

  // обернуть наш корневой компонент в QueryClientProvider и в тему
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}
