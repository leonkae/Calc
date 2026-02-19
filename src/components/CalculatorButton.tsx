import { cn } from "@/lib/utils";

type ButtonVariant = "number" | "operator" | "equals" | "clear" | "delete";

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  variant?: ButtonVariant;
  span?: number;
}

const variantStyles: Record<ButtonVariant, string> = {
  number: "bg-calc-number hover:bg-calc-number-hover text-foreground",
  operator: "bg-calc-operator hover:bg-calc-operator-hover text-primary font-semibold",
  equals: "bg-calc-equals hover:bg-calc-equals-hover text-primary-foreground font-bold glow-btn",
  clear: "bg-calc-clear hover:bg-calc-clear-hover text-destructive-foreground font-semibold",
  delete: "bg-secondary hover:bg-secondary/80 text-muted-foreground",
};

const CalculatorButton = ({ label, onClick, variant = "number", span = 1 }: CalculatorButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "btn-press flex items-center justify-center rounded-xl text-lg font-medium transition-colors duration-150 font-mono-calc h-16",
        variantStyles[variant],
        span === 2 && "col-span-2"
      )}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;
