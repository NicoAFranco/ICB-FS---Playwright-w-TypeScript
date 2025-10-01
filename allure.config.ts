import { Config } from 'allure-playwright';

const allureConfig: Config = {
  resultsDir: 'allure-results',
  testMapper: {
    testPath: (path: string) => {
      // Custom test path mapping if needed
      return path;
    },
    testCase: (testCase: any) => {
      // Custom test case mapping if needed
      return testCase;
    }
  },
  categories: [
    {
      name: 'Login Tests',
      matchedStatuses: ['passed', 'failed', 'broken', 'skipped']
    },
    {
      name: 'Smoke Tests',
      matchedStatuses: ['passed', 'failed', 'broken', 'skipped']
    },
    {
      name: 'Regression Tests',
      matchedStatuses: ['passed', 'failed', 'broken', 'skipped']
    }
  ]
};

export default allureConfig;
