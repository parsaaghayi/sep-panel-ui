module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/*.stories.tsx",
    "!src/**/*.test.{ts,tsx}",
    "!src/**/index.ts",
    "!src/setupTests.ts",
    "!src/**/types.ts",
    "!src/types/**",
  ],
  coverageThreshold: {
    global: { statements: 65, branches: 60, functions: 60, lines: 65 },
  },
  moduleNameMapper: {
    "\\.(css|scss|less)$": "identity-obj-proxy",
    "\\.svg$": "<rootDir>/test/svgMock.js",
  },
};
