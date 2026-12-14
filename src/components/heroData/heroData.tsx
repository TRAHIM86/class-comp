// СЕРВЕРНЫЙ
// полностью переписан согласно таска 9.2. Сделан серверным
// разное поведение согласно патерна:
// 1 - при вводу в УРЛ .../1/5 - откроект ОТДЕЛЬНО страницу о герое 5
// 2 - при клике в списке по имени - покажет РЯДЛОМ со списком инфу о герое 5

//'use client';

//import { useNavigate, useParams } from 'react-router-dom';
//import { useRouter, useParams, useSearchParams } from 'next/navigation';
//import Requests from '../../requests';
//import { Loading } from '../loading/loading';
//import { ErrorBoundary } from '../error/errorBoundary';
import { Btn } from '../../ui/btn';
import { ErrorResponse } from '../error/errorResponse';
//import { useQuery } from '@tanstack/react-query';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';
import { Hero } from '@/src/types';
import { Link } from '@/i18n/navigation';
import { UpdateHeroData } from './updateHeroData';

export const HeroData = ({
  heroData,
  currentPage,
  searchStr,
}: {
  heroData: Hero | null;
  currentPage?: string;
  searchStr?: string;
}) => {
  // в параметрах вернется объек с полем "heroId"
  //const params = useParams<{ pageId: string; heroId: string }>();
  //const currentPage = params.pageId || 1;
  //const navigate = useRouter();
  //const heroId = params.heroId || undefined;
  //const searchParams = useSearchParams();
  //const searchStr = searchParams.get('search') || '';

  const t = useTranslations('HeroData');

  // вытащитть id героя для refetch
  const heroId = heroData?.url.split('/').filter(Boolean).pop() || '';

  /*const {
    data: heroData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['heroData', heroId],
    queryFn: () => {
      if (!heroId) return null;
      return Requests.getHeroData(heroId);
    },
    staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
  });

  if (error) return <div>Sorry some error: {error.message}</div>;*/

  // принудительное обновление героев
  /*async function updateHeroData() {
    console.log('updating heroData');
    await refetch();
    console.log('updated');
  }*/

  /*function updateHeroData() {
    console.log('Test');
  }*/

  return (
    <div className="flex items-center flex-1 border-1 border-gray-300">
      {!heroData ? (
        <ErrorResponse />
      ) : (
        <div>
          <div className="flex flex-col px-5 w-full gap-1">
            <div className="text-xl">Name : {heroData?.name}</div>
            <div className="text-xl">Gender : {heroData?.gender}</div>
            <div className="text-xl">Birth year : {heroData?.birth_year}</div>
            <div className="text-xl">Height : {heroData?.height}</div>
            <Link
              href={{
                pathname: `/${currentPage}`,
                query: searchStr ? { search: searchStr } : undefined,
              }}
            >
              <Btn btnText={t('hideHero')} disabled={false} />
            </Link>
            <Btn btnText={t('updateHero')} disabled={false} />
            <UpdateHeroData heroId={heroId} />
          </div>
        </div>
      )}
    </div>
  );
};
