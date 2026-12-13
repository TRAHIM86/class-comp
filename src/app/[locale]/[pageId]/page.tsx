// переделать согласно задания 9 "Первоначальная загрузка
// страницы результатов поиска выполняется СЕРВЕРОМ"

import { Loading } from '@/src/components/loading/loading';
import { HeroListServer } from '@/src/components/result-bottom/HeroListServer';
import Requests from '@/src/requests';
import { MainPage } from '@/src/views/mainPage';
import { Suspense } from 'react';

// переделал, т.к. layout не получает searchParams по
// архитектурным причинам РЕАКТНЕКСТ

// сделал асинк, т.к. инитДата - будет запрос к серверу
// зедсь params и searchParams как пропсы, т.к. сервереый компонент
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ pageId: string }>;
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  const { pageId } = await params;
  const { search = '' } = await searchParams;
  const searchPage = Number(pageId || '1');
  //const searcQuery = search;
  //console.log(search, searchPage);

  const serverInitData = await Requests.getAllPeople(search, searchPage);
  //console.log('serverInitData :', serverInitData);

  const countPages = serverInitData
    ? Math.ceil(serverInitData.countAll / 10)
    : 0;

  if (!serverInitData) {
    return <MainPage countPages={countPages} />;
  }

  return (
    <MainPage countPages={countPages}>
      <Suspense key={search} fallback={<Loading quantity={8} />}>
        <HeroListServer search={search} page={searchPage} />
      </Suspense>
    </MainPage>
  );
}
