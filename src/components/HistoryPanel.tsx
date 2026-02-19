interface HistoryEntry {
  expression: string;
  result: string;
}

interface HistoryPanelProps {
  history: HistoryEntry[];
  isOpen: boolean;
  onToggle: () => void;
}

const HistoryPanel = ({ history, isOpen, onToggle }: HistoryPanelProps) => {
  return (
    <div className="mt-4">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-lg bg-secondary/50 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary"
      >
        <span className="font-medium">History</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <div className="mt-2 max-h-48 overflow-y-auto rounded-lg bg-calc-display p-3 space-y-2">
          {history.length === 0 ? (
            <p className="text-center text-xs text-muted-foreground py-2">No calculations yet</p>
          ) : (
            history.map((entry, i) => (
              <div key={i} className="flex items-center justify-between text-sm font-mono-calc border-b border-border/30 pb-2 last:border-0 last:pb-0">
                <span className="text-muted-foreground truncate mr-3">{entry.expression}</span>
                <span className="text-foreground font-medium whitespace-nowrap">= {entry.result}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;
