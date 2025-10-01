import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  console.log('🧹 Starting global teardown for ICB Playwright tests...');
  
  // You can add global teardown logic here, such as:
  // - Cleanup test data
  // - Close connections
  // - Generate reports
  // - Send notifications
  
  console.log('✅ Global teardown completed successfully');
}

export default globalTeardown;
