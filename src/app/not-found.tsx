import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found - My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="donate-wrapper">
      <div className="frame-outer" style={{ width: "min(440px, 100%)" }}>
        <div className="frame-topbar">
          <span>ERROR_404</span>
          <span>NOT FOUND</span>
        </div>
        <div className="glass-reading" style={{ border: 0, borderRadius: 0, padding: "28px", display: "grid", gap: "14px", textAlign: "center" }}>
          <h1 className="headline-lg">Page not found</h1>
          <p style={{ color: "var(--ink-secondary)", margin: 0 }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div>
            <Link href="/" className="btn btn-maroon">
              BACK TO MY FILE
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
