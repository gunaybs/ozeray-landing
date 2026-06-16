/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Real Özeray render'ları doğrudan kurumsal CDN'den de çekilebilsin diye
    // (yerel public/images kullanılsa da uzak görseller için hazır).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ozeraydevelopments.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
