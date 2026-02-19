interface DisplayProps {
  expression: string;
  previousExpression: string;
}

const Display = ({ expression, previousExpression }: DisplayProps) => {
  return (
    <div className="rounded-xl bg-calc-display p-5 mb-4">
      <div className="min-h-[1.25rem] text-right text-sm text-muted-foreground font-mono-calc truncate">
        {previousExpression}
      </div>
      <div className="mt-1 text-right text-4xl font-semibold text-foreground font-mono-calc tracking-tight truncate">
        {expression || "0"}
      </div>
    </div>
  );
};

export default Display;
