import { Link } from "@tanstack/react-router";
import { Home, Phone } from "lucide-react";
import { PHONE_DISPLAY, SITE_NAME, telUrl } from "@/lib/contacts";
import { NAV } from "@/lib/nav";
import brandLogo from "@/assets/brands/perepela-stavropolya.jpg";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-3 sm:px-4">
        <div className="flex items-center justify-between gap-2 py-2.5 sm:gap-3 lg:py-3">
          <Link
            to="/"
            aria-label={`${SITE_NAME} — вернуться на главную`}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-primary/25 bg-primary/5 px-2 py-1.5 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-3 sm:px-3"
          >
            <img
              src={brandLogo}
              alt={`Логотип «${SITE_NAME}»`}
              className="h-10 w-10 shrink-0 rounded-full border border-border bg-card object-cover sm:h-11 sm:w-11"
            />
            <span className="min-w-0">
              <span className="title-shimmer block whitespace-nowrap font-serif text-[clamp(15px,4.35vw,24px)] font-bold leading-tight">
                {SITE_NAME}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-primary sm:text-xs">
                <Home className="h-3 w-3" aria-hidden="true" />
                Вернуться на главную
              </span>
            </span>
          </Link>
          <a
            href={telUrl()}
            aria-label={`Позвонить ${PHONE_DISPLAY}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground sm:w-auto sm:px-4"
          >
            <Phone className="h-5 w-5" />
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          </a>
        </div>
        <nav aria-label="Разделы сайта" className="-mx-3 overflow-x-auto px-3 pb-2.5 [scrollbar-width:none] sm:-mx-4 sm:px-4 [&::-webkit-scrollbar]:hidden">
          <ul className="flex gap-2 lg:justify-center">
            {NAV.map((n) => (
              <li key={n.to} className="shrink-0">
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-[15px] font-medium text-foreground transition-colors hover:border-primary"
                  activeProps={{ className: "!border-primary !bg-primary !text-primary-foreground" }}
                >
                  {n.to === "/" && <Home className="h-4 w-4" aria-hidden="true" />}
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
