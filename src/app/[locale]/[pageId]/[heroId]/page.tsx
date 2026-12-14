import { HeroData } from '../../../../components/heroData/heroData';
import Requests from '../../../../requests';
import { getQueryClient } from '../../../get-query-client';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';

// длобавил async т.к. префетч -асинхронный
export default async function Page({
  params,
}: {
  params: Promise<{ pageId: string; heroId: string }>;
}) {
  // params передаются самим next автоматически, асинхронно
  const { heroId, pageId } = await params;

  // временный queryClient на сервере. Нужен на
  // время HTTP-запроса
  const queryClient = getQueryClient();

  // префетч данных героя. Асинхроный!
  // queryKey — такой же!!! как в HeroData: ['heroData', heroId]
  // queryFn — такая же!!! функция, как в HeroData

  /*await queryClient.prefetchQuery({
    queryKey: ['heroData', heroId],
    queryFn: () => {
      if (!heroId) return null;
      return Requests.getHeroData(heroId);
    },
    staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
  });*/

  const heroData = await Requests.getHeroData(heroId);

  // HydrationBoundary - перекидывает данные query из сервера
  // в клиентский кэш с такмими же ключами
  // dehydrate - функция преобразует queryClient в нужный формат
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="flex items-center justify-center min-h-screen">
        <HeroData heroData={heroData} currentPage={pageId || '1'} />
      </div>
    </HydrationBoundary>
  );
}
