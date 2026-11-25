/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/techniques", destination: "/tips", permanent: true }];
  },
};

export default nextConfig;
