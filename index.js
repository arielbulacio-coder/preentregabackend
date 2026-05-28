#!/usr/bin/env node

/**
 * TechLab - Proyecto Final Node.js
 * Pre-entrega: CLI de Gestión de Productos con FakeStore API
 * Autores: Ariel Bulacio & Antigravity (Google DeepMind)
 */

// No imports needed! Node 18+ has built-in global fetch, making this application zero-dependency.

// ANSI styling colors for premium terminal UI
const COLORS = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  underline: '\x1b[4m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m',
  bgCyan: '\x1b[46m',
  bgGreen: '\x1b[42m',
  bgRed: '\x1b[41m',
  blackText: '\x1b[30m'
};

const BASE_URL = 'https://fakestoreapi.com/products';

// Print a gorgeous TechLab header
function printHeader() {
  console.log(`\n${COLORS.cyan}${COLORS.bold}================================================================${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}  ████████╗███████╗ ██████╗██╗  ██╗██╗      █████╗ ██████╗   ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}  ╚══██╔══╝██╔════╝██╔════╝██║  ██║██║     ██╔══██╗██╔══██╗  ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}     ██║   █████╗  ██║     ███████║██║     ███████║██████╔╝  ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}     ██║   ██╔══╝  ██║     ██╔══██║██║     ██╔══██║██╔══██╗  ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}     ██║   ███████╗╚██████╗██║  ██║███████╗██║  ██║██████╔╝  ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}     ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝   ${COLORS.reset}`);
  console.log(`${COLORS.dim}            --- Node.js Product Management CLI Tool ---            ${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bold}================================================================${COLORS.reset}\n`);
}

// Print command line help / usage guide
function printHelp() {
  printHeader();
  console.log(`${COLORS.yellow}${COLORS.bold}Uso del programa:${COLORS.reset}`);
  console.log(`  npm run start <METODO> <RUTA/PARAMETROS>\n`);
  
  console.log(`${COLORS.cyan}${COLORS.bold}Comandos Disponibles:${COLORS.reset}`);
  
  console.log(`  ${COLORS.green}1. Consultar todos los productos:${COLORS.reset}`);
  console.log(`     ${COLORS.bold}npm run start GET products${COLORS.reset}`);
  console.log(`     ${COLORS.dim}Obtiene el catálogo completo de la tienda.${COLORS.reset}\n`);
  
  console.log(`  ${COLORS.green}2. Consultar un producto específico:${COLORS.reset}`);
  console.log(`     ${COLORS.bold}npm run start GET products/<productId>${COLORS.reset}`);
  console.log(`     ${COLORS.dim}Ejemplo: npm run start GET products/5${COLORS.reset}\n`);
  
  console.log(`  ${COLORS.green}3. Crear un producto nuevo:${COLORS.reset}`);
  console.log(`     ${COLORS.bold}npm run start POST products "<title>" <price> "<category>"${COLORS.reset}`);
  console.log(`     ${COLORS.dim}Ejemplo: npm run start POST products "Smart TV 55" 499.99 "electronics"${COLORS.reset}\n`);
  
  console.log(`  ${COLORS.green}4. Eliminar un producto:${COLORS.reset}`);
  console.log(`     ${COLORS.bold}npm run start DELETE products/<productId>${COLORS.reset}`);
  console.log(`     ${COLORS.dim}Ejemplo: npm run start DELETE products/3${COLORS.reset}\n`);
}

// Beautifully format a single product as a card
function formatProductCard(product) {
  const stars = '★'.repeat(Math.round(product.rating?.rate || 0)) + '☆'.repeat(5 - Math.round(product.rating?.rate || 0));
  const rateText = `${stars} (${product.rating?.count || 0} opiniones)`;
  const ratePadding = ''.padEnd(46 - rateText.length);
  const priceVal = product.price.toFixed(2);
  const pricePadding = ''.padEnd(49 - priceVal.length);

  return `
${COLORS.cyan}┌──────────────────────────────────────────────────────────────┐${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.bold}${product.title.substring(0, 58).padEnd(58)}${COLORS.reset}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}├──────────────────────────────────────────────────────────────┤${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.bold}ID:${COLORS.reset} ${String(product.id).padEnd(54)}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.bold}Categoría:${COLORS.reset} ${(product.category || 'N/A').padEnd(47)}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.bold}Precio:${COLORS.reset} ${COLORS.green}${COLORS.bold}$${priceVal}${COLORS.reset}${pricePadding}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.bold}Valoración:${COLORS.reset} ${COLORS.yellow}${stars}${COLORS.reset} (${product.rating?.count || 0} opiniones)${ratePadding}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}├──────────────────────────────────────────────────────────────┤${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.dim}${COLORS.italic}Descripción:${COLORS.reset}                                                 ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.dim}${(product.description ? product.description.substring(0, 58) : '').padEnd(58)}${COLORS.reset}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}│${COLORS.reset}  ${COLORS.dim}${(product.description && product.description.length > 58 ? product.description.substring(58, 116) : '').padEnd(58)}${COLORS.reset}  ${COLORS.cyan}│${COLORS.reset}
${COLORS.cyan}└──────────────────────────────────────────────────────────────┘${COLORS.reset}`;
}

