import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Page Not Found - My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        className="section"
        style={{
          minHeight: "72vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "80px 24px",
        }}
      >
        <div className="section-label" style={{ marginBottom: "14px" }}>
          Error 404
        </div>
        <h1
          style={{
            fontSize: "clamp(36px, 5vw, 52px)",
            letterSpacing: "-0.03em",
            fontWeight: 800,
            marginBottom: "14px",
          }}
        >
          Page not found
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: "420px", marginBottom: "28px", fontSize: "17px" }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
