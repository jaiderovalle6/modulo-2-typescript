# Sistema de Gestión de Productos y Pedidos

Mini-proyecto desarrollado como parte del **Módulo II - Fundamentos de TypeScript** del curso de **Express.js con TypeScript**.

El proyecto tiene como objetivo aplicar los fundamentos de TypeScript mediante la construcción de un pequeño sistema para gestionar productos, clientes y pedidos.

## 📋 Descripción

Durante el desarrollo del proyecto se aplicaron conceptos fundamentales de TypeScript como:

* Tipos primitivos (`string`, `number`, `boolean`)
* Inferencia de tipos
* Arrays y objetos tipados
* Interfaces
* Propiedades opcionales
* Type aliases
* Union types
* Funciones tipadas
* Narrowing
* Enums
* Generics
* Módulos
* Uso seguro de `unknown`
* Organización del código por responsabilidades

El proyecto permite trabajar con un catálogo de productos, buscar productos por identificador, crear clientes y pedidos, calcular automáticamente el total de un pedido y controlar los estados y métodos de pago mediante tipos.

## 🛠️ Tecnologías utilizadas

* **Node.js**
* **TypeScript**
* **npm**
* **Git**
* **tsx**
* **@types/node**

## 📁 Estructura del proyecto

```text
modulo-2-typescript/
│
├── src/
│   ├── models/
│   │   ├── product.ts
│   │   ├── customer.ts
│   │   └── order.ts
│   │
│   ├── services/
│   │   ├── product.service.ts
│   │   └── order.service.ts
│   │
│   ├── types/
│   │   └── response.ts
│   │
│   └── index.ts
│
├── dist/
│
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Instalación

Para ejecutar el proyecto localmente, primero se debe clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Ingresar a la carpeta del proyecto:

```bash
cd modulo-2-typescript
```

Instalar las dependencias:

```bash
npm install
```

## ▶️ Ejecución

### Modo desarrollo

Para ejecutar el proyecto directamente con TypeScript:

```bash
npm run start
```

También se puede utilizar el modo de desarrollo con reinicio automático:

```bash
npm run dev
```

### Verificar tipos

Para comprobar que el código TypeScript no tenga errores:

```bash
npm run typecheck
```

### Compilar el proyecto

Para convertir el código TypeScript a JavaScript:

```bash
npm run build
```

Los archivos compilados se generan dentro de la carpeta `dist`.

### Ejecutar la versión compilada

```bash
npm run serve
```

### Ejecutar todas las comprobaciones

```bash
npm run check
```

Este comando ejecuta:

```bash
npm run typecheck
npm run build
```

## 🧩 Funcionalidades principales

### Productos

El sistema maneja productos mediante la interfaz `Product`, que contiene:

* `id`
* `name`
* `description`
* `price`
* `stock`
* `available`

También permite buscar productos mediante su identificador y actualizar su stock.

### Clientes

Los clientes utilizan la interfaz `Customer`, con información como:

* `id`
* `name`
* `email`
* `phone`

El teléfono es opcional.

### Pedidos

Los pedidos utilizan la interfaz `Order` y contienen:

* Identificador del pedido
* Cliente
* Productos del pedido
* Estado
* Método de pago
* Total

Los estados permitidos son:

```text
pending
paid
shipped
cancelled
```

Los métodos de pago disponibles son:

```text
CASH
CARD
TRANSFER
```

## 💰 Cálculo del pedido

El sistema calcula automáticamente el total utilizando el precio unitario y la cantidad de cada producto.

Ejemplo:

```text
1 Laptop  = $2.800.000
2 Mouse   = $160.000
---------------------
Total     = $2.960.000
```

## 🧠 Conceptos de TypeScript aplicados

| Concepto                      | Aplicación                                 |
| ----------------------------- | ------------------------------------------ |
| `string`, `number`, `boolean` | Datos básicos de productos y clientes      |
| Inferencia                    | Variables cuyo tipo puede ser deducido     |
| Arrays                        | Catálogos y elementos de pedidos           |
| `interface`                   | Modelos `Product`, `Customer` y `Order`    |
| Propiedades opcionales        | `description` y `phone`                    |
| `type`                        | Alias y estados del pedido                 |
| Union types                   | `OrderStatus`                              |
| Funciones tipadas             | Cálculo, búsqueda y actualización de stock |
| `undefined`                   | Resultado de búsqueda de productos         |
| Narrowing                     | Validación de productos encontrados        |
| `enum`                        | Métodos de pago                            |
| Generics                      | `ServiceResponse<T>`                       |
| `unknown`                     | Manejo seguro de valores desconocidos      |
| Módulos                       | Separación de modelos, servicios y tipos   |

## 📦 Respuestas genéricas

El proyecto utiliza `ServiceResponse<T>` para crear respuestas reutilizables sin perder el tipado:

```typescript
interface ServiceResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
```

Esto permite utilizar la misma estructura con diferentes tipos de datos, por ejemplo:

```typescript
ServiceResponse<Product>
```

o:

```typescript
ServiceResponse<Product[]>
```

## 🔒 Seguridad de tipos

Se evita utilizar `any` innecesariamente, ya que desactiva gran parte de la protección proporcionada por TypeScript.

Para valores cuyo tipo no se conoce se utiliza `unknown`, realizando primero una comprobación antes de trabajar con el dato.

## ✅ Verificación

Antes de considerar terminado el proyecto se deben ejecutar:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

El proyecto debe compilar correctamente y no presentar errores de TypeScript.

También se puede ejecutar:

```bash
npm run check
```

para realizar la comprobación de tipos y compilación.

## 📚 Aprendizajes

Con este mini-proyecto se reforzaron los fundamentos de TypeScript y su aplicación práctica en un proyecto organizado por módulos.

La estructura desarrollada sirve como base para el siguiente módulo, donde los modelos, servicios y tipos podrán utilizarse dentro de una API construida con **Express.js**.

## 👨‍💻 Autor

**Jaider Andrés González Ovalle**

Proyecto académico — **SENA**

**Curso:** Express.js con TypeScript
**Módulo:** II - Fundamentos de TypeScript