// Parse arguments from process.argv
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0]?.toLowerCase() === '--help' || args[0]?.toLowerCase() === '-h') {
    printHelp();
    return;
  }

  const metodo = args[0].toUpperCase();
  const ruta = args[1] || '';

  // Standard fetch function (using global fetch since Node 18+, falling back gracefully if needed)
  const myFetch = typeof fetch !== 'undefined' ? fetch : globalThis.fetch;

  if (!myFetch) {
    console.error(`\n${COLORS.red}${COLORS.bold}Error:${COLORS.reset} Tu entorno Node.js no soporta 'fetch'. Por favor, actualiza a Node.js v18+ o superior.`);
    return;
  }

  printHeader();
  console.log(`${COLORS.bold}Iniciando petición ${COLORS.magenta}${metodo}${COLORS.reset} para ${COLORS.cyan}${ruta}${COLORS.reset}...\n`);

  try {
    // -------------------------------------------------------------
    // GET MAPPING
    // -------------------------------------------------------------
    if (metodo === 'GET') {
      if (ruta === 'products' || ruta === 'products/') {
        // GET ALL PRODUCTS
        console.log(`${COLORS.dim}Consultando todos los productos...${COLORS.reset}\n`);
        const response = await myFetch(BASE_URL);
        
        if (!response.ok) {
          throw new Error(`Error en servidor FakeStore: ${response.status} ${response.statusText}`);
        }
        
        const products = await response.json();
        
        // Render beautiful list and brief table
        console.log(`${COLORS.green}${COLORS.bold}✓ Se obtuvieron ${products.length} productos con éxito:${COLORS.reset}\n`);
        
        // Print beautiful console table format
        console.log(`${COLORS.bold}ID   | ${'Título'.padEnd(35)} | ${'Categoría'.padEnd(16)} | ${'Precio'}${COLORS.reset}`);
        console.log(`-`.repeat(75));
        products.forEach(p => {
          const title = p.title.length > 33 ? p.title.substring(0, 30) + '...' : p.title.padEnd(33);
          const category = p.category.length > 14 ? p.category.substring(0, 12) + '..' : p.category.padEnd(14);
          const price = `$${p.price.toFixed(2)}`.padStart(8);
          console.log(`${String(p.id).padEnd(4)} | ${title} | ${category} | ${COLORS.green}${price}${COLORS.reset}`);
        });
        
        console.log(`\n${COLORS.dim}Para ver detalles completos, ejecuta:${COLORS.reset} npm run start GET products/<id>\n`);
        
      } else if (ruta.startsWith('products/')) {
        // GET SPECIFIC PRODUCT
        const partes = ruta.split('/');
        const id = partes[1];
        
        if (!id || isNaN(Number(id))) {
          console.log(`${COLORS.red}${COLORS.bold}Error:${COLORS.reset} Debes proveer un ID de producto válido numérico en la ruta.`);
          console.log(`Ejemplo: GET products/5`);
          return;
        }
        
        console.log(`${COLORS.dim}Consultando producto con ID: ${id}...${COLORS.reset}\n`);
        const response = await myFetch(`${BASE_URL}/${id}`);
        
        if (!response.ok) {
          throw new Error(`Error en servidor FakeStore: ${response.status} ${response.statusText}`);
        }
        
        const product = await response.json();
        
        if (!product) {
          console.log(`${COLORS.yellow}${COLORS.bold}Advertencia:${COLORS.reset} El producto con ID ${id} no existe en la base de datos.`);
          return;
        }
        
        console.log(`${COLORS.green}${COLORS.bold}✓ Producto obtenido con éxito:${COLORS.reset}`);
        console.log(formatProductCard(product));
        
        // Also log raw product details (Destructuring & Spread demonstration)
        const { title, price, ...otros } = product;
        console.log(`\n${COLORS.cyan}${COLORS.bold}Demostración Destructuring & Spread:${COLORS.reset}`);
        console.log(`${COLORS.bold}Title:${COLORS.reset} ${title}`);
        console.log(`${COLORS.bold}Price:${COLORS.reset} $${price}`);
        console.log(`${COLORS.bold}Otros campos agrupados con rest operator (...otros):${COLORS.reset}`);
        console.log(JSON.stringify(otros, null, 2));
        
      } else {
        console.log(`${COLORS.red}${COLORS.bold}Error: Ruta no soportada para GET.${COLORS.reset}`);
        console.log(`Rutas soportadas: "products" o "products/<id>"`);
      }
    }
    // -------------------------------------------------------------
    // POST MAPPING
    // -------------------------------------------------------------
    else if (metodo === 'POST') {
      if (ruta !== 'products') {
        console.log(`${COLORS.red}${COLORS.bold}Error: Ruta no soportada para POST.${COLORS.reset}`);
        console.log(`Rutas soportadas: "products"`);
        console.log(`Uso: npm run start POST products <title> <price> <category>`);
        return;
      }
      
      const title = args[2];
      const priceVal = args[3];
      const category = args[4];
      
      if (!title || !priceVal || !category) {
        console.log(`${COLORS.red}${COLORS.bold}Error: Parámetros incompletos para crear un producto.${COLORS.reset}`);
        console.log(`Uso correcto: ${COLORS.bold}npm run start POST products "<title>" <price> "<category>"${COLORS.reset}`);
        console.log(`Ejemplo: npm run start POST products "Zapatillas Tech" 120.50 "calzado"`);
        return;
      }
      
      const price = parseFloat(priceVal);
      if (isNaN(price)) {
        console.log(`${COLORS.red}${COLORS.bold}Error: El precio debe ser un número válido.${COLORS.reset}`);
        return;
      }
      
      console.log(`${COLORS.dim}Enviando producto nuevo al servidor de FakeStore...${COLORS.reset}\n`);
      
      const payload = {
        title,
        price,
        description: 'Creado dinámicamente con el CLI de TechLab.',
        image: 'https://i.pravatar.cc/300',
        category
      };
      
      const response = await myFetch(BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`Error en servidor FakeStore: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      console.log(`${COLORS.green}${COLORS.bold}✓ Producto creado exitosamente!${COLORS.reset}`);
      console.log(`ID del nuevo producto: ${COLORS.cyan}${COLORS.bold}${data.id}${COLORS.reset}`);
      console.log(`${COLORS.bold}Detalles del producto enviado:${COLORS.reset}`);
      console.log(JSON.stringify({ id: data.id, ...payload }, null, 2));
    }
    // -------------------------------------------------------------
    // DELETE MAPPING
    // -------------------------------------------------------------
    else if (metodo === 'DELETE') {
      if (!ruta.startsWith('products/')) {
        console.log(`${COLORS.red}${COLORS.bold}Error: Ruta no soportada para DELETE.${COLORS.reset}`);
        console.log(`Rutas soportadas: "products/<id>"`);
        console.log(`Uso: npm run start DELETE products/<productId>`);
        return;
      }
      
      const partes = ruta.split('/');
      const id = partes[1];
      
      if (!id || isNaN(Number(id))) {
        console.log(`${COLORS.red}${COLORS.bold}Error:${COLORS.reset} Debes proveer un ID de producto válido numérico en la ruta.`);
        console.log(`Ejemplo: DELETE products/3`);
        return;
      }
      
      console.log(`${COLORS.dim}Enviando petición de eliminación para el producto ID: ${id}...${COLORS.reset}\n`);
      
      const response = await myFetch(`${BASE_URL}/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error(`Error en servidor FakeStore: ${response.status} ${response.statusText}`);
      }
      
      const product = await response.json();
      
      console.log(`${COLORS.green}${COLORS.bold}✓ Petición DELETE procesada correctamente por el servidor.${COLORS.reset}`);
      console.log(`${COLORS.bold}Producto eliminado (respuesta del servidor):${COLORS.reset}`);
      console.log(JSON.stringify(product, null, 2));
    } else {
      console.log(`${COLORS.red}${COLORS.bold}Error: Método HTTP "${metodo}" no soportado.${COLORS.reset}`);
      console.log(`Métodos válidos: GET, POST, DELETE`);
      printHelp();
    }
  } catch (error) {
    console.error(`\n${COLORS.red}${COLORS.bold}Hubo un error inesperado al procesar la solicitud:${COLORS.reset}`);
    console.error(`${COLORS.red}${error.message}${COLORS.reset}\n`);
  }
}

main();
