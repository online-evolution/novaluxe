"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export type AdminNavItem = {
  href: Route;
  label: string;
  /** Aantal naast het label, bijv. nieuwe aanvragen; 0 = niets tonen. */
  count?: number;
  /** Uitleg bij het aantal voor schermlezers, bijv. "nieuwe aanvragen". */
  countLabel?: string;
  /** Aantal in rood: er is iets misgegaan (mail niet verstuurd). */
  alert?: boolean;
};

/**
 * Menu van het beheer als knoppen. Op de telefoon één rij die je opzij veegt
 * (de huidige pagina schuift vanzelf in beeld); vanaf tablet lopen de knoppen
 * door op de volgende regel.
 */
export function AdminNavLinks({ items, children }: { items: AdminNavItem[]; children?: React.ReactNode }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);

  const isCurrent = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  useEffect(() => {
    // Alleen de rij schuift (niet de pagina): de huidige knop in het midden.
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current=page]");
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    const item = current.parentElement ?? current;
    list.scrollLeft = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
  }, [pathname]);

  return (
    <ul
      ref={listRef}
      className="relative -mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
    >
      {items.map((item) => {
        const current = isCurrent(item.href);
        return (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-small font-medium whitespace-nowrap transition-colors duration-(--duration-quick) ${
                current ? "bg-ink text-ivory" : "bg-ivory text-ink hover:bg-sand/50"
              }`}
            >
              {item.label}
              {item.count ? (
                <span
                  className={`figures grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-label font-semibold ${
                    item.alert ? "bg-alert text-cream" : "bg-gold bg-(image:--gold-foil) text-ink"
                  }`}
                >
                  {item.count}
                  <span className="sr-only"> {item.countLabel}</span>
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
      {children && <li className="shrink-0">{children}</li>}
    </ul>
  );
}
