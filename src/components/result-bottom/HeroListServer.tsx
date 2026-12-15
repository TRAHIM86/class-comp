// асинхронный компонент-обертка над списком героев. Сделан
// соглансо оф док некста. Запрос на героев вынес сюда, ниже в
// HeroList передается список героев. Пока они грузятся - suspense
import { HeroList } from './HeroList';

import Requests from '@/src/requests';

export async function HeroListServer({
  search,
  page,
}: {
  search: string;
  page: number;
}) {
  const data = await Requests.getAllPeople(search, page);
  //console.log('data :', data);

  return data ? <HeroList heroes={data} /> : null;
}
