const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/.*\.supabase\.co\/rest\/v1\/.*/,
      handler: "NetworkFirst",
      options: {
        cacheName: "rythme-api",
        networkTimeoutSeconds: 5,
        expiration: { maxEntries: 80, maxAgeSeconds: 86400 },
      },
    },
  ],
});

const nextConfig = {
  reactStrictMode: true,
  turbopack: {}, // Ajoutez cette ligne
};

module.exports = withPWA(nextConfig);