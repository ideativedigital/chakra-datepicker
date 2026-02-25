import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../storybook/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {}
  },
  viteFinal: async viteConfig => {
    const basePath = process.env.STORYBOOK_BASE_PATH
    if (basePath) {
      viteConfig.base = basePath
    }
    return viteConfig
  }
}

export default config
