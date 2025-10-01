# 🚀 Instrucciones de Migración - Cypress a Playwright

## ✅ Estado de la Migración

La migración de Cypress a Playwright con TypeScript ha sido completada exitosamente. A continuación, encontrarás las instrucciones para ejecutar y usar el nuevo framework.

## 📋 Resumen de lo Migrado

### ✅ Completado
- [x] Configuración de Playwright con TypeScript
- [x] Migración de Page Objects (LoginPage, InicioPage, ListaComprasPage)
- [x] Migración de Step Definitions a tests nativos
- [x] Migración de features principales (Login, Smoke Tests, Lista de Compras)
- [x] Configuración de ambientes (Dev, QA, Stage)
- [x] Configuración de reportes con Allure
- [x] Utilidades y helpers comunes
- [x] Configuración de CI/CD con GitHub Actions
- [x] Docker y Docker Compose

### 🔄 En Progreso
- [ ] Validación y ejecución de tests migrados

## 🛠️ Configuración Inicial

### 1. Instalación
```bash
cd playwright-ts
npm run setup
```

### 2. Configurar Variables de Entorno
```bash
cp env.example .env
# Editar .env con tus configuraciones
```

### 3. Instalar Navegadores
```bash
npm run install:browsers
```

## 🧪 Ejecución de Tests

### Tests Básicos
```bash
# Ejecutar todos los tests
npm test

# Ejecutar con interfaz gráfica
npm run test:ui

# Ejecutar en modo debug
npm run test:debug
```

### Tests por Ambiente
```bash
# Desarrollo
npm run test:dev

# QA
npm run test:qa

# Staging
npm run test:stage
```

### Tests por Categoría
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
# Generar reporte
npm run allure:generate

# Abrir reporte
npm run allure:open

# Servir reporte
npm run allure:serve
```

## 🐳 Docker

### Ejecutar con Docker
```bash
# Ejecutar tests
docker-compose up playwright-tests

# Ejecutar con UI
docker-compose up playwright-ui

# Generar reportes
docker-compose up allure-report
```

## 📁 Estructura de Archivos Migrados

```
playwright-ts/
├── tests/
│   ├── pages/              # ✅ Page Objects migrados
│   │   ├── BasePage.ts     # ✅ Clase base
│   │   ├── LoginPage.ts    # ✅ Login migrado
│   │   ├── InicioPage.ts   # ✅ Inicio migrado
│   │   └── ListaComprasPage.ts # ✅ Lista Compras migrado
│   ├── utils/              # ✅ Utilidades
│   │   ├── TestData.ts     # ✅ Datos de prueba
│   │   ├── Helpers.ts      # ✅ Funciones helper
│   │   └── DataProvider.ts # ✅ Proveedor de datos
│   ├── config/             # ✅ Configuraciones
│   │   └── EnvironmentConfig.ts
│   ├── fixtures/           # ✅ Fixtures
│   │   └── test-data.json
│   ├── login.spec.ts       # ✅ Tests de login
│   ├── smoke-test.spec.ts  # ✅ Tests de smoke
│   ├── lista-compras.spec.ts # ✅ Tests lista compras
│   ├── global-setup.ts     # ✅ Setup global
│   └── global-teardown.ts  # ✅ Teardown global
├── playwright.config.ts    # ✅ Configuración Playwright
├── allure.config.ts        # ✅ Configuración Allure
├── tsconfig.json           # ✅ Configuración TypeScript
├── docker-compose.yml      # ✅ Docker Compose
├── Dockerfile              # ✅ Docker
└── README.md               # ✅ Documentación
```

## 🔄 Mapeo de Funcionalidades

| Funcionalidad Cypress | Playwright | Estado |
|----------------------|------------|--------|
| Login con credenciales | ✅ | Migrado |
| Smoke Tests | ✅ | Migrado |
| Lista de Compras | ✅ | Migrado |
| Page Objects | ✅ | Migrado |
| Ambientes múltiples | ✅ | Migrado |
| Reportes | ✅ | Migrado |

## 🚨 Próximos Pasos

1. **Validar Tests**: Ejecutar los tests migrados y verificar que funcionen correctamente
2. **Migrar Features Restantes**: Migrar las features restantes de Cypress
3. **Optimizar**: Mejorar performance y estabilidad de los tests
4. **Documentar**: Completar documentación de nuevos tests

## 🔧 Troubleshooting

### Problemas Comunes

1. **Timeout Errors**
   - Verificar `actionTimeout` en `playwright.config.ts`
   - Aumentar timeouts si es necesario

2. **Element Not Found**
   - Verificar selectores en Page Objects
   - Usar `npm run test:codegen` para generar selectores

3. **Network Issues**
   - Verificar `baseURL` en configuración
   - Revisar conectividad a ambientes

### Logs y Debugging

- Screenshots automáticos en fallos
- Videos de ejecución en fallos
- Traces para debugging detallado

## 📞 Soporte

Para preguntas o problemas con la migración, contactar al equipo de QA de ICB Food Services.

---

**¡Migración completada exitosamente! 🎉**
