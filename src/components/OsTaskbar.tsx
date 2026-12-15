"use client";

import React from "react";
import Link from "next/link";
import { PixelIcon } from "./PixelIcon";

interface OsTaskbarProps {
  apkDownloadUrl: string;
  githubUrl: string;
  releasesUrl: string;
}

export function OsTaskbar({
  apkDownloadUrl,
  githubUrl,
  releasesUrl,
}: OsTaskbarProps) {
  return (
    <footer className="os-taskbar" role="contentinfo">
      <div className="os-taskbar-start">
        <a href="#top" className="os-taskbar-start-btn" aria-label="Scroll to top">
          <img
            src="/assets/my-file-logo.png?v=2"
            alt="My File logo"
            width={16}
            height={16}
            style={{ width: "16px", height: "16px", objectFit: "contain" }}
          />
          <span>START</span>
        </a>
        <span>© {new Date().getFullYear()} MY FILE · ALOK</span>
      </div>

      <div className="os-taskbar-links">
        <a href="#features">Features</a>
        <a href="#preview">Preview</a>
        <Link href="/blog">Blog</Link>
        <a href={apkDownloadUrl} target="_blank" rel="noopener noreferrer">
          Download
        </a>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={releasesUrl} target="_blank" rel="noopener noreferrer">
          Releases
        </a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>

      <div className="os-taskbar-tray">
        <span className="os-status-pill lime">OPEN SOURCE</span>
        <span className="os-taskbar-clock">ANDROID 5.0+</span>
      </div>
    </footer>
  );
}
