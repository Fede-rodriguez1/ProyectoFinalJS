
/**
 * Obtiene la ruta correcta para las imágenes según la página actual
 * @returns {string} 
 */
function obtenerRutaImagenes() {
    if (window.location.pathname.includes('Pages/')) {
        return '../images/';
    }
    return 'images/';
}

/**
 * Muestra alerta con SweetAlert2 cuando se agrega un producto al carrito
 * @param {Object} producto 
 */

function mostrarModalProductoAgregado(producto) {
    // Ajustar ruta de imagen según ubicación actual
    let rutaImagen;
    if (producto.imagen) {
        const esEnPages = window.location.pathname.includes('Pages/');
        rutaImagen = esEnPages && !producto.imagen.startsWith('../') 
            ? `../${producto.imagen}` 
            : producto.imagen;
    } else {
        rutaImagen = `${obtenerRutaImagenes()}artistas${producto.id}.jpg`;
    }
    
    Swal.fire({
        title: '¡Producto Agregado!',
        html: `
            <div class="text-center">
                <img src="${rutaImagen}" alt="${producto.nombre}" 
                     style="max-width: 200px; max-height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 15px;">
                <p class="mb-0">Se agregó <strong>"${producto.nombre}"</strong> a tu carrito.</p>
            </div>
        `,
        icon: 'success',
        showCancelButton: true,
        confirmButtonText: 'Ver Carrito',
        cancelButtonText: 'Continuar Comprando',
        confirmButtonColor: '#198754',
        cancelButtonColor: '#6c757d'
    }).then((result) => {
        if (result.isConfirmed) {
            const esEnPages = window.location.pathname.includes('Pages/');
            window.location.href = esEnPages ? 'carritodecompras.html' : 'Pages/carritodecompras.html';
        }
    });
}

/**
 * Muestra alerta de carrito vacío con SweetAlert2
 */
function mostrarModalCarritoVacio() {
    Swal.fire({
        title: 'Carrito Vacío',
        html: '<i class="fas fa-shopping-cart text-muted" style="font-size: 3rem;"></i><p class="mt-3">Tu carrito está vacío. Agrega algunos productos para continuar.</p>',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ir a Comprar',
        cancelButtonText: 'Cerrar',
        confirmButtonColor: '#0d6efd',
        cancelButtonColor: '#6c757d'
    }).then((result) => {
        if (result.isConfirmed) {
            const esEnPages = window.location.pathname.includes('Pages/');
            window.location.href = esEnPages ? '../index.html' : 'index.html';
        }
    });
}

/**
 * Muestra el resumen de compra con SweetAlert2
 */
function mostrarModalResumenCompra() {
    let html = '<div style="max-height: 400px; overflow-y: auto;">';
    
    let totalCompra = 0;
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalCompra += subtotal;
        
        // Ajustar ruta de imagen según ubicación actual
        let rutaImagen;
        if (item.imagen) {
            // Si estamos en Pages/, agregar ../ al inicio
            const esEnPages = window.location.pathname.includes('Pages/');
            rutaImagen = esEnPages && !item.imagen.startsWith('../') 
                ? `../${item.imagen}` 
                : item.imagen;
        } else {
            // Fallback para productos sin imagen en JSON
            rutaImagen = `${obtenerRutaImagenes()}artistas${item.id}.jpg`;
        }
        
        html += `
            <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #dee2e6; border-radius: 8px; margin-bottom: 10px; background: #f8f9fa;">
                <img src="${rutaImagen}" 
                     alt="${item.nombre}" 
                     style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; margin-right: 15px;">
                <div style="flex: 1; text-align: left;">
                    <h6 style="margin: 0; font-size: 14px;"><strong>${item.nombre}</strong></h6>
                    <small style="color: #6c757d;">Precio: $${item.precio} x ${item.cantidad}</small>
                </div>
                <div style="text-align: right;">
                    <strong style="font-size: 16px;">$${subtotal}</strong>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    html += `
        <div style="background: #d1ecf1; border: 1px solid #bee5eb; border-radius: 8px; padding: 15px; margin-top: 20px; text-align: center;">
            <h4 style="margin: 0; color: #0c5460;"><strong>Total: $${totalCompra}</strong></h4>
        </div>
    `;
    
    Swal.fire({
        title: '<i class="fas fa-receipt"></i> Resumen de Compra',
        html: html,
        width: 700,
        showCancelButton: true,
        confirmButtonText: 'Confirmar Compra',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#198754',
        cancelButtonColor: '#6c757d'
    }).then((result) => {
        if (result.isConfirmed) {
            mostrarModalAgradecimiento();
        }
    });
}

/**
 * Muestra alerta de agradecimiento después de la compra con SweetAlert2
 */
function mostrarModalAgradecimiento() {
    procesarCompra();
    
    Swal.fire({
        title: '¡Gracias por tu Compra!',
        html: '<i class="fas fa-gift text-success" style="font-size: 3rem;"></i><p class="mt-3">Tu compra se ha procesado exitosamente. ¡Esperamos verte pronto!</p>',
        icon: 'success',
        confirmButtonText: 'Volver al Inicio',
        confirmButtonColor: '#198754',
        allowOutsideClick: false
    }).then((result) => {
        if (result.isConfirmed) {
            const esEnPages = window.location.pathname.includes('Pages/');
            window.location.href = esEnPages ? '../index.html' : 'index.html';
        }
    });
}
