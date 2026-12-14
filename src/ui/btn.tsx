import { btn, btn_disabled } from '../styles/styles';
import type { BtnProps } from '../types';

export const Btn = ({ onClickFunc, disabled, btnText, type }: BtnProps) => {
  return (
    <button
      data-testid="test-btn"
      className={`${btn} ${disabled ? btn_disabled : ''}`}
      {...(onClickFunc && { onClick: onClickFunc })}
      disabled={disabled}
      type={type}
    >
      {btnText}
    </button>
  );
};
