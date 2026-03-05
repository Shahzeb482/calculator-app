import { useState } from "react";
import type { CalculatorState, Operation } from "../types";
import {
  NUMBERS,
  OPERATIONS,
  DECIMAL_POINT,
  EQUALS,
  CLEAR,
  BACKSPACE,
  TOGGLE_SIGN
} from "../utils/constants";
import { performCalculation, formatDisplay } from "../utils/calculations";

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>({
    display: "0",
    rawDisplay: "0",
    previousValue: null,
    operation: null,
    newNumber: true
  });

  const handleNumber = (num: string) => {
    setState(prev => {
      let newRawDisplay: string;
      if (prev.newNumber) {
        newRawDisplay = num;
      } else {
        // Prevent multiple decimal points
        if (num === DECIMAL_POINT && prev.rawDisplay.includes(DECIMAL_POINT)) {
          return prev;
        }
        // Prevent leading zeros
        if (prev.rawDisplay === "0" && num !== DECIMAL_POINT) {
          newRawDisplay = num;
        } else {
          newRawDisplay = prev.rawDisplay + num;
        }
      }
      return {
        ...prev,
        rawDisplay: newRawDisplay,
        display: formatDisplay(newRawDisplay),
        newNumber: false
      };
    });
  };

  const handleOperation = (op: Operation) => {
    setState(prev => {
      const currentValue = parseFloat(prev.rawDisplay);

      // If there's already a pending operation, calculate it first
      if (prev.operation && !prev.newNumber) {
        const result = performCalculation(
          prev.previousValue!,
          currentValue,
          prev.operation
        );
        const resultStr = result.toString();
        return {
          display: formatDisplay(resultStr),
          rawDisplay: resultStr,
          previousValue: result,
          operation: op,
          newNumber: true
        };
      }

      return {
        ...prev,
        previousValue: currentValue,
        operation: op,
        newNumber: true
      };
    });
  };

  const handleEquals = () => {
    setState(prev => {
      if (!prev.operation || prev.previousValue === null) {
        return prev;
      }

      const currentValue = parseFloat(prev.rawDisplay);
      const result = performCalculation(
        prev.previousValue,
        currentValue,
        prev.operation
      );
      const resultStr = result.toString();

      return {
        display: formatDisplay(resultStr),
        rawDisplay: resultStr,
        previousValue: null,
        operation: null,
        newNumber: true
      };
    });
  };

  const handleClear = () => {
    setState({
      display: "0",
      rawDisplay: "0",
      previousValue: null,
      operation: null,
      newNumber: true
    });
  };

  const handleBackspace = () => {
    setState(prev => {
      const newRawDisplay = prev.rawDisplay.slice(0, -1) || "0";
      return {
        ...prev,
        rawDisplay: newRawDisplay,
        display: formatDisplay(newRawDisplay)
      };
    });
  };

  const handlePercent = () => {
    setState(prev => {
      const currentValue = parseFloat(prev.rawDisplay);
      const percentValue = currentValue / 100;
      const percentStr = percentValue.toString();
      return {
        ...prev,
        display: formatDisplay(percentStr),
        rawDisplay: percentStr,
        newNumber: true
      };
    });
  };

  const handleToggleSign = () => {
    setState(prev => {
      const currentValue = parseFloat(prev.rawDisplay);
      const toggledValue = -currentValue;
      const toggledStr = toggledValue.toString();
      return {
        ...prev,
        display: formatDisplay(toggledStr),
        rawDisplay: toggledStr
      };
    });
  };

  const handleButtonClick = (label: string) => {
    if (NUMBERS.has(label) || label === DECIMAL_POINT) {
      handleNumber(label);
    } else if (OPERATIONS.has(label)) {
      handleOperation(label as Operation);
    } else if (label === EQUALS) {
      handleEquals();
    } else if (label === CLEAR) {
      handleClear();
    } else if (label === BACKSPACE) {
      handleBackspace();
    } else if (label === TOGGLE_SIGN) {
      handleToggleSign();
    } else if (label === "%") {
      handlePercent();
    }
  };

  return {
    ...state,
    handleButtonClick
  };
};
