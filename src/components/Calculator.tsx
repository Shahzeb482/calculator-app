import { useCalculator } from "../hooks/useCalculator";
import { Display } from "./Display";
import { ButtonGrid } from "./ButtonGrid";
import "../styles/calculator.css";

export const Calculator: React.FC = () => {
  const { display, handleButtonClick } = useCalculator();

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <Display value={display} />
        <ButtonGrid onButtonClick={handleButtonClick} />
      </div>
    </div>
  );
};
