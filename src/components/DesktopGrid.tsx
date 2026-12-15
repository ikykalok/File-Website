"use client";

import React from "react";
import Link from "next/link";
import { PixelIcon, type PixelIconName } from "./PixelIcon";

interface DesktopIconItem {
  label: string;
  icon: PixelIconName;
  href: string;
  external?: boolean;
  badge?: string;
}

export function DesktopGrid({
  apkDownloadUrl,
  githubUrl,
}: {
  apkDownloadUrl: string;
  githubUrl: string;
}) {
  const icons: DesktopIconItem[] = [
    {
      label: "Download APK",
      icon: "download",
      href: apkDownloadUrl,
      external: true,
      badge: "FREE",
    },
    { label: "App Preview", icon: "preview", href: "#preview" },
    { label: "Storage Analyzer", icon: "storage", href: "#storage" },
    { label: "Offline Vault", icon: "vault", href: "#features" },
    { label: "PC Access", icon: "pc", href: "#features" },
    { label: "Built-in Viewers", icon: "viewers", href: "#features" },
    { label: "Blog", icon: "blog", href: "/blog" },
    { label: "GitHub", icon: "github", href: githubUrl, external: true },
    { label: "About", icon: "about", href: "#about" },
    { label: "Support", icon: "support", href: "#support" },
    { label: "Privacy", icon: "privacy", href: "/privacy" },
    { label: "FAQ", icon: "faq", href: "#faq" },
  ];

  return (
    <div className="desktop-grid" role="navigation" aria-label="My File Desktop Shortcuts">
      {icons.map((item) => {
        const content = (
          <>
            <div style={{ position: "relative" }}>
              <PixelIcon name={item.icon} size={40} className="desktop-icon-img" />
              {item.badge && (
                <span
                  className="chip chip-lime"
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-10px",
                    fontSize: "7px",
                    padding: "2px 5px",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <span className="desktop-icon-label">{item.label}</span>
          </>
        );

        if (item.external) {
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="desktop-icon"
            >
              {content}
            </a>
          );
        }

        if (item.href.startsWith("/")) {
          return (
            <Link key={item.label} href={item.href} className="desktop-icon">
              {content}
            </Link>
          );
        }

        return (
          <a key={item.label} href={item.href} className="desktop-icon">
            {content}
          </a>
        );
      })}
    </div>
  );
}
