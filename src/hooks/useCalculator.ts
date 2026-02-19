import { useState, useCallback, useEffect } from "react";

interface HistoryEntry {
  expression: string;
  result: string;
}

const OPERATORS = ["+", "-", "×", "÷"];

const isOperator = (char: string) => OPERATORS.includes(char);

const sanitize = (expr: string): string => {
  return expr.replace(/×/g, "*").replace(/÷/g, "/");
};

const evaluate = (expr: string): string => {
  try {
    const sanitized = sanitize(expr);
    // Validate: only allow digits, operators, dots, parens
    if (!/^[\d+\-*/.() ]+$/.test(sanitized)) return "Error";
    const result = new Function(`return (${sanitized})`)();
    if (!isFinite(result)) return "Error";
    // Round to avoid floating point issues
    return parseFloat(result.toPrecision(12)).toString();
  } catch {
    return "Error";
  }
};

export const useCalculator = () => {
  const [expression, setExpression] = useState("");
  const [previousExpression, setPreviousExpression] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const handleInput = useCallback((value: string) => {
    setExpression((prev) => {
      if (justEvaluated) {
        setJustEvaluated(false);
        // If operator after result, continue with result
        if (isOperator(value)) return prev + value;
        // Otherwise start fresh
        return value === "." ? "0." : value;
      }

      // Prevent double operators
      if (isOperator(value) && prev.length > 0 && isOperator(prev[prev.length - 1])) {
        return prev.slice(0, -1) + value;
      }

      // Prevent starting with operator (except minus)
      if (isOperator(value) && value !== "-" && prev.length === 0) return prev;

      // Prevent double dots in same number
      if (value === ".") {
        const parts = prev.split(/[+\-×÷]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes(".")) return prev;
        if (lastPart === "") return prev + "0.";
      }

      return prev + value;
    });
  }, [justEvaluated]);

  const handleClear = useCallback(() => {
    setExpression("");
    setPreviousExpression("");
    setJustEvaluated(false);
  }, []);

  const handleDelete = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1));
    setJustEvaluated(false);
  }, []);

  const handleEvaluate = useCallback(() => {
    if (!expression) return;
    const result = evaluate(expression);
    setPreviousExpression(`${expression} =`);
    setHistory((prev) => [{ expression, result }, ...prev].slice(0, 20));
    setExpression(result);
    setJustEvaluated(true);
  }, [expression]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (/^[0-9.]$/.test(key)) handleInput(key);
      else if (key === "+") handleInput("+");
      else if (key === "-") handleInput("-");
      else if (key === "*") handleInput("×");
      else if (key === "/") { e.preventDefault(); handleInput("÷"); }
      else if (key === "Enter" || key === "=") handleEvaluate();
      else if (key === "Backspace") handleDelete();
      else if (key === "Escape" || key === "c" || key === "C") handleClear();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleInput, handleEvaluate, handleDelete, handleClear]);

  return {
    expression,
    previousExpression,
    history,
    handleInput,
    handleClear,
    handleDelete,
    handleEvaluate,
  };
};
