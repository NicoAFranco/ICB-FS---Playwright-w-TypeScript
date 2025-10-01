import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for an element to be visible
   */
  async waitForElement(locator: Locator, timeout: number = 30000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Click on an element with retry logic
   */
  async clickElement(locator: Locator, timeout: number = 30000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.click();
  }

  /**
   * Fill an input field
   */
  async fillField(locator: Locator, text: string, timeout: number = 30000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Select text from a dropdown
   */
  async selectFromDropdown(locator: Locator, text: string, timeout: number = 30000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.selectOption(text);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get text content from an element
   */
  async getElementText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return await locator.textContent() || '';
  }

  /**
   * Wait for URL to contain specific text
   */
  async waitForUrlContains(text: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForURL(`**/*${text}*`, { timeout });
  }

  /**
   * Validate that URL contains expected text
   */
  async validateUrlContains(expectedUrl: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedUrl));
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true 
    });
  }

  /**
   * Scroll to an element
   */
  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Handle alerts/dialogs
   */
  async handleAlert(accept: boolean = true): Promise<void> {
    this.page.on('dialog', dialog => {
      if (accept) {
        dialog.accept();
      } else {
        dialog.dismiss();
      }
    });
  }

  /**
   * Wait for network to be idle
   */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}
