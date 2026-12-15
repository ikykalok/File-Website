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
        className="glass-box"
        style={{
          padding: "16px",
          marginBottom: "22px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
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
          style={{
            width: "100%",
            minHeight: "42px",
            padding: "10px 14px",
            borderRadius: "3px",
            border: "1.5px solid var(--ink-border)",
            background: "rgba(255, 255, 255, 0.85)",
            fontSize: "13px",
            color: "var(--ink)",
            outline: "none",
          }}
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
                className={`tag ${active ? "tag-maroon" : "tag-transparent"}`}
                style={{ cursor: "pointer" }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="code-sm" style={{ color: "var(--ink-secondary)" }}>
          SHOWING {visiblePosts.length} OF {filtered.length} ARTICLES
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div className="glass-box" style={{ padding: "48px 24px", textAlign: "center" }}>
          <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
            No matching guides found
          </h2>
          <p style={{ color: "var(--ink-secondary)", margin: 0 }}>
            Try another keyword or switch back to All categories.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: "16px",
          }}
        >
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-reading"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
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
                  <span className="tag tag-maroon">{post.category}</span>
                  <span className="code-sm" style={{ color: "var(--ink-secondary)" }}>
                    {post.readingTime}
                  </span>
                </div>
                <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: "13px", color: "var(--ink-secondary)", margin: 0 }}>
                  {post.description}
                </p>
              </div>
              <div
                className="code-sm"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "10px",
                  borderTop: "1px solid var(--ink-border)",
                }}
              >
                <span>{post.date}</span>
                <span style={{ color: "var(--accent-maroon)", fontWeight: 700 }}>
                  READ GUIDE &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <button
            type="button"
            className="btn btn-maroon"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            LOAD MORE ARTICLES ({filtered.length - visibleCount} REMAINING)
          </button>
        </div>
      )}
    </div>
  );
}
