/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return [{ source: "/products", destination: "/shop", permanent: true }, { source: "/category/:slug", destination: "/:slug", permanent: false }];
  },
};
export default nextConfig;
