import { errorMessage, result_sec } from '../../styles/styles';
import { TableResult } from './tableresult';
import type { ErrorRequest, PeopleResponse } from '../../types';
import { ReactNode } from 'react';

export const Result = ({
  children,
  heroes,
  error,
  renderError,
  errorRequest,
}: {
  children: ReactNode;
  heroes: PeopleResponse;
  error?: Error | null;
  renderError: number[];
  errorRequest: ErrorRequest | null;
}) => {
  return (
    <section data-testid="result" className={result_sec}>
      {renderError?.map((num) => (
        <div key={num}></div>
      ))}

      {error || errorRequest ? (
        <div className={errorMessage}>
          Error. Status: {error?.message || errorRequest?.status}. Please try
          again.
        </div>
      ) : (
        <TableResult heroes={heroes}>{children}</TableResult>
      )}
    </section>
  );
};
