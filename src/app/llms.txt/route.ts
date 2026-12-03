import { indexText } from "@/lib/seo/llms";
export function GET() {
  return new Response(indexText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
