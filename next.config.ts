import type { NextConfig } from "next";

const gzippedBuild = [
  {
    source: "/game/Build/:file(.*\\.js\\.gz)",
    contentType: "application/javascript",
  },
  {
    source: "/game/Build/:file(.*\\.wasm\\.gz)",
    contentType: "application/wasm",
  },
  {
    source: "/game/Build/:file(.*\\.data\\.gz)",
    contentType: "application/octet-stream",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return gzippedBuild.map(({ source, contentType }) => ({
      source,
      headers: [
        { key: "Content-Encoding", value: "gzip" },
        { key: "Content-Type", value: contentType },
      ],
    }));
  },
};

export default nextConfig;
