import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { PushPrompt } from "@/components/push/PushPrompt";
import { MgidWidget } from "@/components/ads/MgidWidget";
import { ArticleMgidAds } from "@/components/ads/ArticleMgidAds";
import { AdsenseUnit } from "@/components/ads/AdsenseUnit";
import { SectionAds } from "@/components/ads/SectionAds";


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

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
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
      { name: "google-site-verification", content: "oStqnZ9sPvwgR5ldfdqT_uXGR8FlSi4znLN03L1XHA4" },
      { name: "google-site-verification", content: "RKWGJNwcCsauhMH2s6doxaynuD0B6QG2XzmCzZ-_Kwc" },
      { name: "monetag", content: "3517b0b8785638c2b43ace63f2313f77" },

      { title: "8th CPC Calculator — 8th Pay Commission salary calculator" },
      {
        name: "description",
        content:
          "Advanced 8th Pay Commission salary, pension and arrear calculators for Indian Central Government employees. Live fitment-factor projections in a modern fintech-style dashboard.",
      },
      { name: "author", content: "8th CPC Calculator" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot-news", content: "index, follow" },
      { property: "og:site_name", content: "8th CPC Calculator" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "8th CPC Calculator — 8th Pay Commission salary calculator" },
      { name: "twitter:title", content: "8th CPC Calculator — 8th Pay Commission salary calculator" },
      { property: "og:description", content: "Estimate revised basic pay, pension, DA, HRA and arrears with transparent 8th Pay Commission planning scenarios." },
      { name: "twitter:description", content: "Estimate revised basic pay, pension, DA, HRA and arrears with transparent 8th Pay Commission planning scenarios." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700&family=Urbanist:wght@600;700;800&display=swap",
      },
    ],
    scripts: [
      // MGID PAUSED: { async: true, src: "https://jsc.mgid.com/site/1108054.js" },
      {
        type: "text/javascript",
        children: `(function(){try{var t=localStorage.getItem('cpc-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-E7J9MWC6FQ",
      },
      {
        type: "text/javascript",
        children: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-E7J9MWC6FQ');`,
      },
      {
        async: true,
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3146184997876133",
        crossOrigin: "anonymous",
      },
      // ===== Monetag ads PAUSED (request: pause all Monetag ads) =====
      // To re-enable, uncomment the three blocks below.
      // {
      //   async: true,
      //   src: "https://quge5.com/88/tag.min.js",
      //   "data-zone": "275863",
      //   "data-cfasync": "false",
      // },
      // {
      //   type: "text/javascript",
      //   children: `(function(s){s.dataset.zone='11746375',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`,
      // },
      // {
      //   type: "text/javascript",
      //   children: `(function(s){s.dataset.zone='11921357',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`,
      // },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "8th CPC Calculator",
          url: "https://paycommissionnews.co.in",
          inLanguage: ["en-IN", "hi-IN"],
          description:
            "Salary, pension and arrear calculators for the 8th Central Pay Commission.",
          publisher: { "@id": "https://paycommissionnews.co.in/#organization" },
          potentialAction: {
            "@type": "SearchAction",
            target: "https://paycommissionnews.co.in/blog?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsMediaOrganization",
          "@id": "https://paycommissionnews.co.in/#organization",
          name: "8th CPC Calculator",
          url: "https://paycommissionnews.co.in",
          logo: {
            "@type": "ImageObject",
            url: "https://paycommissionnews.co.in/favicon.ico",
          },
          description:
            "Independent coverage, calculators and explainers on the 8th Central Pay Commission for Indian government employees and pensioners.",
          publishingPrinciples: "https://paycommissionnews.co.in/editorial-policy",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "editorial",
            url: "https://paycommissionnews.co.in/contact",
          },
        }),
      },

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
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <section aria-label="Header advertisement" className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
          <MgidWidget widgetId="2091789" />
        </section>
        <div className="w-full flex-1">
          <div className="mx-auto flex w-full max-w-[1720px] items-start gap-6 xl:px-6">
            <main className="min-w-0 flex-1 pb-20 md:pb-0">
              <MgidWidget widgetId="2091791" className="px-4 sm:px-6" />
              <AdsenseUnit kind="display" className="px-4 sm:px-6" />
              <div data-page-content><Outlet /></div>
              <AdsenseUnit kind="multiplex" className="px-4 sm:px-6" />
              <MgidWidget widgetId="2091781" className="px-4 sm:px-6" />
            </main>
            <aside aria-label="Right sidebar advertisement" className="hidden w-[300px] shrink-0 xl:block">
              <MgidWidget widgetId="2091792" />
              <AdsenseUnit kind="display" />
              <AdsenseUnit kind="display" />
              <AdsenseUnit kind="display" />
            </aside>
          </div>
        </div>
        <Footer />
        <MobileNav />
        <PushPrompt />
        <ArticleMgidAds />
        <SectionAds />

      </div>

    </QueryClientProvider>
  );
}
