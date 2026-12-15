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
        style={{
          background: "var(--surface-panel)",
          border: "1.5px solid var(--ink)",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "24px",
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
            borderRadius: "6px",
            border: "1.5px solid var(--ink)",
            background: "#FFFFFF",
            fontSize: "14px",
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
                className={`chip ${active ? "chip-butter" : "chip-cream"}`}
                style={{ cursor: "pointer" }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="code-sm" style={{ color: "var(--text-muted)" }}>
          SHOWING {visiblePosts.length} OF {filtered.length} ARTICLES
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div
          style={{
            background: "var(--surface-panel)",
            border: "1.5px solid var(--ink)",
            borderRadius: "8px",
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
            No matching guides found
          </h2>
          <p style={{ color: "var(--text-muted)", margin: 0 }}>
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
              className="os-panel"
              style={{
                textDecoration: "none",
                transition: "transform 0.1s ease",
              }}
            >
              <div className="os-panel-header" style={{ padding: "10px 14px" }}>
                <span className="chip chip-maroon">{post.category}</span>
                <span className="code-sm" style={{ color: "var(--text-muted)" }}>
                  {post.readingTime}
                </span>
              </div>
              <div
                className="os-panel-content"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
                }}
              >
                <div>
                  <h2 className="headline-sm" style={{ marginBottom: "8px" }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: 0, lineHeight: 1.55 }}>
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
                    borderTop: "1.5px solid var(--ink)",
                  }}
                >
                  <span>{post.date}</span>
                  <span style={{ color: "var(--accent-coral)", fontWeight: 700 }}>
                    READ GUIDE &rarr;
                  </span>
                </div>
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
            className="btn btn-primary"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load more articles ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
