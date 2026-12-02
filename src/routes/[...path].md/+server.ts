import { error } from "@sveltejs/kit";
import { PAGES, markdownPath, pageAt, pageMarkdown } from "#lib/docs.ts";

export const prerender = true;

/** Every page also as Markdown ("/guide/pipes.md"), lighter and cleaner for AI assistants to read than the HTML. */
export function entries() {
  return PAGES.map((p) => ({ path: markdownPath(p).replace(/^\/|\.md$/g, "") }));
}

export function GET({ params }: { params: { path: string } }) {
  const page = params.path === "index" ? pageAt("/") : pageAt(`/${params.path}`);
  if (!page) error(404, "Not found");
  return new Response(pageMarkdown(page), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
