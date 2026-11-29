// согласнно задания 8: CSV-файлы на стороне сервера
'use server';

import { Hero } from '../types';

// запуск будет в браузере, выполнение на сервере,
// результат возвращается обратно в браузер
export async function downloadCsvAction(heroessArr: Hero[]) {
  // первая строка файла csv - имена столбцов
  const headers = ['Name', 'Gender', 'Birth Year', 'Height'].join(';');

  // каждого героя разворачиваем с строку данных
  const rows = heroessArr.map((hero) =>
    [hero.name, hero.gender, hero.birth_year, hero.height].join(';')
  );

  // склеить данные через перенос строки
  const csvContent = [headers, ...rows].join('\n');

  console.log('csvContent: ', csvContent);

  // данные для файла csv. преобразаем их в браузере выше
  return csvContent;
}
