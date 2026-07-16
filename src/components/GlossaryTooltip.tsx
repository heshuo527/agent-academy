"use client";
import { useState, useMemo, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GLOSSARY } from "@/data/glossary";
import { X } from "lucide-react";

const TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);

interface Props {
  text: string;
}

export default function GlossaryTooltip({ text }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const segments = useMemo(() => {
    const parts: { type: "text" | "term"; value: string }[] = [];
    let remaining = text;
    while (remaining.length > 0) {
      let found = false;
      for (const term of TERMS) {
        const idx = remaining.indexOf(term);
        if (idx === 0) {
          parts.push({ type: "term", value: term });
          remaining = remaining.slice(term.length);
          found = true;
          break;
        }
        if (idx > 0) {
          parts.push({ type: "text", value: remaining.slice(0, idx) });
          parts.push({ type: "term", value: term });
          remaining = remaining.slice(idx + term.length);
          found = true;
          break;
        }
      }
      if (!found) {
        parts.push({ type: "text", value: remaining });
        break;
      }
    }
    return parts;
  }, [text]);

  return (
    <span className="relative">
      {segments.map((seg, i) => {
        if (seg.type !== "term") {
          return <Fragment key={i}>{seg.value}</Fragment>;
        }
        return (
          <span key={i} className="relative inline">
            <button
              onClick={() => setActive(active === seg.value ? null : seg.value)}
              className="cursor-pointer border-b border-dotted border-accent-cyan/60 px-0.5 text-accent-cyan hover:bg-accent-cyan/10 rounded transition-colors"
            >
              {seg.value}
            </button>
            <AnimatePresence>
              {active === seg.value && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute bottom-full left-0 z-20 mb-2 w-64 rounded-2xl border border-accent-cyan/30 bg-bg-elev p-4 shadow-[0_0_24px_rgba(34,211,238,0.15)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-sm font-semibold text-accent-cyan">{seg.value}</span>
                    <button onClick={() => setActive(null)} className="ml-2 shrink-0 text-ink-low hover:text-ink-high">
                      <X size={14} />
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-mid">
                    {GLOSSARY[seg.value]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}
