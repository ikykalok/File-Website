import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { OsMenuBar } from "@/components/OsMenuBar";
import { OsWindow } from "@/components/OsWindow";
import { OsTaskbar } from "@/components/OsTaskbar";
import {
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/github";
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

        <div className="container" style={{ maxWidth: "920px" }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="code-sm"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              color: "var(--os-cream)",
              marginBottom: "18px",
              padding: "6px 12px",
              background: "var(--ink)",
              borderRadius: "6px",
              width: "fit-content",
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
            <span style={{ color: "var(--accent-butter)" }}>{post.category}</span>
          </nav>

          {/* Article Window */}
          <OsWindow
            title={`${post.slug.slice(0, 28).toUpperCase()}.MDX`}
            badge={<span className="chip chip-maroon">{post.category}</span>}
          >
            <header
              style={{
                paddingBottom: "22px",
                marginBottom: "24px",
                borderBottom: "2px solid var(--ink)",
              }}
            >
              <div
                className="code-sm"
                style={{
                  color: "var(--text-muted)",
                  marginBottom: "10px",
                }}
              >
                {post.readingTime} · UPDATED {post.updatedAt}
              </div>
              <h1 className="headline-lg" style={{ marginBottom: "12px" }}>
                {post.title}
              </h1>
              <p
                style={{
                  fontSize: "17px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {post.description}
              </p>
            </header>

            {/* Table of Contents */}
            {post.headings.length > 0 && (
              <aside
                style={{
                  background: "var(--surface-panel)",
                  border: "1.5px solid var(--ink)",
                  borderRadius: "8px",
                  padding: "16px 20px",
                  marginBottom: "24px",
                }}
              >
                <strong
                  className="pixel-label"
                  style={{ display: "block", marginBottom: "10px", color: "var(--ink)" }}
                >
                  IN THIS GUIDE
                </strong>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    display: "grid",
                    gap: "6px",
                    fontSize: "14px",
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
          </OsWindow>

          {/* CTA Window */}
          <div style={{ marginTop: "28px" }}>
            <OsWindow title="GET_MY_FILE.APK" badge={<span className="chip chip-lime">FREE</span>}>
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
                  <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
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
              </div>
            </OsWindow>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <section style={{ marginTop: "36px" }}>
              <h2
                className="headline-md"
                style={{
                  marginBottom: "16px",
                  color: "var(--os-cream)",
                }}
              >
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
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="os-panel"
                    style={{ textDecoration: "none" }}
                  >
                    <div className="os-panel-header" style={{ padding: "8px 14px" }}>
                      <span className="code-sm">{r.category}</span>
                    </div>
                    <div className="os-panel-content">
                      <h3 className="headline-sm" style={{ fontSize: "18px", marginBottom: "8px" }}>
                        {r.title}
                      </h3>
                      <span className="code-sm" style={{ color: "var(--accent-coral)", fontWeight: 700 }}>
                        READ &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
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
