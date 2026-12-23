"use client";

import { useState } from "react";
import { EditorialIcon } from "./EditorialIcon";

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
    <section id="about" className="page-section" aria-label="About and Support">
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "22px",
        }}
      >
        {/* Left Card: About */}
        <article
          className="paper-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "22px",
          }}
        >
          <div>
            <span className="editorial-pill" style={{ marginBottom: "14px" }}>
              Built by a student
            </span>
            <h2 className="headline-md" style={{ marginBottom: "12px" }}>
              Hi, I&apos;m Alok.
            </h2>
            <p className="body-md" style={{ margin: 0, color: "rgba(42, 40, 37, 0.85)" }}>
              I&apos;m a student and independent developer who built My File out of a passion for a
              clean, ad-free, offline-first file manager on Android — combining thoughtful design,
              fast storage performance, and open development without corporate clutter.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
            <a
              href="https://github.com/ikykalok"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              <EditorialIcon name="github" size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.instagram.com/itsalok"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              <EditorialIcon name="instagram" size={16} />
              <span>Instagram</span>
            </a>
          </div>
        </article>

        {/* Right Card: Support & Download */}
        <article
          id="support"
          className="paper-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "22px",
          }}
        >
          <div>
            <span className="editorial-pill editorial-pill-green" style={{ marginBottom: "14px" }}>
              Ready to explore?
            </span>
            <h2 className="headline-md" style={{ marginBottom: "12px" }}>
              Get My File on Android.
            </h2>
            <p className="body-md" style={{ margin: 0, color: "rgba(42, 40, 37, 0.85)" }}>
              Download the latest verified APK release directly, or fuel independent open-source
              development.{latestVersion ? ` (${latestVersion})` : ""}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
              <a
                href={apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                <EditorialIcon name="download" size={16} />
                <span>Download App</span>
              </a>
              <a
                href="https://buymeacoffee.com/ikyk"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
              >
                <EditorialIcon name="coffee" size={16} />
                <span>Buy Me a Coffee</span>
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="button-secondary"
              style={{
                width: "100%",
                borderColor: copied ? "var(--color-primary)" : undefined,
                color: copied ? "var(--color-primary)" : undefined,
              }}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <EditorialIcon name="check" size={16} />
                  <span>Copied: {UPI_ID}</span>
                </>
              ) : (
                <>
                  <EditorialIcon name="copy" size={16} />
                  <span>Support ({UPI_ID})</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
