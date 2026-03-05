import type { Operation } from "../types";

export const performCalculation = (
  previousValue: number,
  currentValue: number,
  operation: Operation
): number => {
  switch (operation) {
    case "+":
      return previousValue + currentValue;
    case "−":
      return previousValue - currentValue;
    case "×":
      return previousValue * currentValue;
    case "÷":
      if (currentValue === 0) {
        return NaN; // Handle division by zero
      }
      return previousValue / currentValue;
    case "%":
      return previousValue % currentValue;
    default:
      return currentValue;
  }
};

export const formatDisplay = (value: number | string): string => {
  if (typeof value === "string") {
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return new Intl.NumberFormat('en-US', { 
        useGrouping: true,
        minimumFractionDigits: 0,
        maximumFractionDigits: 10
      }).format(num);
    }
   return value;
 }
 if (isNaN(value)) return "Error";
 return new Intl.NumberFormat('en-US', { useGrouping: true }).format(value);
};

export const isValidOperation = (op: string): boolean => {
  return ["+", "−", "×", "÷", "%"].includes(op);
};
