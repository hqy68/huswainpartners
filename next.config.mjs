/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Local development: proxy /api/* to the Python dev server (scripts/dev_api.py).
  // On Vercel, files in /api/*.py are deployed automatically as Python Serverless Functions.
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    return [
      {
        source: "/api/:path*",
        destination: "http://127.0.0.1:5328/api/:path*",
      },
    ];
  },
};

export default nextConfig;
