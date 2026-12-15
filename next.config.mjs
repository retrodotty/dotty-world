import constants from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  const isDev = phase === constants.PHASE_DEVELOPMENT_SERVER;
  return {
    output: "export",
    basePath: isDev ? "" : "/dotty-world",
    images: { unoptimized: true },
    trailingSlash: true,
  };
}
