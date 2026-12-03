import { readdir, readFile } from "node:fs/promises";

const origin = "https://www.followm.click";
const files = await readdir(new URL("../public/", import.meta.url));
const keyFile = files.find((name) => /^[a-f0-9]{40}\.txt$/.test(name));
if (!keyFile) throw new Error("Missing public IndexNow verification file");
const key = (
  await readFile(new URL("../public/" + keyFile, import.meta.url), "utf8")
).trim();
const keyLocation = origin + "/" + keyFile;
const check = await fetch(keyLocation);
if (!check.ok || (await check.text()).trim() !== key)
  throw new Error("Deploy the verification file before submitting.");

async function collect(url) {
  if (new URL(url).origin !== origin)
    throw new Error("Unexpected sitemap host");
  const response = await fetch(url);
  if (!response.ok) throw new Error("Sitemap HTTP " + response.status);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replaceAll("&amp;", "&"),
  );
  if (!urls.length || urls.some((u) => new URL(u).origin !== origin))
    throw new Error("Invalid or empty sitemap");
  if (xml.includes("<sitemapindex"))
    return (await Promise.all(urls.map(collect))).flat();
  return urls;
}
const urls = [...new Set(await collect(origin + "/sitemap.xml"))];
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: new URL(origin).host,
      key,
      keyLocation,
      urlList,
    }),
  });
  if (!response.ok)
    throw new Error(
      "IndexNow HTTP " + response.status + ": " + (await response.text()),
    );
  console.log(response.status, urlList.length, "URLs submitted");
}
