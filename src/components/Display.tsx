import "../styles/display.css";

interface DisplayProps {
  value: string;
}

export const Display: React.FC<DisplayProps> = ({ value }) => {
  return (
    <div className="calculator-display">
      <div className="display-value">{value}</div>
    </div>
  );
};
