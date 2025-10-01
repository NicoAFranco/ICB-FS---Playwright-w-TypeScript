import { TestUser, TEST_USERS, TEST_MESSAGES } from './TestData';

export class DataProvider {
  /**
   * Get test user by key
   */
  static getUser(userKey: keyof typeof TEST_USERS): TestUser {
    return TEST_USERS[userKey];
  }

  /**
   * Get test message by key
   */
  static getMessage(messageKey: keyof typeof TEST_MESSAGES): string {
    return TEST_MESSAGES[messageKey];
  }

  /**
   * Get random user from available users
   */
  static getRandomUser(): TestUser {
    const userKeys = Object.keys(TEST_USERS) as Array<keyof typeof TEST_USERS>;
    const randomKey = userKeys[Math.floor(Math.random() * userKeys.length)];
    return TEST_USERS[randomKey];
  }

  /**
   * Generate test data for product list
   */
  static getProductTestData(): Array<{ nombreProducto: string }> {
    return [
      { nombreProducto: 'CHULETA VETADA MARINADA 5 kg 220-260 g' },
      { nombreProducto: 'COSTILLAR CERDO 2UN IVP CJ 20 Kg USA' },
      { nombreProducto: 'COSTILLAR DE CERDA 2 UN IVP CJ 15 KG' },
      { nombreProducto: 'POSTA NEGRA CAT V VACIO PARAGUAY' }
    ];
  }

  /**
   * Get test addresses
   */
  static getTestAddresses(): Array<string> {
    return [
      'FS1728-17 | Cañaveral',
      'Dirección Principal',
      'Oficina Central',
      'Sucursal Norte'
    ];
  }

  /**
   * Get test company names
   */
  static getTestCompanies(): Array<string> {
    return [
      'IDEAL S.A',
      'EMPRESA TEST',
      'CLIENTE DEMO',
      'COMPAÑÍA EJEMPLO'
    ];
  }

  /**
   * Generate random test data
   */
  static generateRandomTestData(): {
    email: string;
    company: string;
    address: string;
  } {
    const timestamp = Date.now();
    return {
      email: `test.user.${timestamp}@example.com`,
      company: `Test Company ${timestamp}`,
      address: `Test Address ${timestamp}`
    };
  }

  /**
   * Get environment-specific test data
   */
  static getEnvironmentTestData(environment: string): any {
    const baseData = {
      dev: {
        timeout: 30000,
        retries: 2,
        slowMo: 100
      },
      qa: {
        timeout: 30000,
        retries: 1,
        slowMo: 50
      },
      stage: {
        timeout: 30000,
        retries: 1,
        slowMo: 0
      }
    };

    return baseData[environment] || baseData.stage;
  }

  /**
   * Get test scenarios by category
   */
  static getTestScenarios(category: string): Array<any> {
    const scenarios: Record<string, Array<any>> = {
      login: [
        { username: 'valid_user', password: 'valid_password', expected: 'success' },
        { username: 'invalid_user', password: 'valid_password', expected: 'error' },
        { username: 'valid_user', password: 'invalid_password', expected: 'error' }
      ],
      smoke: [
        { section: 'Historial de Pedido' },
        { section: 'Ingresa un Pedido' },
        { section: 'Lista de Compras' },
        { section: 'Tutoriales' },
        { section: 'Servicio al cliente' },
        { section: 'Mi Perfil' }
      ],
      lista_compras: [
        { action: 'create_list', name: 'Lista Test 1' },
        { action: 'search_list', term: 'test' },
        { action: 'navigate_pages', direction: 'next' }
      ]
    };

    return scenarios[category] || [];
  }
}
