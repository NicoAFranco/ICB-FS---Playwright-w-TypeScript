import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InicioPage } from './pages/InicioPage';

test.describe('ICB Food Services - Smoke Tests', () => {
  let loginPage: LoginPage;
  let inicioPage: InicioPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inicioPage = new InicioPage(page);
    
    // Login with valid credentials
    await loginPage.navigateToLogin();
    await loginPage.iniciarSesion('toto2brains@yopmail.com', '12345-Ab');
    
    // Verify successful login
    await expect(page).not.toHaveURL(/.*\/login/);
  });

  test('@smoke - Verify main page elements after login', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    
    // Verify sidebar elements
    await inicioPage.visualizarLogoActivo();
    await inicioPage.visualizarCupoDisponible();
    await inicioPage.visualizarBotonPerfilActivo();
    await inicioPage.visualizarDataUserCorrecto();
    await inicioPage.visualizarBotonCarrito();
    await inicioPage.visualizarBotonCerrarSesion();
    
    // Verify header elements
    await inicioPage.visualizarCarrusel();
    
    // Verify home elements
    await inicioPage.scrollHastaHomeCards();
    
    const homeCards = [
      { selector: '.home__cards > :nth-child(2)', name: 'Lista de compras' },
      { selector: '.home__cards > :nth-child(3)', name: 'Historial de pedidos' },
      { selector: '.home__cards > :nth-child(4)', name: 'Tutoriales' },
      { selector: '.home__cards > :nth-child(5)', name: 'Servicio cliente' }
    ];

    for (const card of homeCards) {
      await inicioPage.visualizarHomeCardsActivas(card);
    }
  });

  test('@smoke - Verify Historial de Pedido section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Historial de Pedido');
    await inicioPage.visualizarElementosHistorialPedido();
  });

  test('@smoke - Verify Ingresa un Pedido section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Ingresa un Pedido');
    await inicioPage.visualizarElementosIngresaPedido();
  });

  test('@smoke - Verify Lista de Compras section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Lista de Compras');
    await inicioPage.visualizarElementosListaCompras();
  });

  test('@smoke - Verify Tutoriales section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Tutoriales');
    await inicioPage.visualizarElementosTutoriales();
  });

  test('@smoke - Verify Servicio al cliente section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Servicio al cliente');
    await inicioPage.visualizarElementosServicioCliente();
  });

  test('@smoke - Verify Footer elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.visualizarElementosFooter();
  });

  test('@smoke - Verify Mi Perfil section elements', async ({ page }) => {
    await inicioPage.confirmarCerrarModalRazonSocial();
    await inicioPage.redirigirASeccion('Mi Perfil');
    await inicioPage.visualizarElementosMiPerfilPersonal();
    await inicioPage.visualizarElementosMiPerfilEmpresa();
  });
});
