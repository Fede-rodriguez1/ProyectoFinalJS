// Array de productos que se cargará desde JSON
let productos = [];
let productosDB = null;

/**
 * Carga los productos desde el archivo JSON
 * @returns {Promise}
 */
async function cargarProductos() {
    try {
        // Determinar la ruta correcta según la ubicación de la página
        const rutaBase = window.location.pathname.includes('Pages/') ? '../' : '';
        const response = await fetch(`${rutaBase}data/productos.json`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        productosDB = await response.json();
        productos = productosDB.productos;
        
        return productos;
        
    } catch (error) {
        // Fallback: productos básicos si falla la carga
        productos = [
            { id: "1", nombre: "Koson N°1", precio: 1590, imagen: "images/artistas1.jpg", disponible: true },
            { id: "2", nombre: "Set x2 Van Gogh", precio: 2650, imagen: "images/artistas2.jpg", disponible: true },
            { id: "3", nombre: "Set x2 Mark Rothko", precio: 2650, imagen: "images/artistas3.jpg", disponible: true },
            { id: "4", nombre: "Picasso N°1", precio: 1590, imagen: "images/artistas4.jpg", disponible: true },
            { id: "5", nombre: "Sekka N°1", precio: 1590, imagen: "images/artistas5.jpg", disponible: true },
            { id: "6", nombre: "Matisse N°1", precio: 1590, imagen: "images/artistas6.jpg", disponible: true },
            { id: "7", nombre: "Hokusai N°1", precio: 1590, imagen: "images/artistas7.jpg", disponible: true },
            { id: "8", nombre: "Set x2 Banksy", precio: 2650, imagen: "images/artistas8.jpg", disponible: true },
            { id: "9", nombre: "Kandinsky N°1", precio: 1590, imagen: "images/artistas9.jpg", disponible: true },
            { id: "10", nombre: "Frida Kahlo N°1", precio: 1590, imagen: "images/artistas10.jpg", disponible: true },
            { id: "11", nombre: "Basquiat N°1", precio: 1590, imagen: "images/artistas11.jpg", disponible: true },
            { id: "12", nombre: "Monet N°1", precio: 1590, imagen: "images/artistas12.jpg", disponible: true }
        ];
        
        return productos;
    }
}

/**
 * Busca un producto por su ID
 * @param {string} id 
 * @returns {Object|undefined} 
 */
function buscarProducto(id) {
    return productos.find(p => p.id === id);
}

/**
 * Obtiene todos los productos
 * @returns {Array} 
 */
function obtenerProductos() {
    return productos;
}

/**
 * Obtiene un producto por su nombre
 * @param {string} nombre 
 * @returns {Object|undefined} 
 */
function buscarProductoPorNombre(nombre) {
    return productos.find(p => p.nombre.toLowerCase().includes(nombre.toLowerCase()));
}

/**
 * Obtiene productos por rango de precio
 * @param {number} precioMin 
 * @param {number} precioMax 
 * @returns {Array} 
 */
function filtrarProductosPorPrecio(precioMin, precioMax) {
    return productos.filter(p => p.precio >= precioMin && p.precio <= precioMax);
}

/**
 * Obtiene productos disponibles
 * @returns {Array} 
 */
function obtenerProductosDisponibles() {
    return productos.filter(p => p.disponible);
}

/**
 * Obtiene información completa de la base de datos
 * @returns {Object} 
 */
function obtenerInformacionDB() {
    return productosDB;
}

// Cargar productos automáticamente cuando se carga el script
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarProductos);
} else {
    cargarProductos();
}
