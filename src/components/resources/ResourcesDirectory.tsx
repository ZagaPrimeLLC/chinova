"use client";

import { useMemo, useState } from "react";
import { FALLBACK_IMAGE, loopFor } from "@/config/media";
import { MotionVideo } from "@/components/motion/MotionVideo";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Article } from "@/db/schema";
import { cn } from "@/lib/utils";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function ResourcesDirectory({ articles }: { articles: Article[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All", ...unique];
  }, [articles]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <div>
      {categories.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer border",
                  active
                    ? "bg-forest text-cream border-forest"
                    : "bg-surface-card text-ink-muted border-sage-border hover:border-gold hover:text-forest-deep"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((article) => {
          const minutes = estimateReadingTime(article.body);
          return (
            <Card
              key={article.id}
              padding="none"
              className="overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] bg-sage-low border-b border-sage">
                  <MotionVideo
                    video={loopFor(article.coverImageUrl ?? FALLBACK_IMAGE)}
                    poster={article.coverImageUrl ?? FALLBACK_IMAGE}
                    alt={article.title}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-gold-muted mb-2.5">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {minutes} min read
                    </span>
                  </div>
                  <CardHeader>
                    <CardTitle>{article.title}</CardTitle>
                  </CardHeader>
                  <CardDescription>{article.excerpt}</CardDescription>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-sage bg-sage-low/40">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
