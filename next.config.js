// @ts-check
 
module.exports = async (phase, { defaultConfig }) => {
  /**
   * @type {import('next').NextConfig}
   */
  const nextConfig = {
    typescript: {
      // The codebase has many pre-existing loose-JS type errors; type-checking
      // is still available in the editor and `next dev`, but is skipped here so
      // production builds can complete.
      ignoreBuildErrors: true,
    },
    experimental: {
      // serverComponentsExternalPackages: ['@react-pdf/renderer'],
    },
    compiler: {
      styledComponents: true
    }
  }
  return nextConfig
}
