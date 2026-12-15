"use client";

import React from "react";

interface OsWindowProps {
  title: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function OsWindow({
  title,
  badge,
  children,
  className = "",
  id,
}: OsWindowProps) {
  return (
    <section id={id} className={`os-window ${className}`.trim()}>
      <div className="os-window-titlebar">
        <div className="os-window-controls" aria-hidden="true">
          <span className="os-window-control close" />
          <span className="os-window-control minimize" />
          <span className="os-window-control maximize" />
        </div>
        <span style={{ flex: 1, textAlign: "center", fontWeight: 700 }}>{title}</span>
        {badge ? <div>{badge}</div> : <div style={{ width: "48px" }} />}
      </div>
      <div className="os-window-content">{children}</div>
    </section>
  );
}
