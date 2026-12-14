"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GITHUB_LATEST_RELEASE_FALLBACK, GITHUB_REPO_URL } from "@/lib/github";

interface SiteHeaderProps {
  apkDownloadUrl?: string;
}

export function SiteLogo({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="My File home">
      <img
        src="/assets/my-file-logo.png?v=2"
        alt="My File Android File Manager icon"
        width={36}
        height={36}
        className="brand-icon"
      />
      <span className="brand-wordmark">
        My<span>File</span>
      </span>
    </Link>
  );
}

export function SiteHeader({ apkDownloadUrl = GITHUB_LATEST_RELEASE_FALLBACK }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-bar" aria-label="Primary navigation">
        <SiteLogo href="/" />

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link href="/#features" onClick={() => setMenuOpen(false)}>
            Features
          </Link>
          <Link href="/#experience" onClick={() => setMenuOpen(false)}>
            Storage
          </Link>
          <Link href="/#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </Link>
          <Link href="/#open-source" onClick={() => setMenuOpen(false)}>
            Open source
          </Link>
          <div className="nav-mobile-actions">
            <a
              className="btn btn-secondary"
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              GitHub
            </a>
            <a
              className="btn btn-primary"
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Download APK
            </a>
          </div>
        </div>

        <div className="nav-actions">
          <a
            className="nav-github"
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="16"
              height="16"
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
            <span>Get the app</span>
            <svg
              width="15"
              height="15"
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
          type="button"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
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
    </header>
  );
}
