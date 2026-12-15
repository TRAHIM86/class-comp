// дочерний клиент

import Requests from '../../requests';
import { errorBlock } from '../../styles/styles';
import type { ErrorRequest } from '../../types';
import { ErrorBtn } from './errorBtn';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';

export const ErrorBlock = ({
  isLoading,
  setRenderError,
  setErrorRequest,
}: {
  isLoading: boolean;
  setRenderError: (value: number[]) => void;
  setErrorRequest: (value: ErrorRequest) => void;
}) => {
  // получить группу из словаря
  const t = useTranslations('ErrorBlock');

  // блок с имитацией ошибок
  async function imitateErrorRender() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('render error');

    // @ts-expect-error - имитация ошибки для ErrorBoundary
    setRenderError('123');
  }

  async function fetchError4xx() {
    console.log('imitation4xx');
    const error4xx = await Requests.imitation4xx();

    if (error4xx) {
      console.log('error4xx :', error4xx);
      setErrorRequest(error4xx);
    }
  }

  async function fetchErrorNetwork() {
    const errorNetwork = await Requests.imitationErrNetwork();

    setErrorRequest({ isError: true, status: 'Unknown error' });

    return errorNetwork;
  }

  return (
    <div data-testid="error-block" className={errorBlock}>
      <ErrorBtn
        btnText={t('renderError')}
        disabled={isLoading}
        onClickErrorFunc={imitateErrorRender}
      />
      <ErrorBtn
        btnText={t('error404')}
        disabled={isLoading}
        onClickErrorFunc={fetchError4xx}
      />
      <ErrorBtn
        btnText={t('errorNetwork')}
        disabled={isLoading}
        onClickErrorFunc={fetchErrorNetwork}
      />
    </div>
  );
};
