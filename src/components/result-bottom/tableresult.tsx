'use client';

import { ReactNode, useEffect, useState } from 'react';
import {
  result_table,
  result_block,
  title_item,
  loadHeroesBlock,
} from '../../styles/styles';
import type { PeopleResponse } from '../../types';
//import { Outlet, useNavigate, useParams } from 'react-router-dom';
import { useRouter, useParams } from 'next/navigation';
import { useStore } from '../../store/store';
import { Btn } from '../../ui/btn';
import { useMutation, useQueryClient } from '@tanstack/react-query';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';
import { downloadCsvAction } from '@/src/actions/downloadCsvHeroes';

export const TableResult = ({
  heroes,
  children,
}: {
  heroes: PeopleResponse;
  children: ReactNode;
}) => {
  const selectedHeroes = useStore((state) => state.selectedHeroes);
  const toggleSelectHero = useStore((state) => state.toggleSelectHero);
  const clearSelected = useStore((state) => state.clearSelected);
  //const downloadSelected = useStore((state) => state.downloadSelected);

  const queryClient = useQueryClient();

  // библиотечный хук для переводов с использ локали
  const t1 = useTranslations('Result');

  // библиотечный хук для переводов с использ локали
  const t2 = useTranslations('DownloadHeroes');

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

  const params = useParams();
  const navigate = useRouter();

  // текущий id героя для описания
  const [currentHeroId, setCurrentHeroId] = useState<number>(
    Number(params.heroId)
  );

  useEffect(() => {
    if (params.heroId && isNaN(Number(params.heroId))) {
      navigate.push('/1');
    }
  }, [params.heroId, navigate]);

  // текущая страница (или 1)
  const currentPage = params.pageId || 1;

  function changeHeroId(stringData: string): number {
    const heroId = Number(stringData.split('/').filter(Boolean).pop()) || 0;
    setCurrentHeroId(heroId);

    navigate.push(`/${currentPage}/${heroId}`);
    imitateMutation.mutate(heroId);
    return heroId;
  }

  // принудительное обновление героев
  async function updateHeroes() {
    console.log('updating');
    await queryClient.invalidateQueries({ queryKey: ['people'] });
    console.log('updated');
  }

  // функция для скачивания csv. Вызывает сервернуую downloadCsvAction,
  // которая выполняется на сервере и вернет строку-данные для csv
  async function handleDownloadCsv() {
    // получить данные скачиваемых героев как строку
    const csvData = await downloadCsvAction(selectedHeroes);

    // Превращаем строку в объект Blob (аналог файла в памяти браузера)
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });

    // создать невидимую сссыль для скачивания
    const link = document.createElement('a');

    // временный URL, который указывает на наш Blob-объект
    //  в памяти браузера. Cсылка существует только пока открыта текущая вкладка.
    link.href = URL.createObjectURL(blob);

    // атрибут download - при клике не открвает, а скачивает файл
    // + создать имя скачиваемого файла
    link.download = `${selectedHeroes.length}_items.csv`;

    // программно кликаем сами
    link.click();

    // удалить ссылки со страницы
    link.remove();

    // чистим мусор в памяти
    URL.revokeObjectURL(link.href);
  }

  return (
    <div className={result_table}>
      <div className={result_block}>
        <div className={`${title_item} w-1/2`}>{t1('hero')}</div>
        <Btn onClickFunc={updateHeroes} btnText={t1('updateData')}></Btn>
      </div>
      <div className="flex flex-row w-full">
        <div className="flex flex-col w-1/2 border-1 border-gray-300 p-1">
          {heroes?.peopleArr.map((hero, index) => {
            return (
              <div
                key={index}
                className={result_block}
                data-testid="hero-item"
                onClick={() => {
                  changeHeroId(hero.url);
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
          })}
        </div>

        {currentHeroId ? children : null}
      </div>
      {!!selectedHeroes.length && (
        <div className={loadHeroesBlock}>
          {t2('selectedHeroes')}: {selectedHeroes.length}
          <div className="w-4 flex flex-col gap-1 items-center w-full">
            <Btn btnText={t2('clear')} onClickFunc={clearSelected} />

            <Btn btnText={t2('load')} onClickFunc={() => handleDownloadCsv()} />
          </div>
        </div>
      )}
    </div>
  );
};
