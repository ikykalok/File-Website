import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostsMeta } from "@/lib/blog";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { OsMenuBar } from "@/components/OsMenuBar";
import { OsWindow } from "@/components/OsWindow";
import { OsTaskbar } from "@/components/OsTaskbar";
import { DEVELOPER, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";
import { GITHUB_LATEST_RELEASE_FALLBACK, GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "@/lib/github";

export const metadata: Metadata = {
  title: "My File Blog — Android Storage, File & Transfer Guides",
  description:
    "Step-by-step Android file management guides: storage cleanup, Wi-Fi PC transfers via SMB/FTP, APK safety, privacy, and My File tutorials.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "My File Blog — Android Storage, File & Transfer Guides",
    description:
      "Step-by-step Android file management guides: storage cleanup, Wi-Fi PC transfers via SMB/FTP, APK safety, privacy, and My File tutorials.",
    url: "/blog",
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: SITE_LOGO_URL,
        width: 512,
        height: 512,
        alt: "My File Blog",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "My File Blog — Android Storage, File & Transfer Guides",
    description:
      "Step-by-step Android file management guides: storage cleanup, Wi-Fi PC transfers via SMB/FTP, APK safety, and My File tutorials.",
    images: [SITE_LOGO_URL],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#webpage`,
        url: `${SITE_URL}/blog`,
        name: "My File Blog — Android Storage, File & Transfer Guides",
        description:
          "Step-by-step Android file management guides covering storage cleanup, Wi-Fi PC transfers, APK safety, privacy, and My File workflows.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/blog#blog` },
      },
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: "My File Blog",
        description:
          "Practical Android storage cleanup, offline file management, and Wi-Fi PC transfer guides.",
        publisher: {
          "@type": "Person",
          name: DEVELOPER.name,
          url: DEVELOPER.githubUrl,
        },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: post.date,
          dateModified: post.updatedAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/blog#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };

  return (
    <>
      <OsMenuBar
        latestVersion={null}
        apkDownloadUrl={GITHUB_LATEST_RELEASE_FALLBACK}
        githubUrl={GITHUB_REPO_URL}
      />

      <main className="section-wrapper" style={{ paddingBlock: "36px 72px" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />

        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            <Link href="/" className="btn btn-secondary btn-sm">
              &larr; Back to My File OS
            </Link>
            <span className="chip chip-butter">{posts.length} GUIDES PUBLISHED</span>
          </div>

          <OsWindow
            title="MY_FILE_BLOG.DIR"
            badge={<span className="chip chip-lime">GUIDES</span>}
          >
            <header
              style={{
                marginBottom: "28px",
                paddingBottom: "20px",
                borderBottom: "2px solid var(--ink)",
              }}
            >
              <h1 className="headline-display" style={{ marginBottom: "10px" }}>
                My File <span style={{ color: "var(--accent-coral)" }}>Blog</span>
              </h1>
              <p
                style={{
                  fontSize: "16px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  margin: 0,
                  maxWidth: "740px",
                }}
              >
                Clear, tested guides on Android storage cleanup, offline file management, Wi-Fi PC
                transfers, and getting the most out of My File.
              </p>
            </header>

            <BlogIndexClient posts={posts} categories={categories} />
          </OsWindow>
        </div>
      </main>

      <OsTaskbar
        apkDownloadUrl={GITHUB_LATEST_RELEASE_FALLBACK}
        githubUrl={GITHUB_REPO_URL}
        releasesUrl={GITHUB_RELEASES_URL}
      />
    </>
  );
}
