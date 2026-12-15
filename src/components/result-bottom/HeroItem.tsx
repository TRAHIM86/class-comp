// гидратируется на клиенте → добавляет onClick
// будет оборачивать имена героев из серверного HeroList

'use client';

import { useRouter, useParams } from 'next/navigation';

import { result_block } from '@/src/styles/styles';
import { PeopleResponse } from '@/src/types';

import { useStore } from '../../store/store';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export const HeroItem = ({
  hero,
}: {
  hero: PeopleResponse['peopleArr'][0];
}) => {
  // для переходв
  const router = useRouter();

  // параметры из УРЛа
  const params = useParams();

  const currentPage = params.pageId || 1;

  const queryClient = useQueryClient();

  // вытянуть id героя из его данных (пример 'https://swapi.dev/api/people/1/')
  const heroId = Number(hero.url.split('/').filter(Boolean).pop() || 0);

  /************************ ЧЕКБОКСЫ ************************/
  const selectedHeroes = useStore((state) => state.selectedHeroes);
  const toggleSelectHero = useStore((state) => state.toggleSelectHero);

  /************************ МУТАЦИЯ ************************/
  // только имитация мутации, т.к. https://swapi.py4e.com/api не
  // дает делать изменения, только чтение. Поэтому просто имитация
  // запроса и обновление кэша по ключу "heroData". Глупо, т.к.
  // убирает нужный кэш, но нужно для задания
  const imitateMutation = useMutation({
    mutationFn: (heroId: number) => {
      console.log('Имитация мутации:', heroId);
      return new Promise((resolve) => setTimeout(resolve, 1000));
    },
    onSuccess: (_data, heroId) => {
      queryClient.invalidateQueries({ queryKey: ['heroData', String(heroId)] });
      console.log('Мутация выполнена');
    },
  });

  return (
    <div
      className={result_block}
      data-testid="hero=item"
      onClick={() => {
        router.push(`/${currentPage}?heroId=${heroId}`);
        imitateMutation.mutate(heroId);
      }}
    >
      <div>{hero.name}</div>
      <input
        type="checkbox"
        checked={selectedHeroes.some((h) => h.name === hero.name)}
        onChange={() => toggleSelectHero(hero)}
        onClick={(e) => e.stopPropagation()}
      ></input>
    </div>
  );
};
