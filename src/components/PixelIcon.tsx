"use client";

import React from "react";

export type PixelIconName =
  | "download"
  | "preview"
  | "storage"
  | "vault"
  | "pc"
  | "viewers"
  | "blog"
  | "github"
  | "about"
  | "support"
  | "privacy"
  | "faq"
  | "check"
  | "arrow"
  | "menu"
  | "x"
  | "clock"
  | "sparkles"
  | "shield"
  | "cloud"
  | "folder"
  | "trash"
  | "video"
  | "file";

export function PixelIcon({
  name,
  size = 24,
  className = "",
}: {
  name: PixelIconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<PixelIconName, React.ReactNode> = {
    download: (
      <g fill="currentColor">
        <rect x="4" y="2" width="16" height="2" />
        <rect x="2" y="4" width="2" height="14" />
        <rect x="20" y="4" width="2" height="14" />
        <rect x="4" y="18" width="16" height="2" />
        <rect x="10" y="6" width="4" height="6" />
        <rect x="8" y="10" width="8" height="2" />
        <rect x="9" y="12" width="6" height="2" />
        <rect x="11" y="14" width="2" height="2" />
      </g>
    ),
    preview: (
      <g fill="currentColor">
        <rect x="2" y="3" width="20" height="2" />
        <rect x="2" y="5" width="2" height="12" />
        <rect x="20" y="5" width="2" height="12" />
        <rect x="2" y="17" width="20" height="2" />
        <rect x="6" y="7" width="12" height="8" fill="#FEE8DE" />
        <rect x="8" y="9" width="4" height="2" />
        <rect x="8" y="12" width="8" height="2" />
        <rect x="10" y="19" width="4" height="2" />
        <rect x="7" y="21" width="10" height="2" />
      </g>
    ),
    storage: (
      <g fill="currentColor">
        <rect x="4" y="3" width="16" height="2" />
        <rect x="4" y="5" width="2" height="14" />
        <rect x="18" y="5" width="2" height="14" />
        <rect x="4" y="19" width="16" height="2" />
        <rect x="7" y="7" width="10" height="3" fill="#F8D866" />
        <rect x="7" y="12" width="6" height="2" />
        <rect x="15" y="12" width="2" height="2" />
        <rect x="7" y="16" width="10" height="1" />
      </g>
    ),
    vault: (
      <g fill="currentColor">
        <rect x="3" y="4" width="18" height="16" fill="#F8D866" />
        <rect x="3" y="4" width="18" height="2" />
        <rect x="3" y="18" width="18" height="2" />
        <rect x="3" y="6" width="2" height="12" />
        <rect x="19" y="6" width="2" height="12" />
        <rect x="9" y="8" width="6" height="6" fill="#0F0E13" />
        <rect x="11" y="10" width="2" height="2" fill="#FEE8DE" />
      </g>
    ),
    pc: (
      <g fill="currentColor">
        <rect x="2" y="3" width="20" height="2" />
        <rect x="2" y="5" width="2" height="11" />
        <rect x="20" y="5" width="2" height="11" />
        <rect x="2" y="16" width="20" height="2" />
        <rect x="8" y="18" width="8" height="2" />
        <rect x="6" y="20" width="12" height="2" />
        <rect x="6" y="7" width="12" height="7" fill="#D8E88A" />
        <rect x="10" y="10" width="4" height="2" />
      </g>
    ),
    viewers: (
      <g fill="currentColor">
        <rect x="3" y="3" width="8" height="8" fill="#F8D866" />
        <rect x="13" y="3" width="8" height="8" fill="#E86A4A" />
        <rect x="3" y="13" width="8" height="8" fill="#D8E88A" />
        <rect x="13" y="13" width="8" height="8" fill="#8B73C1" />
        <rect x="3" y="3" width="18" height="2" />
        <rect x="3" y="11" width="18" height="2" />
        <rect x="3" y="19" width="18" height="2" />
        <rect x="3" y="3" width="2" height="18" />
        <rect x="11" y="3" width="2" height="18" />
        <rect x="19" y="3" width="2" height="18" />
      </g>
    ),
    blog: (
      <g fill="currentColor">
        <rect x="5" y="2" width="14" height="20" fill="#FEE8DE" />
        <rect x="5" y="2" width="14" height="2" />
        <rect x="5" y="20" width="14" height="2" />
        <rect x="5" y="4" width="2" height="16" />
        <rect x="17" y="4" width="2" height="16" />
        <rect x="8" y="7" width="8" height="2" />
        <rect x="8" y="11" width="8" height="2" />
        <rect x="8" y="15" width="5" height="2" />
      </g>
    ),
    github: (
      <g fill="currentColor">
        <rect x="8" y="2" width="8" height="2" />
        <rect x="6" y="4" width="12" height="2" />
        <rect x="4" y="6" width="16" height="8" />
        <rect x="6" y="14" width="4" height="4" />
        <rect x="14" y="14" width="4" height="4" />
        <rect x="8" y="18" width="2" height="4" />
        <rect x="14" y="18" width="2" height="4" />
        <rect x="9" y="8" width="2" height="2" fill="#FEE8DE" />
        <rect x="13" y="8" width="2" height="2" fill="#FEE8DE" />
      </g>
    ),
    about: (
      <g fill="currentColor">
        <rect x="4" y="4" width="16" height="16" fill="#8B73C1" />
        <rect x="4" y="4" width="16" height="2" />
        <rect x="4" y="18" width="16" height="2" />
        <rect x="4" y="6" width="2" height="12" />
        <rect x="18" y="6" width="2" height="12" />
        <rect x="11" y="7" width="2" height="2" fill="#FFFFFF" />
        <rect x="11" y="11" width="2" height="5" fill="#FFFFFF" />
      </g>
    ),
    support: (
      <g fill="currentColor">
        <rect x="4" y="6" width="14" height="10" fill="#E86A4A" />
        <rect x="18" y="8" width="3" height="6" />
        <rect x="4" y="16" width="14" height="2" />
        <rect x="6" y="18" width="10" height="2" />
        <rect x="8" y="3" width="2" height="2" />
        <rect x="12" y="3" width="2" height="2" />
      </g>
    ),
    privacy: (
      <g fill="currentColor">
        <rect x="5" y="3" width="14" height="2" />
        <rect x="4" y="5" width="16" height="8" fill="#D8E88A" />
        <rect x="6" y="13" width="12" height="4" fill="#D8E88A" />
        <rect x="8" y="17" width="8" height="2" fill="#D8E88A" />
        <rect x="10" y="19" width="4" height="2" fill="#D8E88A" />
        <rect x="10" y="8" width="4" height="6" />
      </g>
    ),
    faq: (
      <g fill="currentColor">
        <rect x="4" y="4" width="16" height="16" fill="#F8D866" />
        <rect x="4" y="4" width="16" height="2" />
        <rect x="4" y="18" width="16" height="2" />
        <rect x="4" y="6" width="2" height="12" />
        <rect x="18" y="6" width="2" height="12" />
        <rect x="9" y="7" width="6" height="2" />
        <rect x="13" y="9" width="2" height="2" />
        <rect x="11" y="11" width="2" height="2" />
        <rect x="11" y="15" width="2" height="2" />
      </g>
    ),
    check: (
      <g fill="currentColor">
        <rect x="4" y="12" width="2" height="2" />
        <rect x="6" y="14" width="2" height="2" />
        <rect x="8" y="16" width="2" height="2" />
        <rect x="10" y="14" width="2" height="2" />
        <rect x="12" y="12" width="2" height="2" />
        <rect x="14" y="10" width="2" height="2" />
        <rect x="16" y="8" width="2" height="2" />
        <rect x="18" y="6" width="2" height="2" />
      </g>
    ),
    arrow: (
      <g fill="currentColor">
        <rect x="4" y="11" width="12" height="2" />
        <rect x="14" y="9" width="2" height="2" />
        <rect x="16" y="11" width="2" height="2" />
        <rect x="14" y="13" width="2" height="2" />
        <rect x="12" y="7" width="2" height="2" />
        <rect x="12" y="15" width="2" height="2" />
      </g>
    ),
    menu: (
      <g fill="currentColor">
        <rect x="3" y="6" width="18" height="2" />
        <rect x="3" y="11" width="18" height="2" />
        <rect x="3" y="16" width="18" height="2" />
      </g>
    ),
    x: (
      <g fill="currentColor">
        <rect x="5" y="5" width="2" height="2" />
        <rect x="7" y="7" width="2" height="2" />
        <rect x="9" y="9" width="2" height="2" />
        <rect x="11" y="11" width="2" height="2" />
        <rect x="13" y="13" width="2" height="2" />
        <rect x="15" y="15" width="2" height="2" />
        <rect x="17" y="17" width="2" height="2" />
        <rect x="17" y="5" width="2" height="2" />
        <rect x="15" y="7" width="2" height="2" />
        <rect x="13" y="9" width="2" height="2" />
        <rect x="9" y="13" width="2" height="2" />
        <rect x="7" y="15" width="2" height="2" />
        <rect x="5" y="17" width="2" height="2" />
      </g>
    ),
    clock: (
      <g fill="currentColor">
        <rect x="4" y="4" width="16" height="16" fill="#FEE8DE" />
        <rect x="4" y="4" width="16" height="2" />
        <rect x="4" y="18" width="16" height="2" />
        <rect x="4" y="6" width="2" height="12" />
        <rect x="18" y="6" width="2" height="12" />
        <rect x="11" y="7" width="2" height="6" />
        <rect x="11" y="11" width="5" height="2" />
      </g>
    ),
    sparkles: (
      <g fill="currentColor">
        <rect x="11" y="3" width="2" height="4" />
        <rect x="11" y="17" width="2" height="4" />
        <rect x="3" y="11" width="4" height="2" />
        <rect x="17" y="11" width="4" height="2" />
        <rect x="9" y="9" width="6" height="6" fill="#F8D866" />
      </g>
    ),
    shield: (
      <g fill="currentColor">
        <rect x="5" y="3" width="14" height="2" />
        <rect x="4" y="5" width="16" height="8" fill="#D8E88A" />
        <rect x="6" y="13" width="12" height="4" fill="#D8E88A" />
        <rect x="8" y="17" width="8" height="2" fill="#D8E88A" />
        <rect x="10" y="19" width="4" height="2" fill="#D8E88A" />
        <rect x="8" y="9" width="2" height="2" />
        <rect x="10" y="11" width="2" height="2" />
        <rect x="12" y="9" width="2" height="2" />
        <rect x="14" y="7" width="2" height="2" />
      </g>
    ),
    cloud: (
      <g fill="currentColor">
        <rect x="6" y="8" width="10" height="2" />
        <rect x="4" y="10" width="14" height="6" fill="#C7A7CE" />
        <rect x="6" y="16" width="12" height="2" />
      </g>
    ),
    folder: (
      <g fill="currentColor">
        <rect x="3" y="5" width="7" height="2" />
        <rect x="3" y="7" width="18" height="12" fill="#F8D866" />
        <rect x="3" y="7" width="18" height="2" />
        <rect x="3" y="17" width="18" height="2" />
        <rect x="3" y="9" width="2" height="8" />
        <rect x="19" y="9" width="2" height="8" />
      </g>
    ),
    trash: (
      <g fill="currentColor">
        <rect x="8" y="3" width="8" height="2" />
        <rect x="4" y="5" width="16" height="2" />
        <rect x="6" y="7" width="12" height="12" fill="#E86A4A" />
        <rect x="9" y="9" width="2" height="8" fill="#FEE8DE" />
        <rect x="13" y="9" width="2" height="8" fill="#FEE8DE" />
      </g>
    ),
    video: (
      <g fill="currentColor">
        <rect x="3" y="5" width="13" height="14" fill="#8B73C1" />
        <rect x="16" y="9" width="5" height="6" />
        <rect x="7" y="9" width="2" height="6" fill="#FEE8DE" />
        <rect x="9" y="11" width="2" height="2" fill="#FEE8DE" />
      </g>
    ),
    file: (
      <g fill="currentColor">
        <rect x="5" y="2" width="10" height="2" />
        <rect x="5" y="4" width="14" height="18" fill="#FEE8DE" />
        <rect x="5" y="4" width="2" height="16" />
        <rect x="17" y="8" width="2" height="12" />
        <rect x="5" y="20" width="14" height="2" />
        <rect x="13" y="4" width="2" height="4" />
        <rect x="15" y="6" width="4" height="2" />
      </g>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={{ imageRendering: "pixelated", shapeRendering: "crispEdges", flexShrink: 0 }}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
