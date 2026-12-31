import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Xylo Mining" },
      { name: "description", content: "GoMining and Bitcoin content from Xylo Mining." },
      { name: "author", content: "Xylo Mining" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Inter is used on every screen size (see styles.css).
      ...["inter-latin-400-normal", "inter-latin-500-normal"].map((f) => ({
        rel: "preload", as: "font", type: "font/woff2", href: `/fonts/${f}.woff2`, crossOrigin: "anonymous" as const,
      })),
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48 32x32 16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* GoatCounter analytics */}        <script data-goatcounter="https://xylomining.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>        {/* Google AdSense auto ads */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3804011887904186" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/* GoatCounter outbound-click events, labelled by destination (e.g. click-gomining-referral, click-youtube, click-x). Delegated so it covers every link/button, including SPA-rendered ones; add data-track="label" to a key button to label it explicitly. No-ops if count.js is blocked. */ function trackOutboundClicks() { const onClick = (event: MouseEvent) => { const el = (event.target as Element | null)?.closest?.("a[href], [data-track]") as HTMLElement | null; if (!el) return; let label = el.dataset.track ?? ""; if (!label) { const anchor = el as HTMLAnchorElement; let url: URL; try { url = new URL(anchor.href); } catch { return; } if (url.origin === window.location.origin) return; const host = url.hostname.startsWith("www.") ? url.hostname.slice(4) : url.hostname; label = host.endsWith("gomining.com") ? "gomining-referral" : host.includes("youtube") || host === "youtu.be" ? "youtube" : host === "x.com" || host === "twitter.com" ? "x" : host.split(".").slice(0, -1).join("-") || host; } const gc = (window as unknown as { goatcounter?: { count?: (opts: { path: string; title?: string; event: boolean }) => void } }).goatcounter; try { gc?.count?.({ path: `click-${label}`, title: el.textContent?.trim().slice(0, 80) || label, event: true }); } catch { /* analytics must never break navigation */ } }; document.addEventListener("click", onClick, true); return () => document.removeEventListener("click", onClick, true); } function RootComponent() { useEffect(trackOutboundClicks, []);
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
