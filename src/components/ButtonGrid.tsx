import CalculatorButton from "./CalculatorButton";

interface ButtonGridProps {
  onInput: (value: string) => void;
  onClear: () => void;
  onDelete: () => void;
  onEvaluate: () => void;
}

const ButtonGrid = ({ onInput, onClear, onDelete, onEvaluate }: ButtonGridProps) => {
  return (
    <div className="grid grid-cols-4 gap-3">
      <CalculatorButton label="C" onClick={onClear} variant="clear" />
      <CalculatorButton label="⌫" onClick={onDelete} variant="delete" />
      <CalculatorButton label="%" onClick={() => onInput("%")} variant="operator" />
      <CalculatorButton label="÷" onClick={() => onInput("÷")} variant="operator" />

      <CalculatorButton label="7" onClick={() => onInput("7")} />
      <CalculatorButton label="8" onClick={() => onInput("8")} />
      <CalculatorButton label="9" onClick={() => onInput("9")} />
      <CalculatorButton label="×" onClick={() => onInput("×")} variant="operator" />

      <CalculatorButton label="4" onClick={() => onInput("4")} />
      <CalculatorButton label="5" onClick={() => onInput("5")} />
      <CalculatorButton label="6" onClick={() => onInput("6")} />
      <CalculatorButton label="-" onClick={() => onInput("-")} variant="operator" />

      <CalculatorButton label="1" onClick={() => onInput("1")} />
      <CalculatorButton label="2" onClick={() => onInput("2")} />
      <CalculatorButton label="3" onClick={() => onInput("3")} />
      <CalculatorButton label="+" onClick={() => onInput("+")} variant="operator" />

      <CalculatorButton label="0" onClick={() => onInput("0")} span={2} />
      <CalculatorButton label="." onClick={() => onInput(".")} />
      <CalculatorButton label="=" onClick={onEvaluate} variant="equals" />
    </div>
  );
};

export default ButtonGrid;
