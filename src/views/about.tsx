import { container1280 } from '../styles/styles';

// спец компонент некста для оптимизац картинкок
import Image from 'next/image';

// библиотечный хук для переводов с использ локали
// убрали, т.к. надо клиенсткий по заданию
//import { useTranslations } from 'next-intl';

// заменил useTranslations на getTranslations,
// т.к. getTranslations только на сервере (согласно
// задания сделать About серверным)
import { getTranslations } from 'next-intl/server';

export const About = async () => {
  // получить группу из словаря
  const t = await getTranslations('AboutPage');

  return (
    <div data-testid="container" className={container1280}>
      <Image
        src="/joda.png"
        alt="star_wars"
        width={250}
        height={300}
        className="w-full md:w-[250px] h-auto"
      />
      <div className="border-1 border-yellow-300">
        <p>{t('infoAbout')}</p>
        <div>{t('autor')}</div>
        <a
          href="https://github.com/rolling-scopes-school/tasks/blob/master/react/modules/tasks/functional-routing.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('link')}
        </a>
      </div>
    </div>
  );
};
