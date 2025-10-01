import { Page, expect } from '@playwright/test';

export class Helpers {
  /**
   * Wait for a specific amount of time
   */
  static async wait(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Generate a random email for testing
   */
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    return `test.user.${timestamp}@example.com`;
  }

  /**
   * Generate a random string of specified length
   */
  static generateRandomString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Take screenshot with timestamp
   */
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ 
      path: `test-results/screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Format date for testing
   */
  static formatDate(date: Date = new Date()): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Validate URL contains expected text
   */
  static async validateUrlContains(page: Page, expectedText: string): Promise<void> {
    await expect(page).toHaveURL(new RegExp(expectedText, 'i'));
  }

  /**
   * Wait for element to be visible and clickable
   */
  static async waitForClickableElement(page: Page, selector: string, timeout: number = 30000): Promise<void> {
    await page.waitForSelector(selector, { state: 'visible', timeout });
    await page.waitForSelector(selector, { state: 'attached', timeout });
  }

  /**
   * Retry action with exponential backoff
   */
  static async retryWithBackoff<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await action();
      } catch (error) {
        lastError = error as Error;
        if (attempt === maxRetries) {
          throw lastError;
        }
        const delay = baseDelay * Math.pow(2, attempt - 1);
        await this.wait(delay);
      }
    }
    
    throw lastError!;
  }

  /**
   * Clear and fill input field
   */
  static async clearAndFill(page: Page, selector: string, text: string): Promise<void> {
    const element = page.locator(selector);
    await element.clear();
    await element.fill(text);
  }

  /**
   * Scroll element into view
   */
  static async scrollIntoView(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Check if element exists without throwing error
   */
  static async elementExists(page: Page, selector: string): Promise<boolean> {
    try {
      await page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get current environment from process.env
   */
  static getCurrentEnvironment(): string {
    return process.env.BASE_URL || 'https://pia-testing.icbfs.cl';
  }

  /**
   * Log test step with timestamp
   */
  static logStep(step: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] STEP: ${step}`);
  }

  /**
   * Validate that page contains expected text
   */
  static async validatePageContainsText(page: Page, expectedText: string): Promise<void> {
    await expect(page.locator('body')).toContainText(expectedText);
  }

  /**
   * Handle file upload
   */
  static async uploadFile(page: Page, fileInputSelector: string, filePath: string): Promise<void> {
    const fileInput = page.locator(fileInputSelector);
    await fileInput.setInputFiles(filePath);
  }

  /**
   * Get text content from element
   */
  static async getTextContent(page: Page, selector: string): Promise<string> {
    const element = page.locator(selector);
    await element.waitFor({ state: 'visible' });
    const text = await element.textContent();
    return text || '';
  }

  /**
   * Wait for network to be idle
   */
  static async waitForNetworkIdle(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Handle alerts and dialogs
   */
  static async handleDialog(page: Page, accept: boolean = true): Promise<void> {
    page.on('dialog', dialog => {
      if (accept) {
        dialog.accept();
      } else {
        dialog.dismiss();
      }
    });
  }
}
