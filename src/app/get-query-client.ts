// просто возвращаем новый QueryClient. На сервере будем создавать
// для каждого запросса HTTP (сессии). На клиенте как обычно

import { QueryClient } from '@tanstack/react-query';

export function getQueryClient() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Настройки сколько данные считаются свежими.
        // Берём из .env, как было раньше.
        staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
      },
    },
  });

  return queryClient;
}
