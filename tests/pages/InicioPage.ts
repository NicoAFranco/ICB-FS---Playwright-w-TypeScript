import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InicioPage extends BasePage {
  readonly logoActivo: Locator;
  readonly cupoDisponible: Locator;
  readonly botonPerfilActivo: Locator;
  readonly dataUserCorrecto: Locator;
  readonly botonCarrito: Locator;
  readonly botonCerrarSesion: Locator;
  readonly carrusel: Locator;
  readonly homeCards: Locator;
  readonly modalRazonSocial: Locator;
  readonly botonConfirmarModal: Locator;

  constructor(page: Page) {
    super(page);
    this.logoActivo = page.locator('#sidebar-logo');
    this.cupoDisponible = page.locator('.left_bar_contenedor_logo > .content-buttons > :nth-child(1) > .credit-line');
    this.botonPerfilActivo = page.locator('.sidebar_option');
    this.dataUserCorrecto = page.locator('[style="display: flex;"] > .menuMulticliente-main > [data-cy="user data"]');
    this.botonCarrito = page.locator('.sidebar_cart');
    this.botonCerrarSesion = page.locator('[style="display: flex;"] > [data-cy="cerrar sesion"]');
    this.carrusel = page.locator('.carouselHome__contentContainer > .carouselHome__buttonContainer');
    this.homeCards = page.locator('.home__cards');
    this.modalRazonSocial = page.locator('[slot="button"] > .button_desktop > [data-cy]');
    this.botonConfirmarModal = page.locator('[slot="button"] > .button_desktop > [data-cy]');
  }

  // Sidebar elements validation
  async visualizarLogoActivo(): Promise<void> {
    await this.waitForElement(this.logoActivo);
    await expect(this.logoActivo).toBeVisible();
    await this.clickElement(this.logoActivo);
  }

  async visualizarCupoDisponible(): Promise<void> {
    await this.waitForElement(this.cupoDisponible);
    await expect(this.cupoDisponible).toBeVisible();
    await expect(this.cupoDisponible).not.toBeEmpty();
  }

  async visualizarBotonPerfilActivo(): Promise<void> {
    await this.waitForElement(this.botonPerfilActivo);
    await expect(this.botonPerfilActivo).toBeVisible();
  }

  async visualizarDataUserCorrecto(): Promise<void> {
    await this.waitForElement(this.dataUserCorrecto);
    await expect(this.dataUserCorrecto).toBeVisible();
    await expect(this.dataUserCorrecto).not.toBeEmpty();
  }

  async visualizarBotonCarrito(): Promise<void> {
    await this.waitForElement(this.botonCarrito);
    await expect(this.botonCarrito).toBeVisible();
  }

  async visualizarBotonCerrarSesion(): Promise<void> {
    await this.waitForElement(this.botonCerrarSesion);
    await expect(this.botonCerrarSesion).toBeVisible();
  }

  // Header elements validation
  async visualizarCarrusel(): Promise<void> {
    await this.waitForElement(this.carrusel);
    await expect(this.carrusel).toBeVisible();
  }

  // Home cards validation
  async scrollHastaHomeCards(): Promise<void> {
    const lastCard = this.page.locator('.home__cards > :nth-child(5)');
    await this.scrollToElement(lastCard);
    await expect(lastCard).toBeVisible();
  }

  async visualizarHomeCardsActivas(card: { selector: string; name: string }): Promise<void> {
    const cardElement = this.page.locator(card.selector);
    await expect(cardElement).toBeVisible();
    await expect(cardElement).not.toBeEmpty();
  }

  // Modal handling
  async confirmarCerrarModalRazonSocial(): Promise<void> {
    // Wait for modal to be visible
    await this.waitForElement(this.modalRazonSocial, 10000);
    await expect(this.modalRazonSocial).toBeVisible();
    
    // Click confirm button
    await this.clickElement(this.botonConfirmarModal);
    
    // Wait and verify modal is closed
    await expect(this.modalRazonSocial).not.toBeVisible({ timeout: 10000 });
    
    // Additional verification: ensure main page content is visible
    await this.scrollToElement(this.homeCards);
    await expect(this.homeCards).toBeVisible({ timeout: 10000 });
  }

  // Navigation methods
  async redirigirASeccion(seccion: string): Promise<void> {
    switch (seccion) {
      case 'Historial de Pedido':
        await this.navegarAHistorialPedido();
        break;
      case 'Ingresa un Pedido':
        await this.navegarAIngresaPedido();
        break;
      case 'Lista de Compras':
        await this.navegarAListaCompras();
        break;
      case 'Tutoriales':
        await this.navegarATutoriales();
        break;
      case 'Servicio al cliente':
        await this.navegarAServicioCliente();
        break;
      case 'Mi Perfil':
        await this.navegarAMiPerfil();
        break;
      default:
        throw new Error(`Unknown section: ${seccion}`);
    }
  }

  private async navegarAHistorialPedido(): Promise<void> {
    const historialCard = this.page.locator('.home__cards > :nth-child(3)');
    await this.clickElement(historialCard);
    await this.waitForUrlContains('/orders_history');
  }

  private async navegarAIngresaPedido(): Promise<void> {
    const ingresaPedidoCard = this.page.locator('.home__card--product');
    await this.clickElement(ingresaPedidoCard);
    await this.waitForUrlContains('/products/search');
  }

  private async navegarAListaCompras(): Promise<void> {
    const listaComprasCard = this.page.locator('.home__cards > :nth-child(2)');
    await this.clickElement(listaComprasCard);
    await this.waitForUrlContains('/shopping_list');
  }

  private async navegarATutoriales(): Promise<void> {
    const tutorialesCard = this.page.locator('.home__cards > :nth-child(5)');
    await this.scrollToElement(tutorialesCard);
    await this.clickElement(tutorialesCard);
    await this.waitForUrlContains('/tutorial');
  }

  private async navegarAServicioCliente(): Promise<void> {
    const servicioCard = this.page.locator('.home__cards > :nth-child(6)');
    await this.scrollToElement(servicioCard);
    await this.clickElement(servicioCard);
    await this.waitForUrlContains('/technical_service');
  }

  private async navegarAMiPerfil(): Promise<void> {
    const perfilButton = this.page.locator('.sidebar_option_label');
    await this.scrollToElement(perfilButton);
    await this.clickElement(perfilButton);
    await this.waitForUrlContains('/profile');
  }

  // Section elements validation
  async visualizarElementosHistorialPedido(): Promise<void> {
    // Add specific elements validation for Historial de Pedido
    await expect(this.page.locator('body')).toContainText('Historial');
  }

  async visualizarElementosIngresaPedido(): Promise<void> {
    // Add specific elements validation for Ingresa un Pedido
    await expect(this.page.locator('body')).toContainText('Ingresa');
  }

  async visualizarElementosListaCompras(): Promise<void> {
    // Add specific elements validation for Lista de Compras
    await expect(this.page.locator('body')).toContainText('Lista');
  }

  async visualizarElementosTutoriales(): Promise<void> {
    // Add specific elements validation for Tutoriales
    await expect(this.page.locator('body')).toContainText('Tutorial');
  }

  async visualizarElementosServicioCliente(): Promise<void> {
    // Add specific elements validation for Servicio al Cliente
    await expect(this.page.locator('body')).toContainText('Servicio');
  }

  async visualizarElementosFooter(): Promise<void> {
    const footer = this.page.locator('.footer');
    await this.scrollToElement(footer);
    await expect(footer).toBeVisible();
    await expect(this.page.locator('.footer > img')).toBeVisible();
    await expect(this.page.locator('[data-cy="docs legal"]')).toBeVisible();
    await expect(this.page.locator(':nth-child(4) > :nth-child(1) > .footer_links_a')).toBeVisible();
    await expect(this.page.locator(':nth-child(4) > :nth-child(2) > .footer_links_a')).toBeVisible();
    await expect(this.page.locator(':nth-child(5) > :nth-child(1) > .footer_links_a')).toBeVisible();
  }

  async visualizarElementosMiPerfilPersonal(): Promise<void> {
    // Add specific elements validation for Mi Perfil - Información Personal
    await expect(this.page.locator('body')).toContainText('Personal');
  }

  async visualizarElementosMiPerfilEmpresa(): Promise<void> {
    // Add specific elements validation for Mi Perfil - Información Empresa
    await expect(this.page.locator('body')).toContainText('Empresa');
  }

  // Additional methods from original
  async seleccionarRazonSocial(tipoCliente: string, cliente: string): Promise<void> {
    await this.page.getByText('Razón Social').click();
    await this.page.getByText('Razón Social').fill(cliente);
    await this.page.getByRole('button', { name: cliente }).click();
    
    if (tipoCliente === 'Despacho Express') {
      await this.page.getByText('Dirección de despacho').click();
      await this.page.getByText('Dirección de despacho').fill('FS1728-17 | Cañaveral');
      await this.page.waitForTimeout(3000);
      await this.page.getByRole('button', { name: 'FS1728-17 | Cañaveral' }).click();
      await this.page.waitForTimeout(1000);
      await this.page.getByText('Confirmar').click();
      await this.page.locator('#2').check();
      await this.page.getByText('Confirmar').click();
    } else {
      await this.page.getByText('Confirmar').click();
    }
  }

  async editarPerfil(): Promise<void> {
    await this.page.getByRole('button', { name: 'Mi perfil' }).click();
    await this.page.getByText('Editar').click();
  }
}
