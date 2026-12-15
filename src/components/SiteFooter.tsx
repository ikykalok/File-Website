import Link from "next/link";
import {
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/github";

interface SiteFooterProps {
  apkDownloadUrl?: string;
}

export function SiteFooter({
  apkDownloadUrl = GITHUB_LATEST_RELEASE_FALLBACK,
}: SiteFooterProps) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div style={{ maxWidth: "340px" }}>
            <Link href="/" className="site-brand" aria-label="My File Home">
              <img
                src="/assets/my-file-logo.png?v=2"
                alt="My File app icon"
                width={32}
                height={32}
                style={{
                  width: "32px",
                  height: "32px",
                  objectFit: "contain",
                  border: "1.5px solid var(--ink-border)",
                  borderRadius: "2px",
                  background: "#FFFFFF",
                  flexShrink: 0,
                }}
              />
              <span>MY FILE</span>
            </Link>
            <p
              style={{
                marginTop: "12px",
                marginBottom: 0,
                fontSize: "13px",
                color: "var(--ink-secondary)",
              }}
            >
              A free, offline-first, open-source Android file manager built by Alok.
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <strong>PRODUCT</strong>
              <Link href="/#features">Features</Link>
              <Link href="/blog">Blog</Link>
              <a href={apkDownloadUrl} target="_blank" rel="noopener noreferrer">
                Download APK
              </a>
              <Link href="/#faq">FAQ</Link>
            </div>
            <div className="footer-col">
              <strong>PROJECT</strong>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                Releases
              </a>
              <Link href="/donate">Donate</Link>
            </div>
            <div className="footer-col">
              <strong>LEGAL</strong>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>

        <div
          className="code-sm"
          style={{
            paddingTop: "18px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            color: "var(--ink-secondary)",
          }}
        >
          <span>© {new Date().getFullYear()} MY FILE · BUILT BY ALOK</span>
          <span>ANDROID 5.0+ · OPEN SOURCE · ZERO ADS</span>
        </div>
      </div>
    </footer>
  );
}
