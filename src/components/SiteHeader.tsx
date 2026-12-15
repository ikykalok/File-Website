"use client";

import { useState } from "react";
import Link from "next/link";
import { PixelIcon } from "./PixelIcon";
import {
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/github";

interface SiteHeaderProps {
  apkDownloadUrl?: string;
  latestVersion?: string | null;
}

export function SiteHeader({
  apkDownloadUrl = GITHUB_LATEST_RELEASE_FALLBACK,
  latestVersion = null,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-nav-wrap" role="banner">
      <div className="site-nav">
        <div className="site-nav-left">
          <Link href="/" className="site-brand" aria-label="My File Home">
            <img
              src="/assets/my-file-logo.png?v=2"
              alt="My File app icon"
              width={32}
              height={32}
              style={{
                width: "32px",
                height: "32px",
                objectFit: "contain",
                border: "1.5px solid var(--ink-border)",
                borderRadius: "2px",
                background: "#FFFFFF",
                flexShrink: 0,
              }}
            />
            <span>MY FILE</span>
          </Link>

          <span className="site-brand-divider" aria-hidden="true" />

          <nav className="site-nav-links" aria-label="Primary navigation">
            <Link href="/">HOME</Link>
            <Link href="/#features">FEATURES</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/blog">BLOG</Link>
            <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
              RELEASES
            </a>
            <Link href="/#about">ABOUT</Link>
          </nav>
        </div>

        <div className="site-nav-right">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink btn-sm"
          >
            <PixelIcon name="github" size={14} />
            <span>OSS</span>
          </a>
          <span className="tag tag-transparent" style={{ minHeight: "32px" }}>
            <span className="status-dot" aria-hidden="true" />
            <span>AD-FREE</span>
          </span>
          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-amber btn-sm"
          >
            <PixelIcon name="download" size={14} />
            <span>{latestVersion ? `GET ${latestVersion}` : "GET APK"}</span>
          </a>
        </div>

        <button
          type="button"
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <PixelIcon name={menuOpen ? "x" : "menu"} size={18} />
        </button>
      </div>

      <div className={`nav-mobile-drawer ${menuOpen ? "open" : ""}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>
          HOME
        </Link>
        <Link href="/#features" onClick={() => setMenuOpen(false)}>
          FEATURES
        </Link>
        <Link href="/#faq" onClick={() => setMenuOpen(false)}>
          FAQ
        </Link>
        <Link href="/blog" onClick={() => setMenuOpen(false)}>
          BLOG
        </Link>
        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          RELEASES
        </a>
        <Link href="/#about" onClick={() => setMenuOpen(false)}>
          ABOUT
        </Link>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", paddingTop: "6px" }}>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink btn-sm"
          >
            <PixelIcon name="github" size={14} />
            <span>OSS</span>
          </a>
          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-amber btn-sm"
          >
            <PixelIcon name="download" size={14} />
            <span>{latestVersion ? `GET ${latestVersion}` : "GET APK"}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
