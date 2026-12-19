import type { NextConfig } from "next";

type RemotePattern = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>[number];

/**
 * Allow the custom media domain defined in NEXT_PUBLIC_MEDIA_URL
 * (e.g. https://media.discoverjordan.example) to be optimized by next/image.
 */
function getMediaHostPattern(): RemotePattern[] {
  const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL;
  if (!mediaUrl) return [];

  try {
    const { protocol, hostname, port } = new URL(mediaUrl);
    return [
      {
        protocol: protocol === "http:" ? "http" : "https",
        hostname,
        ...(port ? { port } : {}),
        pathname: "/**",
      },
    ];
  } catch {
    console.warn(`[next.config] Invalid NEXT_PUBLIC_MEDIA_URL: "${mediaUrl}"`);
    return [];
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Cloudflare Images delivery network
      { protocol: "https", hostname: "imagedelivery.net", pathname: "/**" },
      // Cloudflare R2 public bucket URLs (pub-xxxx.r2.dev)
      { protocol: "https", hostname: "**.r2.dev", pathname: "/**" },
      // Cloudflare R2 S3-compatible endpoints
      {
        protocol: "https",
        hostname: "**.r2.cloudflarestorage.com",
        pathname: "/**",
      },
      // Custom media domain from the environment
      ...getMediaHostPattern(),
    ],
  },
};

export default nextConfig;
