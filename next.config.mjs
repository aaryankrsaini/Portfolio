/** @type {import('next').NextConfig} */
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

export default {
  // a fully static site in ./out, so any static host can serve it
  output: "export",
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  images: { unoptimized: true },
  reactStrictMode: false,
};
