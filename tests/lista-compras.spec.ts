import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InicioPage } from './pages/InicioPage';
import { ListaComprasPage } from './pages/ListaComprasPage';

test.describe('ICB Food Services - Lista de Compras Tests', () => {
  let loginPage: LoginPage;
  let inicioPage: InicioPage;
  let listaComprasPage: ListaComprasPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inicioPage = new InicioPage(page);
    listaComprasPage = new ListaComprasPage(page);
    
    // Login with valid credentials
    await loginPage.navigateToLogin();
    await loginPage.iniciarSesion('yefri.ruiz@2brains.lat', 'Ab-12345');
    
    // Verify successful login
    await expect(page).not.toHaveURL(/.*\/login/);
  });

  test('Crear lista de compras - Verificar elementos principales', async ({ page }) => {
    // Select reason social and confirm modal
    await inicioPage.seleccionarRazonSocial('Normal', 'IDEAL S.A');
    await inicioPage.confirmarCerrarModalRazonSocial();
    
    // Navigate to Lista de Compras section
    await inicioPage.redirigirASeccion('Lista de Compras');
    
    // Verify main elements are visible
    await listaComprasPage.verificarElementosVisibles();
  });

  test('Crear lista de compras - Navegación entre páginas', async ({ page }) => {
    await inicioPage.seleccionarRazonSocial('Normal', 'IDEAL S.A');
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Lista de Compras');
    
    // Check if pagination is available
    const hayListas = await listaComprasPage.isElementVisible(listaComprasPage.listas);
    
    if (hayListas) {
      // Test pagination if lists exist
      await listaComprasPage.navegarPaginaSiguiente();
      await listaComprasPage.navegarPaginaAnterior();
    }
  });

  test('Crear lista de compras - Buscar listas existentes', async ({ page }) => {
    await inicioPage.seleccionarRazonSocial('Normal', 'IDEAL S.A');
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Lista de Compras');
    
    // Test search functionality
    await listaComprasPage.buscarLista('test');
    await page.waitForTimeout(2000); // Wait for search results
  });

  test('Crear lista de compras - Seleccionar dirección de despacho', async ({ page }) => {
    await inicioPage.seleccionarRazonSocial('Normal', 'IDEAL S.A');
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Lista de Compras');
    
    // Test address selection
    await listaComprasPage.seleccionarDireccionDespacho('Dirección Principal');
  });
});
