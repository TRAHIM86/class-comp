import { useQuery } from '@tanstack/react-query';
import Requests from '../requests';
//import { PeopleResponse } from '../types';

// отделный хук с использованием useQuery. Делает запрос к API
// параметры (строка поиска и текущая страница)
export const usePeople = (
  searchValue: string,
  currentPage: number
  //initialData: PeopleResponse | null | undefined
) => {
  const {
    data: people,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['people', searchValue, currentPage],
    queryFn: () => Requests.getAllPeople(searchValue, currentPage),
    //initialData: initialData ?? undefined,
    staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
  });

  const countPages = people ? Math.ceil(people.countAll / 10) : 0;

  // возвращает данные запроса (здесь героев), состония загрузки
  // и ошибки и количество страниц с героями
  return {
    people,
    isLoading,
    error,
    countPages,
  };
};
