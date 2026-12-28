import places from "@/lib/sillionairecity-places.json";

// Her oyun bağlantısı için küçük bir dosya: go/shop/cafe/index.html -> go/?to=shop/cafe
// Liste oyundan gelir: billionarie-city/tools/site_places.py
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return places.map((p) => ({ path: [...p.split("/"), "index.html"] }));
}

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const place = (await params).path.slice(0, -1).join("/");
  const to = `/apps/sillionairecity/go/?to=${place}`;
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Sillionaire City</title><meta property="og:title" content="Sillionaire City"><meta property="og:image" content="https://ozappstudio.com/sillionairecity/icon.png"><script>var l=new URLSearchParams(location.search).get("lang");location.replace("${to}"+(l?"&lang="+encodeURIComponent(l):""))</script><noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript></head><body><a href="${to}">Sillionaire City</a></body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
