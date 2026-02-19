import { useState } from "react";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import HistoryPanel from "./HistoryPanel";
import { useCalculator } from "@/hooks/useCalculator";

const CalculatorContainer = () => {
  const { expression, previousExpression, history, handleInput, handleClear, handleDelete, handleEvaluate } = useCalculator();
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <div className="w-full max-w-md glass rounded-2xl p-6 glow-primary fade-in">
      <Display expression={expression} previousExpression={previousExpression} />
      <ButtonGrid
        onInput={handleInput}
        onClear={handleClear}
        onDelete={handleDelete}
        onEvaluate={handleEvaluate}
      />
      <HistoryPanel
        history={history}
        isOpen={historyOpen}
        onToggle={() => setHistoryOpen(!historyOpen)}
      />
    </div>
  );
};

export default CalculatorContainer;
