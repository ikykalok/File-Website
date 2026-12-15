import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GITHUB_RELEASES_URL } from "@/lib/github";

export const metadata: Metadata = {
  title: "Terms & Conditions — My File Android File Manager",
  description:
    "Terms and conditions for downloading, installing, and using the My File Android file manager APK and cloud/network tools.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions — My File Android File Manager",
    description:
      "Terms and conditions for downloading, installing, and using the My File Android file manager.",
    url: "/terms",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms & Conditions — My File Android File Manager",
    description:
      "Terms and conditions for downloading, installing, and using the My File Android file manager.",
  },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />

      <main className="page-section" style={{ paddingBlock: "32px 64px" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <div style={{ marginBottom: "18px" }}>
            <Link href="/" className="btn btn-transparent btn-sm">
              &larr; BACK TO MY FILE
            </Link>
          </div>

          <div className="frame-outer">
            <div className="frame-topbar">
              <span>TERMS_AND_CONDITIONS.TXT</span>
              <span>LEGAL DOCUMENTATION</span>
            </div>

            <article className="glass-reading blog-prose" style={{ border: 0, borderRadius: 0, padding: "28px" }}>
              <h1 className="headline-lg" style={{ marginBottom: "8px" }}>
                Terms &amp; Conditions
              </h1>
              <p className="code-sm" style={{ color: "var(--ink-secondary)", marginBottom: "24px" }}>
                LAST UPDATED: DECEMBER 1, 2026
              </p>
              <p>
                <strong>Please read these terms carefully before using My File.</strong> By
                downloading or using the app, you agree to these terms.
              </p>

              <h2>1. Application Usage</h2>
              <p>
                My File is an Android file management application designed for browsing, organizing,
                analyzing, and managing local, cloud, and network files.
              </p>

              <h2>2. User Responsibilities</h2>
              <ul>
                <li>
                  You are responsible for the files you create, modify, move, or delete using My
                  File.
                </li>
                <li>
                  Always verify before permanently deleting files or emptying the Recycle Bin, as
                  permanent deletions cannot be undone.
                </li>
                <li>
                  When using network or remote access features (SMB, FTP, SFTP, WebDAV, or local
                  HTTP sharing), ensure you are on a trusted network.
                </li>
              </ul>

              <h2>3. Device Storage Access</h2>
              <p>
                My File accesses your device storage only to perform file operations you initiate.
                You may grant or revoke storage permissions at any time through your Android system
                settings.
              </p>

              <h2>4. Third-Party Integrations</h2>
              <p>
                My File allows optional connections to third-party cloud providers (such as Google
                Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, and Yandex). Your use of those
                services is subject to their respective terms and privacy policies.
              </p>

              <h2>5. Disclaimer of Warranties</h2>
              <p>
                My File is provided &ldquo;as is&rdquo; without warranties of any kind, express or
                implied. The developer is not liable for any data loss or damages arising from the
                use of the application.
              </p>

              <h2>6. Updates &amp; Availability</h2>
              <p>
                Updates and APK releases are published on{" "}
                <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                  GitHub Releases
                </a>
                . Features may be added, modified, or removed in future versions.
              </p>
            </article>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
