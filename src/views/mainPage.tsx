'use client';

import React, { ReactNode, useContext, useState } from 'react';
import {
  container1280,
  container1280_ligth,
  errorBlock,
} from '../styles/styles';
import { ErrorBtn } from '../components/error/errorBtn';
import { Result } from '../components/result-bottom/results';
import { Search } from '../components/search-top/search';
import Requests from '../requests';
import { Loading } from '../components/loading/loading';
import { ErrorBoundary } from '../components/error/errorBoundary';
import { useLocalStorage } from '../customHooks/useLocalStorage';
import { Pagination } from '../components/pagination/pagination';
//import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ErrorResponse } from '../components/error/errorResponse';
import { ThemeContext } from '../store/ThemeContext';
import { useQuery } from '@tanstack/react-query';

export const MainPage = ({ children }: { children: ReactNode }) => {
  const { theme } = useContext(ThemeContext);

  const params = useParams();
  const searchParams = useSearchParams();
  const searchStr = searchParams?.get('search') || '';

  const navigate = useRouter();

  // state search для поиска
  const [searchValue, setSearchValue] = useLocalStorage('searchStr', '');

  // state search для инпута {countAll: 0, peopleArr: [],}
  const [inputValue, setInputValue] = useState(searchValue);

  // текущая страница
  const currentPage = Number(params?.pageId) || 1;

  // специальные состояния для имитации ошибок (рендер + 2 запроса)
  const [renderError, setRenderError] = useState([1]);
  const [errorRequest, setErrorRequest] = useState<{
    isError: boolean;
    status: string;
  } | null>(null);

  const {
    data: people,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['people', searchValue, currentPage],
    queryFn: () => Requests.getAllPeople(searchValue, currentPage),
    staleTime: Number(process.env.NEXT_PUBLIC_CACHE_TTL),
  });

  // выбрать текущую страницу
  function changePage(num: number): number {
    // во все navigate добавлен push, т.к. navigate из next
    // имеет другие етоды навигации (replace, back, forward, refresh)
    navigate.push(`/${num}?search=${searchStr}`);
    return num;
  }

  const countPages = people ? Math.ceil(people.countAll / 10) : 0;

  if (params?.pageId && isNaN(Number(params.pageId))) {
    navigate.push('/1');
  }

  function updateSearchAndPage(value: string) {
    if (searchValue.trim() === inputValue.trim()) {
      console.log('Please enter new data for search');
      return;
    }

    setSearchValue(value);
    navigate.push(`/1?search=${value}`);
  }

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

  function changeInputValue(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setInputValue(value);
  }

  return (
    <div
      data-testid="container"
      className={`${container1280} ${theme === 'light' ? container1280_ligth : ''}`}
    >
      <Search
        btnText="SEARCH"
        value={inputValue}
        onChangeFunc={changeInputValue}
        onClickFunc={updateSearchAndPage}
        disabled={isLoading}
      />

      {isLoading || !people ? (
        <Loading quantity={8} data-testid="loading" />
      ) : people?.peopleArr.length === 0 ? (
        <ErrorResponse />
      ) : (
        <ErrorBoundary>
          <Result
            heroes={people}
            error={error}
            renderError={renderError}
            errorRequest={errorRequest}
            data-testid="result"
          >
            {children}
          </Result>
          <Pagination
            countPages={countPages}
            currentPage={currentPage}
            fyncChangePage={changePage}
          />
        </ErrorBoundary>
      )}

      <div data-testid="error-block" className={errorBlock}>
        <ErrorBtn
          btnText="render error"
          disabled={isLoading}
          onClickErrorFunc={imitateErrorRender}
        />
        <ErrorBtn
          btnText="404 error (!response.ok)"
          disabled={isLoading}
          onClickErrorFunc={fetchError4xx}
        />
        <ErrorBtn
          btnText="network error (catch)"
          disabled={isLoading}
          onClickErrorFunc={fetchErrorNetwork}
        />
      </div>
    </div>
  );
};
