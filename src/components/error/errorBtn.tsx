// дочерний клиент

import { Btn } from '../../ui/btn';
import type { ErrorBtnProps } from '../../types';

export const ErrorBtn = ({
  onClickErrorFunc,
  disabled,
  btnText,
}: ErrorBtnProps) => {
  return (
    <Btn
      onClickFunc={() => onClickErrorFunc()}
      disabled={disabled}
      btnText={btnText}
    />
  );
};
