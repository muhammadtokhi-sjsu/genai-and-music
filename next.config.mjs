/** @type {import('next').NextConfig} */
const isPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  ...(isPages && { output: 'export', basePath: '/genai-and-music' }),
}

export default nextConfig
