import { NextRequest, NextResponse } from "next/server";
import { STATIC_NEWS } from "@/lib/data/news";

export const runtime = "nodejs";
export const revalidate = 600; // 10 minutes

const IMAGE_FALLBACK = "/stadium.png";

function resolveFeaturedImageUrl(
  featuredMedia: Record<string, unknown> | undefined,
  sizes: Record<string, { source_url?: string }> | undefined
): string {
  if (!featuredMedia) return IMAGE_FALLBACK;
  const fromSizes =
    sizes?.full?.source_url ||
    sizes?.large?.source_url ||
    sizes?.medium_large?.source_url ||
    sizes?.medium?.source_url;
  const raw = (typeof fromSizes === "string" && fromSizes) || (featuredMedia.source_url as string | undefined);
  if (!raw || typeof raw !== "string" || raw.trim() === "") return IMAGE_FALLBACK;
  const u = raw.trim();
  if (u.startsWith("//")) return `https:${u}`;
  if (u.startsWith("/")) return `https://vigilantekorsou.news${u}`;
  return u;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const perPage = parseInt(searchParams.get("per_page") || "10");

  // Try fetching from vigilantekorsou.news WP REST API
  const wpBase = "https://vigilantekorsou.news/wp-json/wp/v2";
  const wpUser = process.env.VIGILANTE_WP_USER || "terrenceterborg@gmail.com";
  const wpPass = process.env.VIGILANTE_WP_PASSWORD || "AlwaysNumber#1";
  const credentials = Buffer.from(`${wpUser}:${wpPass}`).toString("base64");

  try {
    const params = new URLSearchParams({
      per_page: String(perPage),
      _embed: "1",
      orderby: "date",
      order: "desc",
    });
    if (search) params.set("search", search);

    const res = await fetch(`${wpBase}/posts?${params}`, {
      headers: {
        Authorization: `Basic ${credentials}`,
        "User-Agent": "BlueWaveHub/1.0 (vigilantekorsou.news fan app)",
        Accept: "application/json",
      },
      next: { revalidate: 600 },
    });

    if (res.ok) {
      const posts = await res.json();
      const articles = posts.map((post: Record<string, unknown>) => {
        const embedded = post._embedded as Record<string, unknown[]> | undefined;
        const featuredMedia = embedded?.["wp:featuredmedia"]?.[0] as Record<string, unknown> | undefined;
        const mediaDetails = featuredMedia?.media_details as Record<string, unknown> | undefined;
        const sizes = mediaDetails?.sizes as Record<string, { source_url?: string }> | undefined;
        const imageUrl = resolveFeaturedImageUrl(featuredMedia, sizes);

        const titleObj = post.title as { rendered: string } | undefined;
        const excerptObj = post.excerpt as { rendered: string } | undefined;
        const contentObj = post.content as { rendered: string } | undefined;
        return {
          id: post.id,
          title: titleObj?.rendered?.replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "'") || "",
          excerpt: excerptObj?.rendered?.replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "'").slice(0, 200) + "..." || "",
          content: contentObj?.rendered || excerptObj?.rendered || "",
          imageUrl,
          publishedAt: post.date,
          category: "Football",
          sourceUrl: post.link,
          author: "Vigilante Korsou",
        };
      });

      return NextResponse.json({ source: "live", articles });
    }
  } catch {
    // fall through
  }

  // Filter static fallback by search
  let articles = STATIC_NEWS;
  if (search) {
    const q = search.toLowerCase();
    articles = articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ source: "static", articles: articles.slice(0, perPage) });
}
