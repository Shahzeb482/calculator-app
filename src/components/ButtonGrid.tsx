import { BUTTON_GRID } from "../utils/constants";
import { Button } from "./Button";
import "../styles/button-grid.css";

interface ButtonGridProps {
  onButtonClick: (label: string) => void;
}

export const ButtonGrid: React.FC<ButtonGridProps> = ({ onButtonClick }) => {
  return (
    <div className="button-grid">
      {BUTTON_GRID.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((label) => (
            <Button
              key={label}
              label={label}
              onClick={() => onButtonClick(label)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
