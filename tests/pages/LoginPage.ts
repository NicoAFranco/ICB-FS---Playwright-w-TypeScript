import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly txtUsuario: Locator;
  readonly txtClave: Locator;
  readonly btnContinuar: Locator;
  readonly btnConvierteteCliente: Locator;
  readonly btnYaEresCliente: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.txtUsuario = page.locator("[data-cy='user mail']");
    this.txtClave = page.locator("input[type=password]");
    this.btnContinuar = page.locator("[data-cy='iniciar sesion']");
    this.btnConvierteteCliente = page.locator("[data-cy='registro']");
    this.btnYaEresCliente = page.locator('div.login-button:nth-child(2)>div');
    this.errorMessage = page.locator('h3[data-test="error"]');
  }

  async navigateToLogin(): Promise<void> {
    await this.navigateTo('/login');
  }

  async iniciarSesion(username: string, password: string): Promise<void> {
    await this.fillField(this.txtUsuario, username);
    await this.fillField(this.txtClave, password);
    await this.clickElement(this.btnContinuar);
    await this.page.waitForTimeout(5000);
  }

  async yaEresCliente(): Promise<void> {
    await this.clickElement(this.btnYaEresCliente);
  }

  async validateErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.page.locator('div')).toContainText(expectedMessage);
  }

  async validateSuccessfulLogin(): Promise<void> {
    // Close any modal that might appear
    const closeIcon = this.page.locator("svg[data-testid='CloseIcon']").first();
    if (await this.isElementVisible(closeIcon)) {
      await this.clickElement(closeIcon);
    }
    await expect(this.page.locator('div')).toContainText('Mi perfil');
  }

  async validateModuleWithoutErrors(): Promise<void> {
    await expect(this.page.locator('form[action="sendSoporte"]')).not.toBeVisible();
    await expect(this.page.locator('body')).not.toContainText('Problema en la aplicación');
  }
}
