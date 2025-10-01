// Test data configuration for ICB Food Services tests

export interface TestUser {
  email: string;
  password: string;
  name?: string;
}

export interface EnvironmentConfig {
  baseUrl: string;
  name: string;
  timeout: number;
}

export const TEST_USERS: Record<string, TestUser> = {
  VALID_USER: {
    email: 'yefri.ruiz@2brains.lat',
    password: 'Ab-12345',
    name: 'Yefri Ruiz'
  },
  SMOKE_USER: {
    email: 'toto2brains@yopmail.com',
    password: '12345-Ab',
    name: 'Toto Test'
  },
  INVALID_USER: {
    email: 'yefri.ruiz@2brains.lat',
    password: 'Fail25+',
    name: 'Invalid User'
  }
};

export const ENVIRONMENTS: Record<string, EnvironmentConfig> = {
  DEV: {
    baseUrl: 'https://piaqa.icbfs.cl',
    name: 'Development',
    timeout: 30000
  },
  QA: {
    baseUrl: 'https://piaqa.icbfs.cl',
    name: 'QA',
    timeout: 30000
  },
  STAGE: {
    baseUrl: 'https://pia-testing.icbfs.cl',
    name: 'Staging',
    timeout: 30000
  }
};

export const TEST_MESSAGES = {
  LOGIN_SUCCESS: 'Mi perfil',
  LOGIN_ERROR: 'El nombre de usuario y/o contraseña no es correcto, por favor, verifique y vuelva a intentarlo',
  MODAL_CLOSED: 'Modal closed successfully'
};

export const SELECTORS = {
  LOGIN: {
    USER_EMAIL: "[data-cy='user mail']",
    PASSWORD: "input[type=password]",
    LOGIN_BUTTON: "[data-cy='iniciar sesion']",
    REGISTER_BUTTON: "[data-cy='registro']",
    YA_ERES_CLIENTE: 'div.login-button:nth-child(2)>div'
  },
  SIDEBAR: {
    LOGO: '#sidebar-logo',
    CREDIT_LINE: '.left_bar_contenedor_logo > .content-buttons > :nth-child(1) > .credit-line',
    PROFILE_OPTION: '.sidebar_option',
    USER_DATA: '[style="display: flex;"] > .menuMulticliente-main > [data-cy="user data"]',
    CART: '.sidebar_cart',
    LOGOUT: '[style="display: flex;"] > [data-cy="cerrar sesion"]'
  },
  HOME: {
    CAROUSEL: '.carouselHome__contentContainer > .carouselHome__buttonContainer',
    CARDS: '.home__cards',
    LISTA_COMPRAS: '.home__cards > :nth-child(2)',
    HISTORIAL_PEDIDOS: '.home__cards > :nth-child(3)',
    INGRESA_PEDIDO: '.home__card--product',
    TUTORIALES: '.home__cards > :nth-child(5)',
    SERVICIO_CLIENTE: '.home__cards > :nth-child(6)'
  },
  MODAL: {
    RAZON_SOCIAL: '[slot="button"] > .button_desktop > [data-cy]',
    CLOSE_ICON: "svg[data-testid='CloseIcon']"
  },
  FOOTER: {
    CONTAINER: '.footer',
    LOGO: '.footer > img',
    LEGAL_DOCS: '[data-cy="docs legal"]'
  }
};
