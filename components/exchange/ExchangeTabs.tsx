"use client";

import { useState } from "react";

const TABS = ["Swap", "Convert", "Buy/sell"] as const;
type Tab = (typeof TABS)[number];

export function ExchangeTabs() {
  const [tab, setTab] = useState<Tab>("Swap");

  return (
    <div className="flex items-center gap-2">
      {TABS.map((t) => {
        const active = t === tab;
        return (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={[
              "rounded-xl px-4 py-2 text-sm transition",
              active
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white",
            ].join(" ")}
          >
            {t}
          </button>
        );
      })}
      <div className="ml-auto text-xs text-white/50">Swap Currencies</div>
    </div>
  );
}