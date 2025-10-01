import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ListaComprasPage extends BasePage {
  readonly titulo: Locator;
  readonly crearLista: Locator;
  readonly listas: Locator;
  readonly filtroDeListas: Locator;
  readonly direccionDespacho: Locator;
  readonly paginacionAtras: Locator;
  readonly paginacionAdelante: Locator;
  readonly emptyState: Locator;
  readonly menuLista: Locator;

  constructor(page: Page) {
    super(page);
    this.titulo = page.locator('.shoppingList_header');
    this.crearLista = page.locator('.shoppingList_body_filter > .button_desktop > [data-cy]');
    this.listas = page.locator('.tableShoppingList-table');
    this.filtroDeListas = page.locator('[data-cy="buscar lista"]');
    this.direccionDespacho = page.locator('[data-cy="lista direc"]');
    this.paginacionAtras = page.locator('[data-cy="Flecha Izq"]');
    this.paginacionAdelante = page.locator('[data-cy="Flecha Der"]');
    this.emptyState = page.locator('.shoppingList_body_empty');
    this.menuLista = page.locator('[data-cy="menu lista"]');
  }

  async verificarElementosVisibles(): Promise<void> {
    await this.scrollToElement(this.titulo);
    await expect(this.titulo).toBeVisible();
    await expect(this.crearLista).toBeVisible();
    await expect(this.direccionDespacho).toBeVisible();
    await expect(this.filtroDeListas).toBeVisible();
    
    // Verificar si hay listas o el estado vacío
    const hayListas = await this.isElementVisible(this.listas);
    
    if (hayListas) {
      // Si hay listas, verificar elementos de lista
      await expect(this.listas).toBeVisible();
      await this.verificarMenuLista();
      await this.scrollToElement(this.paginacionAtras);
      await expect(this.paginacionAtras).toBeVisible();
      await this.scrollToElement(this.paginacionAdelante);
      await expect(this.paginacionAdelante).toBeVisible();
    } else {
      // Si no hay listas, verificar estado vacío
      await expect(this.emptyState).toBeVisible();
    }
  }

  async verificarMenuLista(): Promise<void> {
    // Verificar que el menú de lista esté visible solo cuando hay listas
    await expect(this.menuLista).toBeVisible();
  }

  async crearNuevaLista(nombreLista: string): Promise<void> {
    await this.clickElement(this.crearLista);
    // Add logic to create new list with given name
    // This would depend on the modal or form that appears
  }

  async buscarLista(terminoBusqueda: string): Promise<void> {
    await this.fillField(this.filtroDeListas, terminoBusqueda);
  }

  async navegarPaginaSiguiente(): Promise<void> {
    await this.clickElement(this.paginacionAdelante);
  }

  async navegarPaginaAnterior(): Promise<void> {
    await this.clickElement(this.paginacionAtras);
  }

  async seleccionarDireccionDespacho(direccion: string): Promise<void> {
    await this.clickElement(this.direccionDespacho);
    // Add logic to select specific address
  }
}
