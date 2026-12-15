"use client";

import React, { useState } from "react";
import { PixelIcon } from "./PixelIcon";

interface OsToastProps {
  apkDownloadUrl: string;
  latestVersion: string | null;
}

export function OsToast({ apkDownloadUrl, latestVersion }: OsToastProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      className="os-toast"
      role="status"
      aria-live="polite"
      aria-label="Welcome and release notification"
    >
      <img
        src="/images/avatar-alok.png"
        alt="Alok"
        width={32}
        height={32}
        className="os-toast-avatar"
      />
      <div className="os-toast-content">
        <div className="os-toast-title">
          {latestVersion ? `RELEASE ${latestVersion}` : "MY FILE OS READY"}
        </div>
        <div className="os-toast-message">
          Free, offline-first Android file manager. No ads, no tracking, 7 cloud drives &amp; 4 network protocols.
        </div>
        <div className="os-toast-actions">
          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-toast-btn primary"
          >
            GET APK
          </a>
          <a href="#preview" className="os-toast-btn">
            TRY DEMO
          </a>
        </div>
      </div>
      <button
        type="button"
        className="os-toast-close"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss notification"
      >
        <PixelIcon name="x" size={10} />
      </button>
    </aside>
  );
}
