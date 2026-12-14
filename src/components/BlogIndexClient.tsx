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
      <div className="blog-filter-box">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search guides, Android errors, storage tips, or topics..."
          aria-label="Search blog posts"
          className="blog-search-input"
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
                className={`filter-pill ${active ? "active" : ""}`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div style={{ fontSize: "13px", color: "var(--muted)", fontWeight: 500 }}>
          Showing {visiblePosts.length} of {filtered.length} guides
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div
          className="doc-card"
          style={{
            padding: "56px 24px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
            No matching guides found
          </h2>
          <p style={{ color: "var(--muted)", margin: "0 0 18px" }}>
            Try another keyword or switch back to All categories.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
              setVisibleCount(PAGE_SIZE);
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
            gap: "18px",
          }}
        >
          {visiblePosts.map((post, idx) => {
            const tint =
              idx % 3 === 0
                ? "var(--pastel-sky)"
                : idx % 3 === 1
                ? "var(--pastel-iris)"
                : "var(--pastel-mint)";
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-card"
                style={{
                  background: `linear-gradient(180deg, #FFFFFF 0%, ${tint} 100%)`,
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
                    <span
                      style={{
                        fontSize: "11.5px",
                        fontWeight: 600,
                        padding: "4px 10px",
                        borderRadius: "999px",
                        border: "1px solid var(--border)",
                        background: "var(--surface)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      {post.category}
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--muted)" }}>
                      {post.readingTime}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontSize: "18.5px",
                      fontWeight: 700,
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                      marginBottom: "8px",
                    }}
                  >
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
                    {post.description}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    paddingTop: "12px",
                    borderTop: "1px solid var(--border)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <span style={{ color: "var(--muted)", fontWeight: 500 }}>{post.date}</span>
                  <span style={{ color: "var(--accent)" }}>Read guide &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "36px" }}>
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
