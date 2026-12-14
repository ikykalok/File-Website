import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostsMeta } from "@/lib/blog";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DEVELOPER, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";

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
      <SiteHeader />
      <main className="section" style={{ paddingBlock: "40px 88px" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <Link href="/" className="btn btn-secondary btn-sm">
            &larr; Back to My File
          </Link>
          <span className="section-label" style={{ marginBottom: 0 }}>
            {posts.length} Guides Published
          </span>
        </div>

        <header style={{ marginBottom: "32px", maxWidth: "720px" }}>
          <h1
            style={{
              fontSize: "clamp(34px, 4.5vw, 52px)",
              letterSpacing: "-0.035em",
              fontWeight: 800,
              marginBottom: "12px",
            }}
          >
            My File <span style={{ color: "var(--accent)" }}>Blog</span>
          </h1>
          <p style={{ fontSize: "17px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
            Clear, tested guides on Android storage cleanup, offline file management, Wi-Fi PC
            transfers, and getting the most out of My File.
          </p>
        </header>

        <BlogIndexClient posts={posts} categories={categories} />
      </main>
      <SiteFooter />
    </>
  );
}
