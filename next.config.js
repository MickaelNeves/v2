/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    path: process.env.NETLIFY === "true" ? "/.netlify/images" : "/_next/image",
    domains: ["eu-central-1-shared-euc1-02.graphassets.com"],
  },
};

module.exports = nextConfig;
