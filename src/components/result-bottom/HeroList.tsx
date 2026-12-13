// спец СЕРВЕРНЫЙ компонент соглано задания 9.2
// вынес создание списка героев в серверный компонент,
// чтобы не делать огромный unreal рефактор всего tableResult

import { PeopleResponse } from '@/src/types';
import { HeroItem } from './HeroItem';

// рендерит ТОЛЬКО имена героев
export const HeroList = ({ heroes }: { heroes: PeopleResponse }) => {
  return (
    <div className="flex flex-col w-1/2 border-1 border-gray-300 p-1">
      {heroes?.peopleArr.map((hero, index) => (
        <HeroItem key={index} hero={hero} />
      ))}
    </div>
  );
};
