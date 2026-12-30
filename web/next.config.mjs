/** @type {import('next').NextConfig} */
export default {
  output: "export",
  ...(process.env.TRAINCRAFT_DEMO === "1" ? {distDir: "out-demo"} : {}),
  images: { unoptimized: true },
  devIndicators: false,
  experimental: { cpus: 2 },
}
