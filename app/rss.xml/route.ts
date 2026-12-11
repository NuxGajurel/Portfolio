import { NextResponse } from "next/server";
import { blogPosts } from "@/data/blogs";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const baseUrl = "https://nuxgajurel.com";

  const items = blogPosts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${baseUrl}/blogs/${post.slug}</link>
      <guid>${baseUrl}/blogs/${post.slug}</guid>
      <pubDate>${new Date(post.isoDate).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Nux Gajurel — Notes</title>
    <link>${baseUrl}/blogs</link>
    <description>Notes on React, JavaScript, and full-stack web development by Nux Gajurel.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
