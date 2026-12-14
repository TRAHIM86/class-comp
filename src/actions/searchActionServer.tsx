'use server';

// смена адреса страницы
import { redirect } from 'next/navigation';

// получить текущий язык
import { getLocale } from 'next-intl/server';

export async function searchHeroesAction(formData: FormData) {
  // вытянуть текущую локаль
  const locale = await getLocale();

  // вытянуть строку поиска из формы name ипута = search
  const searchStr = formData.get('search');

  // редирект
  if (searchStr) {
    redirect(`/${locale}/1?search=${searchStr}`);
  } else {
    redirect(`/${locale}/1`);
  }
}
