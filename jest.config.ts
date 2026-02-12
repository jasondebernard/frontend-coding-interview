/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type {Config} from 'jest';
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  dir: './', // path to your Next.js app
})

const customJestConfig: Config = {
  testEnvironment: 'jsdom',

  setupFilesAfterEnv: ['./jest.setup.ts'],

  moduleNameMapper: {
    '^@/(.*)$': '/$1', // if you use @ aliases
  },

  testPathIgnorePatterns: ['./.next/', './node_modules/'],

    // Automatically clear mock calls, instances, contexts and results before every test
  clearMocks: true,

  // Indicates whether the coverage information should be collected while executing the test
  collectCoverage: true,

  // An array of glob patterns indicating a set of files for which coverage information should be collected
  // collectCoverageFrom: undefined,

  // The directory where Jest should output its coverage files
  coverageDirectory: "coverage",

  // An array of regexp pattern strings used to skip coverage collection
  // coveragePathIgnorePatterns: [
  //   "/node_modules/"
  // ],

  // Indicates which provider should be used to instrument code for coverage
  coverageProvider: "v8",
}

export default createJestConfig(customJestConfig)