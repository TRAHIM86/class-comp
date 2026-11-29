// переделать согласно задания 9 "Первоначальная загрузка
// страницы результатов поиска выполняется СЕРВЕРОМ"

import Requests from '@/src/requests';
import { MainPage } from '@/src/views/mainPage';

// переделал, т.к. layout не получает searchParams по
// архитектурным причинам РЕАКТНЕКСТ

// сделал асинк, т.к. инитДата - будет запрос к серверу
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  const params = await searchParams;

  const searcQuery = params.search || '';
  const searchPage = Number(params.page || '1');

  const serverInitData = await Requests.getAllPeople(searcQuery, searchPage);

  return <MainPage initialData={serverInitData} />;
}
