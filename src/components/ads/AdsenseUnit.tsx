import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";

const CLIENT = "ca-pub-3146184997876133";

type Kind = "display" | "in-article" | "multiplex";

const SLOTS: Record<Kind, string> = {
  display: "1333860329",
  "in-article": "5076443029",
  multiplex: "7707696981",
};

/** Google AdSense unit; the loader script is included once in the root head. */
export function AdsenseUnit({ kind, className = "" }: { kind: Kind; className?: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  return <AdsenseIns key={`${pathname}-${kind}`} kind={kind} className={className} />;
}

function AdsenseIns({ kind, className }: { kind: Kind; className: string }) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getAttribute("data-adsbygoogle-status")) return;
    try {
      const w = window as Window & { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or unavailable */
    }
  }, []);

  const props =
    kind === "display"
      ? { "data-ad-format": "auto", "data-full-width-responsive": "true" }
      : kind === "in-article"
        ? { "data-ad-layout": "in-article", "data-ad-format": "fluid" }
        : { "data-ad-format": "autorelaxed" };

  return (
    <div className={`my-6 min-w-0 max-w-full overflow-hidden ${className}`} aria-label="Advertisement">
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block", textAlign: kind === "in-article" ? "center" : undefined }}
        data-ad-client={CLIENT}
        data-ad-slot={SLOTS[kind]}
        {...props}
      />
    </div>
  );
}
