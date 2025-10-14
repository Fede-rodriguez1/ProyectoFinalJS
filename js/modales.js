
/**
 * Obtiene la ruta correcta para las imágenes según la página actual con manejo de errores
 * @returns {string} 
 */
function obtenerRutaImagenes() {
    try {
        if (window && window.location && window.location.pathname) {
            if (window.location.pathname.includes('Pages/')) {
                return '../images/';
            }
        }
        return 'images/';
    } catch (error) {
        console.error('Error al obtener ruta de imágenes:', error);
        return 'images/'; // Ruta por defecto
    }
}

/**
 * Muestra alerta con SweetAlert2 cuando se agrega un producto al carrito con manejo de errores
 * @param {Object} producto 
 */
function mostrarModalProductoAgregado(producto) {
    try {
        // Validar producto
        if (!producto || !producto.id || !producto.nombre) {
            throw new Error('Datos de producto inválidos');
        }

        const rutaImagen = `${obtenerRutaImagenes()}artistas${producto.id}.jpg`;
        
        Swal.fire({
            title: '¡Producto Agregado!',
            html: `
                <div class="text-center">
                    <img src="${rutaImagen}" alt="${producto.nombre}" 
                         style="max-width: 200px; max-height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 15px;"
                         onerror="this.style.display='none'">
                    <p class="mb-0">Se agregó <strong>"${producto.nombre}"</strong> a tu carrito.</p>
                </div>
            `,
            icon: 'success',
            showCancelButton: true,
            confirmButtonText: 'Ver Carrito',
            cancelButtonText: 'Continuar Comprando',
            confirmButtonColor: '#198754',
            cancelButtonColor: '#6c757d',
            customClass: {
                popup: 'rounded-3'
            }
        }).then((result) => {
            try {
                if (result.isConfirmed) {
                    // Redirigir al carrito
                    const esEnPages = window.location.pathname.includes('Pages/');
                    window.location.href = esEnPages ? 'carritodecompras.html' : 'Pages/carritodecompras.html';
                }
            } catch (redirectError) {
                console.error('Error al redirigir:', redirectError);
            }
        }).catch((error) => {
            console.error('Error en modal de producto agregado:', error);
        });
        
    } catch (error) {
        console.error('Error al mostrar modal de producto agregado:', error);
        // Mostrar un modal simple de fallback
        Swal.fire({
            title: 'Producto agregado',
            text: 'El producto se agregó al carrito correctamente.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
        });
    }
}

/**
 * Muestra alerta de carrito vacío con SweetAlert2 con manejo de errores
 */
function mostrarModalCarritoVacio() {
    try {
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
            try {
                if (result.isConfirmed) {
                    const esEnPages = window.location.pathname.includes('Pages/');
                    window.location.href = esEnPages ? '../index.html' : 'index.html';
                }
            } catch (redirectError) {
                console.error('Error al redirigir:', redirectError);
            }
        }).catch((error) => {
            console.error('Error en modal de carrito vacío:', error);
        });
    } catch (error) {
        console.error('Error al mostrar modal de carrito vacío:', error);
    }
}

/**
 * Muestra el resumen de compra con SweetAlert2 con manejo de errores
 */
function mostrarModalResumenCompra() {
    try {
        // Validar que el carrito tenga productos
        if (!carrito || carrito.length === 0) {
            mostrarModalCarritoVacio();
            return;
        }

        let html = '<div style="max-height: 400px; overflow-y: auto;">';
        let totalCompra = 0;
        
        carrito.forEach((item, index) => {
            try {
                if (!item || !item.id || !item.nombre) {
                    console.warn('Producto inválido en el carrito, índice:', index);
                    return;
                }

                const precio = Number(item.precio) || 0;
                const cantidad = Number(item.cantidad) || 0;
                const subtotal = precio * cantidad;
                totalCompra += subtotal;
                
                html += `
                    <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #dee2e6; border-radius: 8px; margin-bottom: 10px; background: #f8f9fa;">
                        <img src="${obtenerRutaImagenes()}artistas${item.id}.jpg" 
                             alt="${item.nombre}" 
                             style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; margin-right: 15px;"
                             onerror="this.style.display='none'">
                        <div style="flex: 1; text-align: left;">
                            <h6 style="margin: 0; font-size: 14px;"><strong>${item.nombre}</strong></h6>
                            <small style="color: #6c757d;">Precio: $${precio} x ${cantidad}</small>
                        </div>
                        <div style="text-align: right;">
                            <strong style="font-size: 16px;">$${subtotal}</strong>
                        </div>
                    </div>
                `;
            } catch (itemError) {
                console.error('Error al procesar producto del carrito:', itemError);
            }
        });
        
        html += '</div>';
        html += `
            <div style="background: #d1ecf1; border: 1px solid #bee5eb; border-radius: 8px; padding: 15px; margin-top: 20px; text-align: center;">
                <h4 style="margin: 0; color: #0c5460;"><strong>Total: $${totalCompra.toFixed(0)}</strong></h4>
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
            cancelButtonColor: '#6c757d',
            customClass: {
                popup: 'rounded-3'
            }
        }).then((result) => {
            try {
                if (result.isConfirmed) {
                    mostrarModalAgradecimiento();
                }
            } catch (confirmError) {
                console.error('Error al confirmar compra:', confirmError);
            }
        }).catch((error) => {
            console.error('Error en modal de resumen:', error);
        });
        
    } catch (error) {
        console.error('Error al mostrar resumen de compra:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo mostrar el resumen de compra. Por favor, intenta nuevamente.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Muestra alerta de agradecimiento después de la compra con SweetAlert2 con manejo de errores
 */
function mostrarModalAgradecimiento() {
    try {
        // Procesar compra primero
        procesarCompra();
        
        Swal.fire({
            title: '¡Gracias por tu Compra!',
            html: '<i class="fas fa-gift text-success" style="font-size: 3rem;"></i><p class="mt-3">Tu compra se ha procesado exitosamente. ¡Esperamos verte pronto!</p>',
            icon: 'success',
            confirmButtonText: 'Volver al Inicio',
            confirmButtonColor: '#198754',
            allowOutsideClick: false
        }).then((result) => {
            try {
                if (result.isConfirmed) {
                    const esEnPages = window.location.pathname.includes('Pages/');
                    window.location.href = esEnPages ? '../index.html' : 'index.html';
                }
            } catch (redirectError) {
                console.error('Error al redirigir al inicio:', redirectError);
                // Intentar recargar la página como fallback
                window.location.reload();
            }
        }).catch((error) => {
            console.error('Error en modal de agradecimiento:', error);
        });
        
    } catch (error) {
        console.error('Error al mostrar modal de agradecimiento:', error);
        // Intentar redirigir de todas formas
        try {
            window.location.href = 'index.html';
        } catch (fallbackError) {
            console.error('Error en redirección de fallback:', fallbackError);
        }
    } finally {
        console.log('Proceso de compra completado');
    }
}

/**
 * Muestra alerta de sesión cerrada con SweetAlert2 con manejo de errores
 */
function mostrarModalSesionCerrada() {
    try {
        Swal.fire({
            title: 'Sesión Cerrada',
            html: '<i class="fas fa-sign-out-alt text-info" style="font-size: 3rem;"></i><p class="mt-3">Tu sesión se ha cerrado correctamente.</p>',
            icon: 'info',
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                popup: 'rounded-3'
            }
        }).catch((error) => {
            console.error('Error en modal de sesión cerrada:', error);
        });
    } catch (error) {
        console.error('Error al mostrar modal de sesión cerrada:', error);
    }
}
