"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Code, Map, BarChart3, Lightbulb } from "lucide-react";
import clsx from "clsx";

const TABS = [
  { href: "/", label: "首页", icon: Home },
  { href: "/learn", label: "学习", icon: BookOpen },
  { href: "/code", label: "代码", icon: Code },
  { href: "/map", label: "图谱", icon: Map },
  { href: "/scenarios", label: "场景", icon: Lightbulb },
  { href: "/profile", label: "我的", icon: BarChart3 }
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-md sm:max-w-2xl md:max-w-4xl">
      <div className="m-3 rounded-2xl border border-white/10 bg-bg-card/90 px-2 py-2 backdrop-blur-xl shadow-lg">
        <ul className="flex items-center justify-between">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = pathname === t.href || (t.href !== "/" && pathname?.startsWith(t.href));
            return (
              <li key={t.href} className="flex-1">
                <Link
                  href={t.href}
                  className={clsx(
                    "flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[11px] transition-colors",
                    active ? "text-accent-cyan" : "text-ink-mid hover:text-ink-high"
                  )}
                >
                  <Icon size={20} className={active ? "drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]" : ""} />
                  <span>{t.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
