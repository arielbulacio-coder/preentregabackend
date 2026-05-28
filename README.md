# CLI de Productos - TechLab (Pre-entrega)

Este proyecto es la pre-entrega oficial para el curso de **Node.js en TechLab**. Consiste en una herramienta por consola que permite realizar operaciones asíncronas sobre el catálogo de productos de la API FakeStore.

## 👤 Autor
* **Ariel Bulacio**

---

## ⚡ Requisitos y Ejecución
Solo necesitas **Node.js v18** o superior instalado en tu equipo. El proyecto no requiere instalar librerías externas (cero dependencias).

Para ejecutar cualquiera de las opciones, corre el siguiente comando en la terminal:

```bash
npm run start <METODO> <RUTA> [PARAMETROS]
```

---

## 🚀 Comandos Disponibles

### 1. Listar todos los productos
Obtiene la lista completa del catálogo:
```bash
npm run start GET products
```

### 2. Buscar un producto por su ID
Obtiene la ficha de un producto específico:
```bash
npm run start GET products/5
```

### 3. Crear un nuevo producto
Registra un artículo enviando el título, precio y categoría:
```bash
npm run start POST products "Nombre del Producto" 1500.00 "electronics"
```

### 4. Eliminar un producto
Envía la baja de un producto por su ID:
```bash
npm run start DELETE products/3
```
