"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  Brain,
  CloudRain,
  Compass,
  HeartHandshake,
  Leaf,
  LifeBuoy,
  Moon,
  Repeat,
  Search,
  Shield,
} from "lucide-react";
import type { Condition } from "@/db/schema";
import { Card, CardDescription, CardHeader, CardTitle, Input } from "@/components/ui";

function ConditionIcon({ slug }: { slug: string }) {
  const cls = "h-5 w-5 text-gold";
  switch (slug) {
    case "depression-and-anxiety":
      return <CloudRain className={cls} aria-hidden="true" />;
    case "adhd-and-behavioral-concerns":
      return <Brain className={cls} aria-hidden="true" />;
    case "bipolar-disorder":
      return <Activity className={cls} aria-hidden="true" />;
    case "trauma-and-ptsd":
      return <Shield className={cls} aria-hidden="true" />;
    case "ocd":
      return <Repeat className={cls} aria-hidden="true" />;
    case "sleep-problems":
      return <Moon className={cls} aria-hidden="true" />;
    case "postpartum-mood-disorders":
      return <Baby className={cls} aria-hidden="true" />;
    case "schizophrenia-and-psychotic-disorders":
      return <Compass className={cls} aria-hidden="true" />;
    case "stress-grief-and-life-transitions":
      return <Leaf className={cls} aria-hidden="true" />;
    case "substance-use-disorders":
      return <LifeBuoy className={cls} aria-hidden="true" />;
    default:
      return <HeartHandshake className={cls} aria-hidden="true" />;
  }
}

export function ConditionsDirectory({ conditions }: { conditions: Condition[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conditions;
    return conditions.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.signs.some((s) => s.toLowerCase().includes(q))
    );
  }, [conditions, query]);

  return (
    <div>
      <div className="max-w-md mb-10">
        <label htmlFor="conditions-search" className="sr-only">
          Filter conditions
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="h-4 w-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Input
            id="conditions-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic or experience (e.g. sleep, anxiety)..."
            className="pl-11"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card hoverable={false} className="max-w-xl">
          <CardHeader>
            <CardTitle>No matching areas found</CardTitle>
            <CardDescription>
              Try clearing your search or reach out directly—we welcome exploratory
              consultations even when concerns do not fit a single label.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((condition) => (
            <Card key={condition.id} className="flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-sage-low border border-gold/30 flex items-center justify-center mb-4">
                  <ConditionIcon slug={condition.slug} />
                </div>
                <CardHeader>
                  <CardTitle>{condition.title}</CardTitle>
                </CardHeader>
                <CardDescription className="mb-5">
                  {condition.shortDescription}
                </CardDescription>
              </div>
              <Link
                href={`/conditions/${condition.slug}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
              >
                <span>Read overview</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
