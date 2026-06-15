import { Button } from "@/components/ui/button";
import { Loader2, Send, Sparkles } from "lucide-react";
import { useRef, useEffect } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function PromptBox({ value, onChange, onSubmit, loading }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = Math.min(ref.current.scrollHeight, 220) + "px";
    }
  }, [value]);

  return (
    <div className="group relative rounded-2xl border border-border/70 bg-card p-1 shadow-sm transition focus-within:border-primary/50 focus-within:shadow-lg">
      <div className="flex items-start gap-3 p-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg gradient-navy text-navy-foreground">
          <Sparkles className="h-4 w-4" />
        </div>
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              onSubmit();
            }
          }}
          placeholder="Ask about economic resilience, policy recommendations, state predictions, supply chain risks, or future scenarios..."
          rows={2}
          className="min-h-[56px] flex-1 resize-none border-0 bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
        <Button
          size="lg"
          onClick={onSubmit}
          disabled={loading || !value.trim()}
          className="shrink-0 gap-2"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {loading ? "Analyzing" : "Ask AI"}
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border/50 px-4 py-2 text-[11px] text-muted-foreground">
        <span>Powered by multi-agent orchestration</span>
        <span className="mx-1">·</span>
        <span>Research · Prediction · Policy · Supply Chain</span>
        <span className="ml-auto hidden sm:inline">⌘ + Enter to submit</span>
      </div>
    </div>
  );
}
