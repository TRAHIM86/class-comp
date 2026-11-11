import { container1280 } from '../styles/styles';

// спец компонент некста для оптимизац картинкок
import Image from 'next/image';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';

export const About = () => {
  // получить группу из словаря
  const t = useTranslations('AboutPage');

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
