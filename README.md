# ICB Food Services - Playwright Automation Tests

Este proyecto contiene los tests automatizados para ICB Food Services migrados de Cypress a Playwright con TypeScript.

## 🚀 Características

- **Playwright** con TypeScript para testing robusto
- **Page Object Model** para mejor mantenibilidad
- **Múltiples ambientes** (Dev, QA, Stage)
- **Reportes con Allure** para análisis detallado
- **Tests paralelos** para ejecución rápida
- **Screenshots y videos** automáticos en fallos

## 📁 Estructura del Proyecto

```
playwright-ts/
├── tests/
│   ├── pages/           # Page Objects
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── InicioPage.ts
│   ├── utils/           # Utilidades y helpers
│   │   ├── TestData.ts
│   │   └── Helpers.ts
│   ├── fixtures/        # Datos de prueba
│   │   └── test-data.json
│   ├── login.spec.ts    # Tests de login
│   ├── smoke-test.spec.ts # Tests de smoke
│   ├── global-setup.ts
│   └── global-teardown.ts
├── playwright.config.ts # Configuración de Playwright
├── allure.config.ts     # Configuración de Allure
├── tsconfig.json        # Configuración de TypeScript
└── package.json         # Dependencias y scripts
```

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   cd playwright-ts
   npm install
   ```

2. **Instalar navegadores de Playwright:**
   ```bash
   npm run install:browsers
   ```

3. **Configurar variables de entorno:**
   ```bash
   cp env.example .env
   # Editar .env con tus configuraciones
   ```

## 🧪 Ejecución de Tests

### Comandos básicos

```bash
# Ejecutar todos los tests
npm test

# Ejecutar con interfaz gráfica
npm run test:ui

# Ejecutar en modo debug
npm run test:debug

# Ejecutar con navegador visible
npm run test:headed
```

### Ejecutar por ambiente

```bash
# Desarrollo
npm run test:dev

# QA
npm run test:qa

# Staging
npm run test:stage
```

### Ejecutar por categoría

```bash
# Tests de login
npm run test:login

# Tests de smoke
npm run test:smoke

# Tests móviles
npm run test:mobile
```

## 📊 Reportes

### HTML Report
```bash
npm run test:report
```

### Allure Report
```bash
# Generar reporte Allure
npx allure generate allure-results --clean -o allure-reports

# Abrir reporte Allure
npx allure open allure-reports
```

## 🔧 Configuración

### Ambientes

El proyecto está configurado para trabajar con tres ambientes:

- **Development**: `https://piaqa.icbfs.cl`
- **QA**: `https://piaqa.icbfs.cl`
- **Staging**: `https://pia-testing.icbfs.cl`

### Navegadores

Por defecto, los tests se ejecutan en:
- Chrome (Desktop)
- Firefox (Desktop)
- Chrome (Mobile)

## 📝 Migración de Cypress

### Principales cambios realizados:

1. **Page Objects**: Migrados de JavaScript a TypeScript con mejor tipado
2. **Step Definitions**: Convertidos a tests nativos de Playwright
3. **Configuración**: Adaptada para múltiples ambientes y reportes
4. **Utilidades**: Creadas funciones helper reutilizables

### Mapeo de comandos:

| Cypress | Playwright |
|---------|------------|
| `cy.visit()` | `page.goto()` |
| `cy.get()` | `page.locator()` |
| `cy.click()` | `element.click()` |
| `cy.type()` | `element.fill()` |
| `cy.should()` | `expect()` |
| `cy.wait()` | `page.waitForTimeout()` |

## 🚨 Troubleshooting

### Problemas comunes:

1. **Timeout errors**: Aumentar `actionTimeout` en `playwright.config.ts`
2. **Element not found**: Verificar selectores en Page Objects
3. **Network issues**: Verificar `baseURL` en configuración

### Logs y debugging:

- Screenshots automáticos en fallos
- Videos de ejecución en fallos
- Traces para debugging detallado

## 🤝 Contribución

1. Crear nueva rama para cambios
2. Seguir convenciones de naming
3. Actualizar documentación si es necesario
4. Ejecutar tests antes de commit

## 📞 Soporte

Para preguntas o problemas, contactar al equipo de QA de ICB Food Services.
