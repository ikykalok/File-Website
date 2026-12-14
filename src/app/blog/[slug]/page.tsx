import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { GITHUB_LATEST_RELEASE_FALLBACK } from "@/lib/github";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DEVELOPER, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found - My File" };
  }
  const canonicalPath = `/blog/${post.slug}`;
  return {
    title: `${post.title} | My File Blog`,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: DEVELOPER.githubUrl }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [
        {
          url: SITE_LOGO_URL,
          width: 512,
          height: 512,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
      images: [SITE_LOGO_URL],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 6);
  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const graphItems: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${postUrl}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updatedAt,
      image: SITE_LOGO_URL,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": postUrl,
      },
      author: {
        "@type": "Person",
        name: post.author === "My File Team" ? DEVELOPER.name : post.author,
        url: DEVELOPER.githubUrl,
        sameAs: [DEVELOPER.githubUrl, DEVELOPER.repoUrl, DEVELOPER.instagramUrl],
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: SITE_LOGO_URL,
        },
      },
      articleSection: post.category,
      keywords: post.tags.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
      ],
    },
  ];

  if (post.faqs.length > 0) {
    graphItems.push({
      "@type": "FAQPage",
      "@id": `${postUrl}#faq`,
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": graphItems,
  };

  return (
    <>
      <SiteHeader />
      <main className="section" style={{ maxWidth: "880px", paddingBlock: "40px 88px" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />

        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--muted)",
            marginBottom: "20px",
          }}
        >
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blog">Blog</Link>
          <span>/</span>
          <span style={{ color: "var(--ink)" }}>{post.category}</span>
        </nav>

        {/* Article Header */}
        <header className="doc-card" style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginBottom: "14px" }}>
            <span className="section-label" style={{ marginBottom: 0 }}>
              {post.category}
            </span>
            <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--muted)" }}>
              {post.readingTime} · Updated {post.updatedAt}
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              lineHeight: 1.14,
              letterSpacing: "-0.03em",
              fontWeight: 800,
              marginBottom: "14px",
            }}
          >
            {post.title}
          </h1>
          <p style={{ fontSize: "17px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
            {post.description}
          </p>
        </header>

        {/* Table of Contents */}
        {post.headings.length > 0 && (
          <aside
            style={{
              background: "var(--accent-soft)",
              border: "1px solid var(--accent-border)",
              borderRadius: "var(--radius-lg)",
              padding: "20px 24px",
              marginBottom: "24px",
            }}
          >
            <strong
              style={{
                display: "block",
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--accent)",
                marginBottom: "10px",
              }}
            >
              In this guide
            </strong>
            <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px", fontSize: "14px" }}>
              {post.headings
                .filter((h) => h.level === 2)
                .map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      style={{ fontWeight: 500, color: "var(--ink-secondary)", textDecoration: "underline" }}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
            </ul>
          </aside>
        )}

        {/* MDX Body */}
        <article className="doc-card blog-prose" style={{ lineHeight: 1.75, fontSize: "16px" }}>
          <MDXRemote source={post.content} />
        </article>

        {/* CTA */}
        <section
          style={{
            marginTop: "32px",
            background: "linear-gradient(135deg, #FFFFFF 0%, var(--pastel-sky) 100%)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "28px",
            boxShadow: "var(--shadow-sm)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <strong style={{ display: "block", fontSize: "19px", fontWeight: 700, marginBottom: "4px" }}>
              Manage your Android files faster with My File
            </strong>
            <span style={{ fontSize: "14.5px", color: "var(--muted)" }}>
              Clean storage analysis, built-in viewers, cloud drives, and local network access.
            </span>
          </div>
          <a
            href={GITHUB_LATEST_RELEASE_FALLBACK}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Free APK
          </a>
        </section>

        {/* Related Posts */}
        {related.length > 0 && (
          <section style={{ marginTop: "48px" }}>
            <h2 style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "18px" }}>
              Related guides
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "16px",
              }}
            >
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="blog-card" style={{ padding: "20px" }}>
                  <div>
                    <span style={{ fontSize: "11.5px", fontWeight: 600, color: "var(--accent)" }}>
                      {r.category}
                    </span>
                    <h3 style={{ fontSize: "16px", fontWeight: 700, marginTop: "6px", marginBottom: "6px" }}>
                      {r.title}
                    </h3>
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--accent)" }}>
                    Read &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
