const withPlugins = require("next-compose-plugins");

module.exports = withPlugins([], {
  reactStrictMode: false,
  swcMinify: true,
  forceSwcTransforms: true,
  optimizeFonts: true,
  env: {
    BASE_API_URL: "...",
  },
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  experimental: {
    nextScriptWorkers: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "...",
      },
      {
        protocol: "https",
        hostname: "...",
      },
      {
        protocol: "https",
        hostname: "...",
      },
    ],
  },
  syntax: "postcss-scss",
  distDir: "_next",
  generateBuildId: async () => {
    if (process.env.BUILD_ID) {
      return process.env.BUILD_ID;
    } else {
      return `${new Date().getTime()}`;
    }
  },
});
