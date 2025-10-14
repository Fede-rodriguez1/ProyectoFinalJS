// El carrito de compras se inicializa desde localStorage o como array vacío
let carrito = [];

/**
 * Inicializa el carrito desde localStorage con manejo de errores
 */
(function inicializarCarrito() {
    try {
        const carritoGuardado = localStorage.getItem('carrito');
        if (carritoGuardado) {
            carrito = JSON.parse(carritoGuardado);
        }
    } catch (error) {
        console.error('Error al cargar el carrito desde localStorage:', error);
        carrito = [];
        // Limpiar localStorage corrupto
        try {
            localStorage.removeItem('carrito');
        } catch (e) {
            console.error('Error al limpiar localStorage:', e);
        }
    }
})();

/**
 * Agrega un producto al carrito con manejo de errores
 * @param {Object} producto - Producto a agregar
 */
function agregarAlCarrito(producto) {
    try {
        // Validar que el producto tenga los datos necesarios
        if (!producto || !producto.id || !producto.nombre || !producto.precio) {
            throw new Error('Producto inválido: faltan datos requeridos');
        }

        // Buscar si el producto ya existe en el carrito
        const productoExistente = carrito.find(item => item.id === producto.id);
        
        if (productoExistente) {
            productoExistente.cantidad += 1;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        // Guardar en localStorage
        try {
            localStorage.setItem('carrito', JSON.stringify(carrito));
        } catch (storageError) {
            console.error('Error al guardar en localStorage:', storageError);
            Swal.fire({
                title: 'Advertencia',
                text: 'El producto se agregó pero no se pudo guardar. Puede perderse al cerrar la página.',
                icon: 'warning',
                confirmButtonColor: '#f39c12'
            });
        }
        
        // Mostrar modal de confirmación
        mostrarModalProductoAgregado(producto);
        
        // Actualizar contador
        actualizarContadorCarrito();
        
    } catch (error) {
        console.error('Error al agregar producto al carrito:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo agregar el producto al carrito. Por favor, intenta nuevamente.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Cambia la cantidad de un producto en el carrito con manejo de errores
 * @param {string} productoId 
 * @param {number} cambio 
 */
function cambiarCantidad(productoId, cambio) {
    try {
        if (!productoId) {
            throw new Error('ID de producto no válido');
        }

        const producto = carrito.find(item => item.id === productoId);
        
        if (!producto) {
            throw new Error('Producto no encontrado en el carrito');
        }

        producto.cantidad += cambio;
        
        // Si la cantidad llega a 0, eliminar el producto
        if (producto.cantidad <= 0) {
            eliminarProducto(productoId);
            return;
        }
        
        // Guardar en localStorage
        try {
            localStorage.setItem('carrito', JSON.stringify(carrito));
        } catch (storageError) {
            console.error('Error al guardar en localStorage:', storageError);
        }
        
        // Actualizar interfaz
        mostrarProductosCarrito();
        actualizarContadorCarrito();
        
    } catch (error) {
        console.error('Error al cambiar cantidad:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo actualizar la cantidad del producto.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Elimina un producto del carrito con manejo de errores
 * @param {string} productoId 
 */
function eliminarProducto(productoId) {
    try {
        if (!productoId) {
            throw new Error('ID de producto no válido');
        }

        const longitudAnterior = carrito.length;
        carrito = carrito.filter(item => item.id !== productoId);
        
        if (carrito.length === longitudAnterior) {
            console.warn('No se encontró el producto a eliminar');
        }
        
        // Guardar en localStorage
        try {
            localStorage.setItem('carrito', JSON.stringify(carrito));
        } catch (storageError) {
            console.error('Error al guardar en localStorage:', storageError);
        }
        
        // Actualizar interfaz
        if (carrito.length > 0) {
            mostrarProductosCarrito();
        } else {
            mostrarCarritoVacio();
        }
        actualizarContadorCarrito();
        
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo eliminar el producto del carrito.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Actualiza el contador del carrito en el header con manejo de errores
 */
function actualizarContadorCarrito() {
    try {
        const totalItems = carrito.reduce((total, producto) => {
            return total + (producto.cantidad || 0);
        }, 0);
        
        const carritoLink = document.querySelector('a[href*="carritodecompras.html"], a[href*="carrito"]');
        
        if (!carritoLink) {
            console.warn('No se encontró el enlace del carrito en el DOM');
            return;
        }

        const icono = carritoLink.querySelector('i');
        let badge = carritoLink.querySelector('.badge');
        
        if (totalItems > 0) {
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'badge bg-danger position-absolute top-0 start-100 translate-middle';
                carritoLink.style.position = 'relative';
                carritoLink.appendChild(badge);
            }
            badge.textContent = totalItems;
        } else if (badge) {
            badge.remove();
        }
        
    } catch (error) {
        console.error('Error al actualizar contador del carrito:', error);
        // No mostrar alerta al usuario para no interrumpir la experiencia
    }
}

/**
 * Finaliza la compra con manejo de errores
 */
function finalizarCompra() {
    try {
        if (!carrito || carrito.length === 0) {
            mostrarModalCarritoVacio();
            return;
        }
        
        mostrarModalResumenCompra();
        
    } catch (error) {
        console.error('Error al finalizar compra:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo procesar tu solicitud. Por favor, intenta nuevamente.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Procesa la compra después de confirmar con manejo de errores
 */
function procesarCompra() {
    try {
        // Limpiar carrito
        carrito = [];
        
        // Guardar en localStorage
        try {
            localStorage.setItem('carrito', JSON.stringify(carrito));
        } catch (storageError) {
            console.error('Error al limpiar localStorage:', storageError);
        }
        
        // Actualizar interfaz
        const listaProductos = document.getElementById('listaProductos');
        if (listaProductos) {
            mostrarCarritoVacio();
        }
        actualizarContadorCarrito();
        
    } catch (error) {
        console.error('Error al procesar compra:', error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema al procesar tu compra. Por favor, contacta con soporte.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    } finally {
        console.log('Proceso de compra finalizado');
    }
}

/**
 * Actualiza los totales del carrito con manejo de errores
 */
function actualizarTotales() {
    try {
        const subtotal = carrito.reduce((total, producto) => {
            const precio = Number(producto.precio) || 0;
            const cantidad = Number(producto.cantidad) || 0;
            return total + (precio * cantidad);
        }, 0);
        
        const total = subtotal;
        
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total');
        
        if (subtotalElement) {
            subtotalElement.textContent = `$${subtotal.toFixed(0)}`;
        }
        if (totalElement) {
            totalElement.textContent = `$${total.toFixed(0)}`;
        }
        
    } catch (error) {
        console.error('Error al actualizar totales:', error);
        // Establecer valores por defecto
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total');
        if (subtotalElement) subtotalElement.textContent = '$0';
        if (totalElement) totalElement.textContent = '$0';
    }
}
