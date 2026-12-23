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
            <Link href="/" className="nav-brand" aria-label="My File Home">
              <img
                src="/assets/my-file-logo.png?v=2"
                alt="My File app icon"
                width={30}
                height={30}
                style={{
                  width: "30px",
                  height: "30px",
                  objectFit: "contain",
                  borderRadius: "6px",
                  border: "1px solid rgba(124, 124, 116, 0.35)",
                  background: "#ffffff",
                  flexShrink: 0,
                }}
              />
              <span>My File</span>
            </Link>
            <p
              style={{
                marginTop: "12px",
                marginBottom: 0,
                fontSize: "14px",
                color: "var(--color-tertiary)",
                lineHeight: 1.6,
              }}
            >
              A free, offline-first, open-source Android file manager crafted by Alok.
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <strong>Product</strong>
              <Link href="/#features">Features</Link>
              <Link href="/blog">Blog</Link>
              <a href={apkDownloadUrl} target="_blank" rel="noopener noreferrer">
                Download APK
              </a>
              <Link href="/#faq">FAQ</Link>
            </div>
            <div className="footer-col">
              <strong>Project</strong>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                Releases
              </a>
              <Link href="/donate">Donate</Link>
            </div>
            <div className="footer-col">
              <strong>Legal</strong>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>

        <div
          className="label-sm"
          style={{
            paddingTop: "18px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            color: "var(--color-tertiary)",
          }}
        >
          <span>© {new Date().getFullYear()} My File · Built by Alok</span>
          <span>Android 5.0+ · Open Source · Zero Ads</span>
        </div>
      </div>
    </footer>
  );
}
