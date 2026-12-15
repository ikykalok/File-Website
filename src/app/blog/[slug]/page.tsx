import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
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
    <>
      <SiteHeader />

      <main className="page-section" style={{ paddingBlock: "32px 64px" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />

        <div className="container" style={{ maxWidth: "900px" }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="code-sm glass-box"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "18px",
              padding: "6px 12px",
            }}
          >
            <Link href="/" style={{ textDecoration: "underline" }}>
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" style={{ textDecoration: "underline" }}>
              Blog
            </Link>
            <span>/</span>
            <span style={{ color: "var(--accent-maroon)", fontWeight: 700 }}>{post.category}</span>
          </nav>

          {/* Article Container */}
          <div className="frame-outer">
            <div className="frame-topbar">
              <span>{post.slug.slice(0, 32).toUpperCase()}.MDX</span>
              <span>{post.readingTime}</span>
            </div>

            <div className="glass-reading" style={{ border: 0, borderRadius: 0, padding: "28px" }}>
              <header
                style={{
                  paddingBottom: "20px",
                  marginBottom: "22px",
                  borderBottom: "1.5px solid var(--ink-border)",
                }}
              >
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginBottom: "12px" }}>
                  <span className="tag tag-maroon">{post.category}</span>
                  <span className="code-sm" style={{ color: "var(--ink-secondary)" }}>
                    UPDATED {post.updatedAt}
                  </span>
                </div>
                <h1 className="headline-lg" style={{ marginBottom: "12px" }}>
                  {post.title}
                </h1>
                <p style={{ fontSize: "15px", color: "var(--ink-secondary)", margin: 0 }}>
                  {post.description}
                </p>
              </header>

              {/* Table of Contents */}
              {post.headings.length > 0 && (
                <aside
                  className="glass-box"
                  style={{
                    padding: "16px 20px",
                    marginBottom: "24px",
                  }}
                >
                  <strong
                    className="font-pixel"
                    style={{ display: "block", fontSize: "12px", marginBottom: "10px" }}
                  >
                    IN THIS GUIDE
                  </strong>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "18px",
                      display: "grid",
                      gap: "6px",
                      fontSize: "13px",
                    }}
                  >
                    {post.headings
                      .filter((h) => h.level === 2)
                      .map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            style={{ fontWeight: 600, textDecoration: "underline" }}
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                  </ul>
                </aside>
              )}

              {/* MDX Body */}
              <article className="blog-prose">
                <MDXRemote source={post.content} />
              </article>
            </div>
          </div>

          {/* CTA */}
          <div className="glass-reading" style={{ marginTop: "24px", padding: "22px" }}>
            <div
              style={{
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
                <span style={{ fontSize: "13px", color: "var(--ink-secondary)" }}>
                  Clean storage analysis, built-in viewers, cloud drives, and local network access.
                </span>
              </div>
              <a
                href={GITHUB_LATEST_RELEASE_FALLBACK}
                className="btn btn-maroon"
                target="_blank"
                rel="noopener noreferrer"
              >
                DOWNLOAD FREE APK
              </a>
            </div>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <section style={{ marginTop: "32px" }}>
              <h2 className="headline-md" style={{ marginBottom: "14px" }}>
                Related guides
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "14px",
                }}
              >
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="glass-reading"
                    style={{ padding: "16px", textDecoration: "none" }}
                  >
                    <span className="code-sm" style={{ color: "var(--ink-secondary)" }}>
                      {r.category}
                    </span>
                    <h3 className="headline-sm" style={{ margin: "6px 0 8px" }}>
                      {r.title}
                    </h3>
                    <span className="code-sm" style={{ color: "var(--accent-maroon)", fontWeight: 700 }}>
                      READ &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
