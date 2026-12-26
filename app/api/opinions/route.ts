
const FEEDS = [
  {
    url: "https://elbugizi.blogspot.com/feeds/posts/default?alt=rss",
    source: "BLOGSPOT",
  },
  {
    url: "https://opinirudi.wordpress.com/feed/",
    source: "WORDPRESS",
  },
];

function decodeEntities(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16))
    );
}

function tagValue(block: string, tag: string) {
  const match = block.match(
    new RegExp(
      `<(?:(?:[\\w.-]+):)?${tag}\\b[^>]*>([\\s\\S]*?)<\\/(?:(?:[\\w.-]+):)?${tag}\\s*>`,
      "i"
    )
  );

  return match
    ? decodeEntities(
        match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
      )
    : "";
}

function cleanExcerpt(value: string) {
  return decodeEntities(value)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 190);
}

function parseFeed(xml: string, source: string) {
  const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  return blocks
    .map((block) => {
      const title = tagValue(block, "title");
      const link = tagValue(block, "link");

      const rawDate =
        tagValue(block, "pubDate") ||
        tagValue(block, "published") ||
        tagValue(block, "updated");

      const description =
        tagValue(block, "description") ||
        tagValue(block, "encoded") ||
        tagValue(block, "summary");

      if (!title || !link) return null;

      const timestamp = rawDate ? new Date(rawDate).getTime() : 0;

      return {
        title,
        link,
        timestamp: Number.isFinite(timestamp) ? timestamp : 0,
        date:
          timestamp && Number.isFinite(timestamp)
            ? new Intl.DateTimeFormat("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }).format(new Date(timestamp))
            : "",
        excerpt: cleanExcerpt(description),
        source,
      };
    })
    .filter(
      (item): item is NonNullable<typeof item> => item !== null
    );
}

export async function GET() {
  const responses = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const response = await fetch(feed.url, {
        headers: {
          "User-Agent": "RudiHartonoPortfolio/1.0",
        },
        next: {
          revalidate: 900,
        },
      });

      if (!response.ok) {
        throw new Error(
          `Feed ${feed.source} returned ${response.status}`
        );
      }

      return parseFeed(await response.text(), feed.source);
    })
  );

  const items = responses.flatMap((result) =>
    result.status === "fulfilled" ? result.value : []
  );

  items.sort((a, b) => b.timestamp - a.timestamp);

  return Response.json(
    {
      items: items.slice(0, 12),
    },
    {
      headers: {
        "Cache-Control": "s-maxage=900, stale-while-revalidate=3600",
      },
    }
  );
}
