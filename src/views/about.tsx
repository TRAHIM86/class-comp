import { container1280 } from '../styles/styles';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';

export const About = () => {
  // получить группу из словаря
  const t = useTranslations('AboutPage');

  return (
    <div data-testid="container" className={container1280}>
      <div className="border-1 border-yellow-300">
        <p>INFORMATION ABOUT</p>
        <div>{t('autor')}</div>
        <a
          href="https://github.com/rolling-scopes-school/tasks/blob/master/react/modules/tasks/functional-routing.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          Link to task
        </a>
      </div>
    </div>
  );
};
