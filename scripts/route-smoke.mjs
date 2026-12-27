#!/usr/bin/env node
import { readFile } from "node:fs/promises";

const staticOnly = process.argv.includes("--static");
const explicitBaseUrl = process.argv.slice(2).find((argument) => !argument.startsWith("--"));
const baseUrl = (explicitBaseUrl || process.env.SMOKE_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const manifestPath = new URL("../public/manus-routes.json", import.meta.url);
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const routes = [...new Set([...(staticOnly ? [] : ["/api/health"]), ...manifest.routes.map((route) => route.path)])];
let failed = false;

for (const route of routes) {
  const url = `${baseUrl}${route}`;
  try {
    const response = await fetch(url, { redirect: "manual" });
    const contentType = response.headers.get("content-type") || "";
    const expectedJson = route === "/api/health";
    const contentTypeOk = expectedJson ? contentType.includes("application/json") : contentType.includes("text/html");
    if (!response.ok || !contentTypeOk) {
      failed = true;
      console.error(`FAIL ${route}: ${response.status} ${contentType || "no-content-type"}`);
    } else {
      console.log(`PASS ${route}: ${response.status}`);
    }
  } catch (error) {
    failed = true;
    console.error(`FAIL ${route}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failed) process.exit(1);
console.log(`HTTP smoke başarılı: ${routes.length} rota`);
