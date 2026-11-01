'use client';

import { ReactNode, useEffect, useState } from 'react';
import { container1280, errorBlock } from '../styles/styles';

import { Result } from '../components/result-bottom/results';
import { Search } from '../components/search-top/search';

import { Loading } from '../components/loading/loading';
//import { ErrorBoundary } from '../components/error/errorBoundary';

import { Pagination } from '../components/pagination/pagination';
//import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useSearchParams } from 'next/navigation';
import { ErrorResponse } from '../components/error/errorResponse';

import { useStore } from '../store/store';
import { usePeople } from '../customHooks/usePeople';
import { usePeopleSearch } from '../customHooks/usePeopleSearch';
import { ErrorBlock } from '../components/error/errorBtnBlock';

export const MainPage = ({ children }: { children?: ReactNode }) => {
  const setInputValue = useStore((state) => state.setInputValue);

  // данные из кастомного хука для поиска
  const { searchValue, currentPage, handleSearch } = usePeopleSearch();

  const searchParams = useSearchParams();
  const searchFromUrl = searchParams?.get('search') || '';

  // данные из кастомного хука для основного рендера
  const { people, isLoading, error, countPages } = usePeople(
    searchValue,
    currentPage
  );

  // специальные состояния для имитации ошибок (рендер + 2 запроса)
  const [renderError, setRenderError] = useState([1]);
  const [errorRequest, setErrorRequest] = useState<{
    isError: boolean;
    status?: string;
  } | null>(null);

  /*useEffect(() => {
    // при первой загрузке, даже если в url есть search=da,
    // перебросить на значение из локалстордж (условие таска)
    navigate(`/${currentPage}?search=${searchValue}`);
  }, []);*/

  useEffect(() => {
    //console.log('searchFromUrl:', searchFromUrl);
    //console.log('searchValue:', searchValue);
    //console.log('inputValue:', useStore.getState().inputValue);
    if (searchFromUrl && searchFromUrl !== searchValue) {
      console.log('обновляем');
      handleSearch(searchFromUrl);
      setInputValue(searchFromUrl);
    }
  }, [searchFromUrl]);

  return (
    <div data-testid="container" className={container1280}>
      <Search onClickFunc={handleSearch} disabled={isLoading} />

      {isLoading || !people ? (
        <Loading quantity={8} data-testid="loading" />
      ) : people?.peopleArr.length === 0 ? (
        <ErrorResponse />
      ) : (
        <div className="w-full">
          <Result
            heroes={people}
            error={error}
            renderError={renderError}
            errorRequest={errorRequest}
            data-testid="result"
          >
            {children}
          </Result>
          <Pagination countPages={countPages} />
        </div>
      )}

      <div data-testid="error-block" className={errorBlock}>
        <ErrorBlock
          isLoading={isLoading}
          setRenderError={setRenderError}
          setErrorRequest={setErrorRequest}
        />
      </div>
    </div>
  );
};
