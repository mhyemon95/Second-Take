"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";

interface SpoilerToggleProps {
  paragraphs: string[];
}

export function SpoilerToggle({ paragraphs }: SpoilerToggleProps) {
  const [revealed, setRevealed] = useState(false);
  const panelId = useId();

  if (paragraphs.length === 0) return null;

  return (
    <div className="pt-2">
      <Button
        variant="outline"
        size="sm"
        aria-expanded={revealed}
        aria-controls={panelId}
        onClick={() => setRevealed((v) => !v)}
        className="w-full sm:w-auto"
      >
        {revealed ? "Hide spoilers" : "Show spoilers"}
      </Button>

      {revealed ? (
        <div
          id={panelId}
          role="region"
          aria-label="Spoiler content"
          className="mt-4 space-y-3 rounded-[4px] border-l-2 border-accent bg-surface-muted/60 px-4 py-3.5 text-sm leading-relaxed text-ink/90"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            Spoiler discussion
          </p>
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
