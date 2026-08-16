import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const outputRoot = resolve("github-pages");
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("export", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

const routes = [
  { path: "/", file: "index.html" },
  { path: "/trip/singapore", file: "trip/singapore/index.html" },
  { path: "/trip/kota-kinabalu", file: "trip/kota-kinabalu/index.html" },
  { path: "/trip/kota-kinabalu", file: "trip/kotakinabalu/index.html" },
];

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(resolve("dist/client"), outputRoot, { recursive: true });

for (const route of routes) {
  const response = await worker.fetch(
    new Request(`https://candyxiao9216.github.io${route.path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );

  if (!response.ok) {
    throw new Error(`导出 ${route.path} 失败：HTTP ${response.status}`);
  }

  const target = resolve(outputRoot, route.file);
  await mkdir(resolve(target, ".."), { recursive: true });
  const html = (await response.text()).replaceAll(
    "http://localhost:3000",
    "https://candyxiao9216.github.io",
  );
  await writeFile(target, html, "utf8");
}

await writeFile(resolve(outputRoot, ".nojekyll"), "", "utf8");
await writeFile(
  resolve(outputRoot, "404.html"),
  '<!doctype html><meta charset="utf-8"><title>页面不存在</title><p>页面不存在，<a href="/">返回旅行路书首页</a>。</p>',
  "utf8",
);

console.log(`已导出 ${routes.length} 个页面到 ${outputRoot}`);
