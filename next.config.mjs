/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export — GitHub Pages serves files, not a Node server.
  output: 'export',
  // The export has no image optimization server.
  images: { unoptimized: true },
  // Emit /route/index.html so Pages resolves paths without a rewrite rule.
  trailingSlash: true,
}

export default nextConfig
