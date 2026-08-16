import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("首页展示两个旅行方案", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /南洋双城/);
  assert.match(html, /新加坡/);
  assert.match(html, /亚庇/);
  assert.match(html, /href="\/trip\/kota-kinabalu"/);
  assert.match(html, /一家五口的/);
  assert.doesNotMatch(html, /codex-preview|Building your site/);
});

test("两个路书详情页均可渲染", async () => {
  for (const [path, city] of [["/trip/singapore", "新加坡"], ["/trip/kota-kinabalu", "亚庇"]]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(city));
    assert.match(html, /两段酒店/);
    assert.match(html, /预算/);
  }
});
