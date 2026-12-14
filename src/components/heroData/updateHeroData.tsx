// спец созданный клиентский комп, чтобы сохранить
// refetch - из useQuery. Возможно и не обязателен, но
// по заданиям раньше нужен был refetch. Решил оставить
'use client';

import Requests from '@/src/requests';
import { Btn } from '@/src/ui/btn';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

// здесь юзаем только refetch - сугубо для показа как работает
export const UpdateHeroData = ({ heroId }: { heroId: string }) => {
  const t = useTranslations('HeroData');

  const {
    //data: heroData,
    //isLoading,
    //error,
    refetch,
  } = useQuery({
    queryKey: ['heroData', heroId],
    queryFn: () => {
      if (!heroId) return null;
      return Requests.getHeroData(heroId);
    },
    staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
  });

  async function updateHeroData() {
    console.log('updating heroData');
    await refetch();
    console.log('updated');
  }

  return (
    <Btn
      btnText={t('updateHero')}
      disabled={false}
      onClickFunc={updateHeroData}
    />
  );
};
