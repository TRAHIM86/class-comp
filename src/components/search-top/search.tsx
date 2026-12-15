import { search_form, search_sec } from '../../styles/styles';
import { Btn } from '../../ui/btn';
import { InputSearch } from '../../ui/inputSearch';
import type { SearchProps } from '../../types';
import { useStore } from '../../store/store';
//import { useRouter } from 'next/navigation';

// библиотечный хук для переводов с использ локали
import { useTranslations } from 'next-intl';
import { searchHeroesAction } from '@/src/actions/searchActionServer';

export const Search = ({ onClickFunc, disabled }: SearchProps) => {
  //const currentPage = useStore((state) => state.currentPage);
  const inputValue = useStore((state) => state.inputValue);
  //console.log('inputValue', inputValue);

  // согласно старого задания. НЕ убирал
  const setInputValue = useStore((state) => state.setInputValue);

  //const navigate = useRouter();

  // получить группу из словаря
  const t = useTranslations('Search');

  function changeInputValue(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setInputValue(value);
    //navigate(`/${currentPage}?search=${value}`);
  }

  return (
    <section className={search_sec} data-testid="search-section">
      <form
        className={search_form}
        action={searchHeroesAction}
        data-testid="form"
      >
        <div className="w-1/2">
          <InputSearch value={inputValue} onChangeFunc={changeInputValue} />
        </div>

        <div className="w-1/2">
          <Btn
            btnText={t('button')}
            disabled={disabled}
            onClickFunc={() => {
              onClickFunc(inputValue);
            }}
            type="submit"
          />
        </div>
      </form>
    </section>
  );
};
