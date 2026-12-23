import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found - My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="donate-wrapper">
      <div
        className="paper-card"
        style={{
          width: "min(440px, 100%)",
          padding: "32px 28px",
          display: "grid",
          gap: "16px",
          textAlign: "center",
        }}
      >
        <span className="editorial-pill" style={{ justifySelf: "center" }}>
          Error 404
        </span>
        <h1 className="headline-md">Page not found</h1>
        <p className="body-md" style={{ color: "var(--color-tertiary)", margin: 0 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div>
          <Link href="/" className="button-primary">
            Back to My File
          </Link>
        </div>
      </div>
    </main>
  );
}
