import nextConfig from 'eslint-config-next'

const config = [
  ...nextConfig,
  {
    ignores: ['out/**', 'public/**'],
  },
]

export default config
