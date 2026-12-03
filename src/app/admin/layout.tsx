import type { Metadata } from "next";
import Image from "next/image";
import { after } from "next/server";
import { Suspense } from "react";
import { AdminNavLinks, type AdminNavItem } from "@/components/admin/admin-nav-links";
import { countOpenRequests } from "@/server/admin/appointments";
import { getCurrentAdmin } from "@/server/auth/session";
import { countDrifts, syncCalendarIfStale } from "@/server/calendar/sync";
import { countUnreadMessages } from "@/server/contact";
import { countFailedMails, deliverPendingMail } from "@/server/mail/service";
import monogram from "../../../public/brand/novaluxe-monogram.png";
import { logout } from "./actions";

/** Ruimte voor de iCloud-ronde die na het tonen van een beheerpagina kan lopen. */
export const maxDuration = 60;

export const metadata: Metadata = {
  title: { default: "Beheer", template: "%s · Beheer NovaLuxe" },
  robots: { index: false, follow: false },
};

/*
 * Beheeromgeving voor Jessie: rustig, groot en zonder technische termen.
 * De sessie wordt per pagina gecontroleerd (requireAdmin); deze layout toont
 * alleen het menu als iemand is ingelogd.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line px-gutter py-4">
        <p className="flex items-center gap-3 text-small">
          <Image src={monogram} alt="NovaLuxe" className="h-9 w-auto" sizes="64px" loading="eager" />
          <span className="text-ink-soft">Beheer</span>
        </p>
        <Suspense fallback={null}>
          <AdminNav />
        </Suspense>
      </header>
      <main id="inhoud" className="flex-1 px-gutter py-10 md:py-14">
        {children}
      </main>
    </div>
  );
}

const menu = [
  { href: "/admin", label: "Vandaag" },
  { href: "/admin/afspraken", label: "Afspraken" },
  { href: "/admin/berichten", label: "Berichten" },
  { href: "/admin/fotos", label: "Foto's" },
  { href: "/admin/behandelingen", label: "Behandelingen" },
  { href: "/admin/openingstijden", label: "Openingstijden" },
  { href: "/admin/instellingen", label: "Instellingen" },
  { href: "/admin/icloud", label: "iCloud" },
  { href: "/admin/email", label: "E-mail" },
  { href: "/admin/account", label: "Account" },
] as const;

async function AdminNav() {
  const admin = await getCurrentAdmin();
  if (!admin) return null;
  const [openRequests, unreadMessages, drifts, failedMails] = await Promise.all([
    countOpenRequests(),
    countUnreadMessages(),
    countDrifts(),
    countFailedMails(),
  ]);
  // Na het tonen van de pagina: de iCloud-agenda bijwerken (als dat een paar
  // minuten geleden is) en mails die nog weg moeten opnieuw proberen.
  after(() => syncCalendarIfStale().catch(() => undefined));
  after(() => deliverPendingMail().catch(() => undefined));

  const counts: Partial<Record<(typeof menu)[number]["href"], Omit<AdminNavItem, "href" | "label">>> = {
    "/admin/afspraken": { count: openRequests, countLabel: openRequests === 1 ? "nieuwe aanvraag" : "nieuwe aanvragen" },
    "/admin/berichten": { count: unreadMessages, countLabel: unreadMessages === 1 ? "nieuw bericht" : "nieuwe berichten" },
    "/admin/icloud": { count: drifts, countLabel: drifts === 1 ? "afwijking in de agenda" : "afwijkingen in de agenda" },
    "/admin/email": { count: failedMails, countLabel: failedMails === 1 ? "mail niet gelukt" : "mails niet gelukt", alert: true },
  };

  return (
    <nav aria-label="Beheermenu" className="w-full md:w-auto">
      <AdminNavLinks items={menu.map((item) => ({ ...item, ...counts[item.href] }))}>
        <form action={logout}>
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-small font-medium whitespace-nowrap text-ink-soft transition-colors duration-(--duration-quick) hover:border-ink hover:text-ink"
          >
            Uitloggen
          </button>
        </form>
      </AdminNavLinks>
    </nav>
  );
}
