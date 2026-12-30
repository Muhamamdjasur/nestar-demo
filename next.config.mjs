import nextI18NextConfig from "./next-i18next.config.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: nextI18NextConfig.i18n,
  trailingSlash: nextI18NextConfig.trailingSlash,
};

export default nextConfig;
