//'use client';

import { ReactNode, useEffect } from 'react';
import {
  result_table,
  result_block,
  title_item,
  loadHeroesBlock,
} from '../../styles/styles';

//import { Outlet, useNavigate, useParams } from 'react-router-dom';
import { useRouter, useParams } from 'next/navigation';
import { useStore } from '../../store/store';
import { Btn } from '../../ui/btn';
import { useQueryClient } from '@tanstack/react-query';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';
import { downloadCsvAction } from '@/src/actions/downloadCsvHeroes';

export const TableResult = ({
  //heroes,
  children,
}: {
  //heroes: PeopleResponse;
  children: ReactNode;
}) => {
  const selectedHeroes = useStore((state) => state.selectedHeroes);
  //const toggleSelectHero = useStore((state) => state.toggleSelectHero);
  const clearSelected = useStore((state) => state.clearSelected);
  //const downloadSelected = useStore((state) => state.downloadSelected);

  const queryClient = useQueryClient();

  // библиотечный хук для переводов с использ локали
  const t1 = useTranslations('Result');

  // библиотечный хук для переводов с использ локали
  const t2 = useTranslations('DownloadHeroes');

  const params = useParams();
  const navigate = useRouter();

  useEffect(() => {
    if (params.heroId && isNaN(Number(params.heroId))) {
      navigate.push('/1');
    }
  }, [params.heroId, navigate]);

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
      <div className="flex flex-row w-full">{children}</div>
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
