/**
 * WIZI web config.
 * Set GITHUB_PAGES=true at build time to produce a static export under the
 * /wizi base path for GitHub Pages (https://<user>.github.io/wizi).
 * Local dev stays unchanged (no basePath, regular next dev).
 */
const isPages = process.env.GITHUB_PAGES === 'true';
const basePath = isPages ? '/wizi' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isPages ? { output: 'export' } : {}),
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
