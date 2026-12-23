"use client";

import { useState } from "react";
import Link from "next/link";
import { EditorialIcon } from "./EditorialIcon";
import {
  GITHUB_LATEST_RELEASE_FALLBACK,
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
    <>
      {/* Top Fjord Green GitHub Star Bar */}
      <div className="github-star-bar">
        <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
          <span>Like My File? Star it on GitHub, it really helps.</span>
          <strong>★ Star on GitHub &rarr;</strong>
        </a>
      </div>

      {/* Floating Rounded Editorial Navbar */}
      <header className="nav-outer" role="banner">
        <div className="floating-nav">
          <Link href="/" className="nav-brand" aria-label="My File Home">
            <img
              src="/assets/my-file-logo.png?v=2"
              alt="My File app icon"
              width={28}
              height={28}
              style={{
                width: "28px",
                height: "28px",
                objectFit: "contain",
                borderRadius: "6px",
                border: "1px solid rgba(124, 124, 116, 0.35)",
                background: "#ffffff",
                flexShrink: 0,
              }}
            />
            <span>My File</span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            <Link href="/#features">Features</Link>
            <Link href="/#storage">Storage</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/blog">Blog</Link>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <Link href="/#about">About</Link>
          </nav>

          <div className="nav-cta-desktop">
            <a
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary button-sm"
            >
              <span>{latestVersion ? `Get My File (${latestVersion})` : "Get My File"}</span>
            </a>
          </div>

          <button
            type="button"
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <EditorialIcon name={menuOpen ? "x" : "menu"} size={18} />
          </button>
        </div>

        <div className={`nav-mobile-drawer ${menuOpen ? "open" : ""}`}>
          <Link href="/#features" onClick={() => setMenuOpen(false)}>
            Features
          </Link>
          <Link href="/#storage" onClick={() => setMenuOpen(false)}>
            Storage
          </Link>
          <Link href="/#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </Link>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            GitHub
          </a>
          <Link href="/#about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <div style={{ paddingTop: "8px" }}>
            <a
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary button-sm"
              style={{ width: "100%" }}
            >
              <EditorialIcon name="download" size={14} />
              <span>{latestVersion ? `Get My File (${latestVersion})` : "Get My File"}</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
