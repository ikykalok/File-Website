"use client";

import { useState } from "react";
import { PixelIcon } from "./PixelIcon";

interface AboutSupportSectionProps {
  apkDownloadUrl: string;
  latestVersion: string | null;
}

const UPI_ID = "7014180967@fam";

export function AboutSupportSection({
  apkDownloadUrl,
  latestVersion,
}: AboutSupportSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUpi = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(UPI_ID);
      } else {
        const el = document.createElement("textarea");
        el.value = UPI_ID;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      className="page-section"
      aria-label="About and Support"
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Left Box: About */}
        <article
          className="glass-box"
          style={{
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <span className="tag tag-maroon" style={{ marginBottom: "14px" }}>
              BUILT BY A STUDENT
            </span>
            <h2 className="headline-md" style={{ marginBottom: "10px" }}>
              Hi, I&apos;m Alok.
            </h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)" }}>
              I&apos;m a student and independent developer who built My File out of a passion for a
              clean, ad-free, offline-first file manager on Android — combining thoughtful design,
              fast storage performance, and open development without corporate clutter.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            <a
              href="https://github.com/ikykalok"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-transparent"
            >
              <PixelIcon name="github" size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.instagram.com/itsalok"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-transparent"
            >
              <PixelIcon name="about" size={16} />
              <span>Instagram</span>
            </a>
          </div>
        </article>

        {/* Right Box: Support & Download */}
        <article
          id="support"
          className="glass-box"
          style={{
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <span className="tag tag-amber" style={{ marginBottom: "14px" }}>
              READY TO EXPLORE?
            </span>
            <h2 className="headline-md" style={{ marginBottom: "10px" }}>
              Get My File on Android.
            </h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)" }}>
              Download the latest verified APK release directly, or fuel independent open-source
              development.{latestVersion ? ` (${latestVersion})` : ""}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
              <a
                href={apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-maroon"
              >
                <PixelIcon name="download" size={16} />
                <span>Download App</span>
              </a>
              <a
                href="https://buymeacoffee.com/ikyk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-amber"
              >
                <PixelIcon name="support" size={16} />
                <span>Buy Me a Coffee</span>
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="btn btn-transparent"
              style={{ width: "100%" }}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <PixelIcon name="check" size={16} />
                  <span>COPIED: {UPI_ID}</span>
                </>
              ) : (
                <>
                  <PixelIcon name="sparkles" size={16} />
                  <span>SUPPORT ({UPI_ID})</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
