import { ImageResponse } from "next/og";
import { lookup } from "@/lib/seo/lookup";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const [locale, ...parts] = (await params).path;
  const page = lookup(locale, parts.join("/"));
  if (!page) return new Response(null, { status: 404 });
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#21182e",
          color: "#faf8fd",
          padding: 72,
        }}
      >
        <span style={{ fontSize: 38, color: "#d8b9ff" }}>
          FollowMe · {locale.toUpperCase()}
        </span>
        <strong style={{ fontSize: 72 }}>{page.title}</strong>
        <span style={{ fontSize: 30 }}>www.followm.click</span>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400" },
    },
  );
}
