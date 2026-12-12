import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isHome = normalizedPath === "/" || normalizedPath === "/index";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        {!isHome && (
          <div className="mx-auto max-w-5xl px-4 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-4 py-2.5 text-base font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Вернуться на главную
            </Link>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
