import type { Config } from 'jest'

export default async (): Promise<Config> => ({
  transform: {
    '.(ts|tsx)': 'ts-jest'
  },
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/__test__/setup.ts'],
  testRegex: '\\.(test|spec)\\.(ts|tsx)$',
  moduleFileExtensions: ['ts', 'tsx', 'js']
})
