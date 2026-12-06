import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation, useRouterState } from "@tanstack/react-router";
import { AdsenseUnit } from "./AdsenseUnit";

/** Adds ads between complete content sections, never inside controls or cards. */
export function SectionAds() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const pending = useRouterState({ select: (state) => state.isLoading });
  const [hosts, setHosts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    setHosts([]);
    if (pending) return;
    const content = document.querySelector("[data-page-content]");
    if (!content) return;
    const created: HTMLElement[] = [];
    const placed = new WeakSet<Element>();
    let timer = 0;

    const build = () => {
      const insert = (anchor: Element, before: boolean) => {
        if (placed.has(anchor) || !anchor.getClientRects().length) return;
        if (anchor.closest("[aria-label='Advertisement'], [data-section-ad], form, details, dialog, nav, aside")) return;
        placed.add(anchor);
        const neighbor = before ? anchor.previousElementSibling : anchor.nextElementSibling;
        if (neighbor?.matches("[data-section-ad], [aria-label='Advertisement']") ||
            neighbor?.querySelector(".adsbygoogle") ||
            (!before && anchor.lastElementChild?.querySelector(".adsbygoogle"))) return;
        const host = document.createElement("div");
        host.dataset.sectionAd = "true";
        host.className = "not-prose mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6";
        if (before) anchor.before(host);
        else anchor.after(host);
        created.push(host);
      };

      content.querySelectorAll("section").forEach((section) => {
        // A section nested in another section is a card, not a page boundary.
        if (section.parentElement?.closest("section") || !section.querySelector("h1, h2")) return;
        insert(section, false);
      });
      content.querySelectorAll("h2").forEach((heading) => {
        if (heading.closest("section")) return;
        const article = heading.closest(".prose-article, article");
        let anchor: Element = heading;
        if (article) {
          while (anchor.parentElement && anchor.parentElement !== article) anchor = anchor.parentElement;
        }
        // Before a heading is the end of the preceding complete prose block.
        insert(anchor, true);
      });
      setHosts((previous) => previous.length === created.length ? previous : [...created]);
    };

    const observer = new MutationObserver((records) => {
      if (!records.some((record) => record.target instanceof Element &&
          !record.target.closest("[data-section-ad], [aria-label='Advertisement']"))) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 400);
    });
    // Let lazy route hydration finish before adding portal targets.
    const start = window.setTimeout(() => {
      build();
      observer.observe(content, { childList: true, subtree: true });
    }, 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(start);
      window.clearTimeout(timer);
      created.forEach((host) => host.remove());
    };
  }, [pathname, pending]);

  return <>{hosts.filter((host) => host.isConnected).map((host, index) => createPortal(
    <AdsenseUnit kind="display" />, host, `${pathname}-section-${index}`,
  ))}</>;
}