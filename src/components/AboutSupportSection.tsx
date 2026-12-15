"use client";

import { useState } from "react";
import { OsWindow } from "./OsWindow";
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
      className="section-wrapper"
      aria-label="About and Support"
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        {/* Left Window: About */}
        <OsWindow
          title="ABOUT_ALOK.TXT"
          badge={<span className="chip chip-maroon">BUILT BY A STUDENT</span>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", height: "100%", justifyContent: "space-between" }}>
            <div>
              <h2 className="headline-md" style={{ marginBottom: "10px" }}>
                Hi, I&apos;m Alok.
              </h2>
              <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.6 }}>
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
                className="btn btn-secondary"
              >
                <PixelIcon name="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.instagram.com/itsalok"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <PixelIcon name="about" size={16} />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </OsWindow>

        {/* Right Window: Support & Download */}
        <OsWindow
          id="support"
          title="SUPPORT_AND_DOWNLOAD.EXE"
          badge={<span className="chip chip-coral">READY TO EXPLORE?</span>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", height: "100%", justifyContent: "space-between" }}>
            <div>
              <h2 className="headline-md" style={{ marginBottom: "10px" }}>
                Get My File on Android.
              </h2>
              <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                Download the latest verified APK release directly, or fuel independent open-source
                development.{latestVersion ? ` (${latestVersion})` : ""}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
                <a
                  href={apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <PixelIcon name="download" size={16} />
                  <span>Download App</span>
                </a>
                <a
                  href="https://buymeacoffee.com/ikyk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <PixelIcon name="support" size={16} />
                  <span>Buy Me a Coffee</span>
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyUpi}
                className="btn btn-secondary"
                style={{ width: "100%" }}
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <PixelIcon name="check" size={16} />
                    <span className="code-sm">COPIED: {UPI_ID}</span>
                  </>
                ) : (
                  <>
                    <PixelIcon name="sparkles" size={16} />
                    <span className="code-sm">SUPPORT ({UPI_ID})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </OsWindow>
      </div>
    </section>
  );
}