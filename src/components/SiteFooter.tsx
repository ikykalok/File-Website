import Link from "next/link";
import { SiteLogo } from "@/components/SiteHeader";
import {
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/github";

interface SiteFooterProps {
  apkDownloadUrl?: string;
}

export function SiteFooter({ apkDownloadUrl = GITHUB_LATEST_RELEASE_FALLBACK }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <SiteLogo href="/" />
            <p>
              A fast, offline-first, and thoughtfully organized file manager for Android 5.0 and
              newer.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Product</strong>
              <Link href="/#features">Features</Link>
              <Link href="/blog">Blog</Link>
              <a href={apkDownloadUrl} target="_blank" rel="noopener noreferrer">
                Download
              </a>
              <Link href="/#faq">FAQ</Link>
            </div>
            <div>
              <strong>Project</strong>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                Releases
              </a>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                Contribute
              </a>
            </div>
            <div>
              <strong>Legal</strong>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/donate">Support</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} My File. Built for Android.</span>
          <span>Open source. Always yours.</span>
        </div>
      </div>
    </footer>
  );
}
