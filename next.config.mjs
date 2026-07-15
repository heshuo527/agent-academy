/** @type {import('next').NextConfig} */
const REPO_NAME = "agent-academy";

const nextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? `/${REPO_NAME}` : "",
  assetPrefix: process.env.NODE_ENV === "production" ? `/${REPO_NAME}/` : "",
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;
