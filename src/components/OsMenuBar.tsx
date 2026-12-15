"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PixelIcon } from "./PixelIcon";

interface OsMenuBarProps {
  latestVersion: string | null;
  apkDownloadUrl: string;
  githubUrl: string;
}

export function OsMenuBar({
  latestVersion,
  apkDownloadUrl,
  githubUrl,
}: OsMenuBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>("12:00 IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setIstTime(`${formatter.format(now)} IST`);
      } catch {
        const now = new Date();
        setIstTime(
          `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
        );
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="os-menubar" role="banner">
      <div className="os-menubar-left">
        <Link href="/" className="os-menubar-brand" aria-label="My File OS Home">
          <img
            src="/images/avatar-alok.png"
            alt="Alok avatar"
            width={28}
            height={28}
            className="os-menubar-avatar"
          />
          <span className="os-menubar-title">MY FILE OS</span>
        </Link>

        <nav
          className={`os-menubar-nav ${menuOpen ? "open" : ""}`}
          aria-label="Primary OS navigation"
        >
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#preview" onClick={() => setMenuOpen(false)}>
            Preview
          </a>
          <a href="#storage" onClick={() => setMenuOpen(false)}>
            Storage
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
          <Link href="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </Link>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </nav>
      </div>

      <div className={`os-menubar-right ${menuOpen ? "open" : ""}`}>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="os-status-pill maroon"
        >
          OPEN SOURCE
        </a>
        <span className="os-status-pill lime">FREE</span>
        <a
          href={apkDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="os-status-pill butter"
        >
          <PixelIcon name="download" size={12} />
          <span>{latestVersion ? `APK ${latestVersion}` : "DOWNLOAD APK"}</span>
        </a>
        <span className="os-clock" aria-label="Indian Standard Time">
          {istTime}
        </span>
      </div>

      <button
        type="button"
        className="os-menubar-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close OS menu" : "Open OS menu"}
        aria-expanded={menuOpen}
      >
        <PixelIcon name={menuOpen ? "x" : "menu"} size={18} />
      </button>
    </header>
  );
}
