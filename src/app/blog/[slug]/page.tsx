import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { GITHUB_LATEST_RELEASE_FALLBACK } from "@/lib/github";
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
    <main className="section" style={{ maxWidth: "920px", paddingBlock: "48px 96px" }}>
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
          fontWeight: 700,
          color: "var(--muted)",
          marginBottom: "24px",
        }}
      >
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/blog">Blog</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{post.category}</span>
      </nav>

      {/* Article Header */}
      <header
        className="editorial-card"
        style={{
          padding: "28px",
          marginBottom: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", marginBottom: "14px" }}>
          <span className="chip" style={{ marginBottom: 0 }}>
            {post.category}
          </span>
          <span className="code-sm" style={{ color: "var(--muted)" }}>
            {post.readingTime} · UPDATED {post.updatedAt}
          </span>
        </div>
        <h1 className="headline-lg" style={{ marginBottom: "14px" }}>
          {post.title}
        </h1>
        <p style={{ fontSize: "18px", color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
          {post.description}
        </p>
      </header>

      {/* Table of Contents */}
      {post.headings.length > 0 && (
        <aside
          className="editorial-card"
          style={{
            background: "var(--color-neutral)",
            padding: "22px 26px",
            marginBottom: "28px",
          }}
        >
          <strong style={{ display: "block", fontSize: "14px", fontWeight: 800, marginBottom: "10px" }}>
            In this guide
          </strong>
          <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px", fontSize: "14px" }}>
            {post.headings
              .filter((h) => h.level === 2)
              .map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} style={{ fontWeight: 600, textDecoration: "underline" }}>
                    {h.text}
                  </a>
                </li>
              ))}
          </ul>
        </aside>
      )}

      {/* MDX Body */}
      <article
        className="blog-prose editorial-card"
        style={{
          padding: "28px",
          lineHeight: 1.7,
          fontSize: "15px",
        }}
      >
        <MDXRemote source={post.content} />
      </article>

      {/* CTA */}
      <section
        style={{
          marginTop: "36px",
          background: "var(--color-banner)",
          border: "2px solid var(--color-secondary)",
          boxShadow: "4px 4px 0px var(--color-secondary)",
          padding: "28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <strong className="headline-sm" style={{ display: "block", marginBottom: "4px" }}>
            Manage your Android files faster with My File
          </strong>
          <span style={{ fontSize: "15px", color: "var(--color-secondary)" }}>
            Clean storage analysis, built-in viewers, cloud drives, and local network access.
          </span>
        </div>
        <a
          href={GITHUB_LATEST_RELEASE_FALLBACK}
          className="button-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Free APK
        </a>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section style={{ marginTop: "48px" }}>
          <h2 className="headline-md" style={{ marginBottom: "18px" }}>
            Related guides
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "18px",
            }}
          >
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="editorial-card editorial-card-link"
                style={{
                  padding: "20px",
                  textDecoration: "none",
                }}
              >
                <span className="code-sm" style={{ color: "var(--muted)" }}>
                  {r.category}
                </span>
                <h3 className="headline-sm" style={{ fontSize: "20px", lineHeight: "25px", marginTop: "6px", marginBottom: "8px" }}>
                  {r.title}
                </h3>
                <span className="code-sm" style={{ color: "var(--color-primary)", fontWeight: 700 }}>
                  READ &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
