import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('ICB Food Services - Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test('@login - Successful login with valid credentials', async ({ page }) => {
    // Test data from the original Cypress feature file
    const username = 'yefri.ruiz@2brains.lat';
    const password = 'Ab-12345';
    const expectedMessage = 'Mi perfil';

    await loginPage.iniciarSesion(username, password);
    await loginPage.validateSuccessfulLogin();
  });

  test('@login - Failed login with invalid password', async ({ page }) => {
    const username = 'yefri.ruiz@2brains.lat';
    const password = 'Fail25+';
    const expectedMessage = 'El nombre de usuario y/o contraseña no es correcto, por favor, verifique y vuelva a intentarlo';

    await loginPage.iniciarSesion(username, password);
    await loginPage.validateErrorMessage(expectedMessage);
  });

  test('@login - Navigate to "Ya eres cliente" section', async ({ page }) => {
    await loginPage.yaEresCliente();
    // Add validation for the "Ya eres cliente" page
    await expect(page).toHaveURL(/.*ya.*eres.*cliente/i);
  });

  test('@login - Validate module loads without errors', async ({ page }) => {
    await loginPage.validateModuleWithoutErrors();
  });
});
