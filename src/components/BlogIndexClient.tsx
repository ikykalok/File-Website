"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

const PAGE_SIZE = 12;

export function BlogIndexClient({
  posts,
  categories,
}: {
  posts: BlogPostMeta[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, query, activeCategory]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div>
      {/* Search & Category Filters */}
      <div
        className="paper-card"
        style={{
          marginBottom: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search guides, Android errors, storage tips, or topics..."
          aria-label="Search blog posts"
          className="editorial-input"
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["All", ...categories].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`editorial-pill ${active ? "editorial-pill-green" : ""}`}
                style={{ cursor: "pointer", padding: "6px 14px" }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="label-sm" style={{ color: "var(--color-tertiary)" }}>
          Showing {visiblePosts.length} of {filtered.length} articles
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div className="paper-card" style={{ padding: "48px 24px", textAlign: "center" }}>
          <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
            No matching guides found
          </h2>
          <p className="body-sm" style={{ color: "var(--color-tertiary)", margin: 0 }}>
            Try another keyword or switch back to All categories.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: "18px",
          }}
        >
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="paper-card"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
                textDecoration: "none",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <span className="editorial-pill editorial-pill-green">{post.category}</span>
                  <span className="label-sm" style={{ color: "var(--color-tertiary)" }}>
                    {post.readingTime}
                  </span>
                </div>
                <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
                  {post.title}
                </h2>
                <p className="body-sm" style={{ color: "rgba(42, 40, 37, 0.82)", margin: 0 }}>
                  {post.description}
                </p>
              </div>
              <div
                className="label-sm"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(124, 124, 116, 0.25)",
                }}
              >
                <span style={{ color: "var(--color-tertiary)" }}>{post.date}</span>
                <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>
                  Read guide &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "28px" }}>
          <button
            type="button"
            className="button-primary"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load more articles ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
