import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // 🔧 a stray C:\Users\admin\package-lock.json (unrelated to this project)
  // was making Turbopack infer the workspace root as C:\Users\admin instead
  // of this project's own folder -- it then looked for tailwindcss etc. in
  // the wrong node_modules and failed to resolve them. Pinning the root
  // explicitly to this project fixes it.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
