"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_LATEST_RELEASE_FALLBACK, GITHUB_REPO_URL } from "@/lib/github";

interface SiteHeaderProps {
  apkDownloadUrl?: string;
}

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Preview", href: "/#experience" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
] as const;

export function SiteLogo({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="My File home">
      <img
        src="/assets/my-file-logo.png?v=2"
        alt="My File Android File Manager icon"
        width={34}
        height={34}
        className="brand-icon"
      />
      <span className="brand-wordmark">
        My<span>File</span>
      </span>
    </Link>
  );
}

export function SiteHeader({ apkDownloadUrl = GITHUB_LATEST_RELEASE_FALLBACK }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const initialIndex = pathname?.startsWith("/blog") ? 3 : 0;
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    setActiveIndex(pathname?.startsWith("/blog") ? 3 : 0);
  }, [pathname]);

  const moveIndicatorTo = useCallback((index: number) => {
    const track = trackRef.current;
    const target = linkRefs.current[index];
    if (!track || !target) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    setPillStyle({
      left: targetRect.left - trackRect.left,
      width: targetRect.width,
      opacity: 1,
    });
  }, []);

  const refresh = useCallback(() => {
    moveIndicatorTo(activeIndex);
  }, [activeIndex, moveIndicatorTo]);

  const setCurrent = useCallback(
    (index: number) => {
      setActiveIndex(index);
      moveIndicatorTo(index);
    },
    [moveIndicatorTo]
  );

  useEffect(() => {
    refresh();
    const track = trackRef.current;
    let ro: ResizeObserver | null = null;
    if (track && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => refresh());
      ro.observe(track);
    }
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => refresh()).catch(() => {});
    }
    return () => {
      ro?.disconnect();
    };
  }, [refresh]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`lg-nav-shell ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="lg-navbar" data-tone="light" aria-label="Primary navigation">
        <SiteLogo href="/" />

        <div
          ref={trackRef}
          className="lg-nav-track"
          onPointerLeave={() => moveIndicatorTo(activeIndex)}
        >
          <span
            className="lg-indicator"
            aria-hidden="true"
            style={{
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          />
          {NAV_ITEMS.map((item, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                className="lg-nav-link"
                aria-current={isCurrent ? "page" : undefined}
                onPointerEnter={() => moveIndicatorTo(idx)}
                onFocus={() => moveIndicatorTo(idx)}
                onClick={() => setCurrent(idx)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="nav-actions">
          <a
            className="nav-github"
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 1.9a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 6.9A4.8 4.8 0 0 0 8 18v4" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            className="btn btn-primary btn-sm"
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Download</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          type="button"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <path d="m6 6 12 12" />
                <path d="m18 6-12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-nav-sheet" className="lg-mobile-sheet" role="dialog" aria-label="Mobile menu">
          <div className="lg-mobile-links">
            {NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={activeIndex === idx ? "page" : undefined}
                onClick={() => {
                  setCurrent(idx);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="lg-mobile-actions">
            <a
              className="btn btn-secondary btn-sm"
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              GitHub
            </a>
            <a
              className="btn btn-primary btn-sm"
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Download APK
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
