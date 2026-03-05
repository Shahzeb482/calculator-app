export type Operation = "+" | "−" | "×" | "÷" | "%";
export type ButtonVariant = "number" | "operation" | "equals" | "clear" | "action";

export interface CalculatorState {
  display: string;
  rawDisplay: string;
  previousValue: number | null;
  operation: Operation | null;
  newNumber: boolean;
}

export interface ButtonConfig {
  label: string;
  onClick: () => void;
}
