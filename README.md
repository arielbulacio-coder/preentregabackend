# TechLab - Proyecto Final Node.js
## 📦 Pre-entrega: CLI de Gestión de Productos (FakeStore API)

¡Bienvenido al sistema de administración de productos para la tienda en línea de **TechLab**! Este proyecto implementa una herramienta interactiva por línea de comandos (CLI) construida sobre **Node.js** que consume y manipula la API REST de [FakeStore](https://fakestoreapi.com/) de forma asíncrona, robusta y con una interfaz de consola premium y estilizada.

---

## 🚀 Requisitos de Ejecución
- **Node.js** v18.0.0 o superior (para soporte nativo de la API Fetch global).
- **npm** (gestor de paquetes de Node.js).
- **Cero dependencias externas**: El programa se ejecuta de forma nativa e inmediata sin necesidad de instalar paquetes de terceros.

---

## 🛠️ Instalación y Configuración

1. **Clonar e ingresar al proyecto**:
   ```bash
   git clone https://github.com/arielbulacio-coder/preentregabackend.git
   cd preentregabackend
   ```

2. **Estructura del Proyecto**:
   El proyecto cuenta con los siguientes archivos base:
   - `index.js`: Punto de entrada principal y lógica completa del CLI (controlador, formateadores, y manejador de peticiones).
   - `package.json`: Configurado con `"type": "module"` para soporte nativo de módulos ES6 y script `"start"` automatizado.
   - `README.md`: Este manual de uso detallado.

---

## 💻 Comandos del CLI (Ejemplos de Uso)

Todos los comandos se invocan a través de `npm run start` seguido del método HTTP y los argumentos requeridos:

### 1. Consultar Todos los Productos
Recupera el catálogo completo de productos y los muestra en una tabla estilizada de consola.
```bash
npm run start GET products
```

### 2. Consultar un Producto Específico
Obtiene los detalles de un producto mediante su identificador numérico y lo renderiza dentro de una **tarjeta visual (Product Card)** en la terminal.
```bash
npm run start GET products/5
```
*(También realiza una demostración en vivo de los operadores **Destructuring** y **Rest/Spread** separando los atributos).*

### 3. Crear un Producto Nuevo
Envía una petición de creación (POST) al servidor de FakeStore con los parámetros provistos por consola y retorna el ID generado.
```bash
npm run start POST products "TechLab Developer Laptop" 1499.99 "electronics"
```
> **Nota:** Recuerda envolver el título y la categoría en comillas si contienen espacios.

### 4. Eliminar un Producto
Envía una petición de baja (DELETE) para un identificador específico y devuelve la respuesta del servidor con los detalles del producto que fue eliminado.
```bash
npm run start DELETE products/2
```

---

## 💡 Conceptos Técnicos Demostrados

El código se ha escrito siguiendo las mejores prácticas y los requisitos especificados por el equipo docente de TechLab:

1. **ESModules**: Habilitado nativamente mediante `"type": "module"` en `package.json` e importaciones de tipo ES6.
2. **API Fetch (Asíncrona)**: Utiliza llamadas `async/await` estructuradas para interactuar con la API REST remota sin bloquear el hilo principal de ejecución.
3. **process.argv (Parsing)**: Extracción y mapeo dinámico de los argumentos del sistema para estructurar los parámetros HTTP de entrada.
4. **Destructuring & Rest/Spread**: 
   - Utilizado para extraer títulos y precios de manera limpia:
     ```javascript
     const { title, price, ...otros } = product;
     ```
   - Utilizado para clonar y extender objetos de respuesta con metadatos.
5. **String Methods (Split & Padding)**: 
   - Segmentación de rutas mediante `.split('/')`.
   - Formateo visual exacto de celdas y tarjetas de terminal mediante `.padEnd()` y `.padStart()`.
6. **Aesthetics / UX**: El programa está diseñado para impactar visualmente, utilizando códigos de escape ANSI para proporcionar colores de estado, tipografía en negrita, y delimitadores gráficos estructurados.

---

## 🌟 Desarrollado para
**TechLab - Curso de Node.js 2026**
*Facilitado por Lugia & Mirty*
