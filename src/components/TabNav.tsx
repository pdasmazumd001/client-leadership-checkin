"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { TabId } from "@/lib/types";
import { cn } from "@/lib/utils";

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "overview", label: "Leadership Overview" },
  { id: "timeline", label: "Sprint Timeline" },
  { id: "milestones", label: "Milestones & Deliverables" },
];

function buildHref(pathname: string, tab: TabId): string {
  const base = pathname.startsWith("/week/") ? pathname : "/";
  return tab === "overview" ? base : `${base}?tab=${tab}`;
}

export function TabNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as TabId) || "overview";

  return (
    <nav
      aria-label="Report sections"
      className="no-print border-b border-navy-800 bg-navy-950"
    >
      <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6 py-2">
        {TABS.map((tab) => (
          <Link
            key={tab.id}
            href={buildHref(pathname, tab.id)}
            className={cn(
              "shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "bg-navy-700 text-gold-400 ring-1 ring-gold-500/30"
                : "text-navy-200 hover:bg-navy-800 hover:text-white",
            )}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
