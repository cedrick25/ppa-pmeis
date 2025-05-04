// @ts-check
 
module.exports = async (phase, { defaultConfig }) => {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    experimental: {
      // serverComponentsExternalPackages: ['@react-pdf/renderer'],
    },
    compiler: {
      styledComponents: true
    }
  }
  return nextConfig
}
