import { OPERATIONS, EQUALS, CLEAR, BACKSPACE, TOGGLE_SIGN } from "../utils/constants";
import "../styles/button.css";

interface ButtonProps {
  label: string;
  onClick: () => void;
}

export const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
  const getVariant = (): string => {
    if (label === EQUALS) return "equals";
    if (label === CLEAR || label === BACKSPACE) return "clear";
    if (OPERATIONS.has(label) || label === TOGGLE_SIGN) return "operation";
    return "number";
  };

  const variant = getVariant();

  return (
    <button
      className={`calc-button calc-button--${variant}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
};
