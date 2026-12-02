import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { after } from "next/server";
import { Suspense } from "react";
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

  return (
    <nav aria-label="Beheermenu" className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-small">
      {menu.map((item) => (
        <Link key={item.href} href={item.href} className="font-medium hover:text-bronze-deep">
          {item.label}
          {item.href === "/admin/afspraken" && openRequests > 0 && (
            <span className="ml-1.5 figures text-bronze-deep">
              ({openRequests}
              <span className="sr-only"> {openRequests === 1 ? "nieuwe aanvraag" : "nieuwe aanvragen"}</span>)
            </span>
          )}
          {item.href === "/admin/icloud" && drifts > 0 && (
            <span className="ml-1.5 figures text-bronze-deep">
              ({drifts}
              <span className="sr-only"> {drifts === 1 ? "afwijking in de agenda" : "afwijkingen in de agenda"}</span>)
            </span>
          )}
          {item.href === "/admin/email" && failedMails > 0 && (
            <span className="ml-1.5 figures text-alert">
              ({failedMails}
              <span className="sr-only"> {failedMails === 1 ? "mail niet gelukt" : "mails niet gelukt"}</span>)
            </span>
          )}
          {item.href === "/admin/berichten" && unreadMessages > 0 && (
            <span className="ml-1.5 figures text-bronze-deep">
              ({unreadMessages}
              <span className="sr-only"> {unreadMessages === 1 ? "nieuw bericht" : "nieuwe berichten"}</span>)
            </span>
          )}
        </Link>
      ))}
      <form action={logout}>
        <button type="submit" className="text-ink-soft underline underline-offset-4 hover:text-ink">
          Uitloggen
        </button>
      </form>
    </nav>
  );
}
