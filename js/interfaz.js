/**
 * Actualiza la interfaz según el estado de login con manejo de errores
 */
function actualizarInterfazLogin() {
    try {
        const logoutSection = document.getElementById('logoutSection');
        
        if (!logoutSection) {
            console.warn('Elemento logoutSection no encontrado en el DOM');
            return;
        }
        
        const logueado = estaLogueado();
        logoutSection.style.display = logueado ? 'block' : 'none';
        
        console.log('Interfaz de login actualizada. Usuario logueado:', logueado);
        
    } catch (error) {
        console.error('Error al actualizar interfaz de login:', error);
    }
}

/**
 * Inicializa los eventos de compra con manejo de errores
 */
function inicializarEventosCompra() {
    try {
        const botonesCompra = document.querySelectorAll('.btn-comprar');
        
        if (botonesCompra.length === 0) {
            console.warn('No se encontraron botones de compra en la página');
        }
        
        botonesCompra.forEach(function (boton) {
            try {
                boton.addEventListener('click', function (e) {
                    try {
                        const id = e.currentTarget.getAttribute('data-product-id');
                        
                        if (!id) {
                            console.error('Botón sin ID de producto');
                            return;
                        }
                        
                        const productoEncontrado = buscarProducto(id);
                        
                        if (productoEncontrado) {
                            agregarAlCarrito(productoEncontrado);
                        } else {
                            console.error('Producto no encontrado con ID:', id);
                            Swal.fire({
                                title: 'Error',
                                text: 'Producto no disponible en este momento.',
                                icon: 'error',
                                confirmButtonColor: '#dc3545'
                            });
                        }
                    } catch (clickError) {
                        console.error('Error al procesar clic en botón de compra:', clickError);
                    }
                });
            } catch (eventError) {
                console.error('Error al agregar event listener:', eventError);
            }
        });
        
        // Inicializar página de carrito si existe
        const mainCarrito = document.getElementById('mainCarrito');
        if (mainCarrito) {
            inicializarPaginaCarrito();
        }
        
        console.log('Eventos de compra inicializados correctamente');
        
    } catch (error) {
        console.error('Error al inicializar eventos de compra:', error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema al cargar la página. Por favor, recarga la página.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Inicializa la página de carrito con manejo de errores
 */
function inicializarPaginaCarrito() {
    try {
        const mainCarrito = document.getElementById('mainCarrito');
        
        if (!mainCarrito) {
            console.warn('Elemento mainCarrito no encontrado');
            return;
        }
        
        const carritoVacio = document.querySelector('.mainCarritoVacio');
        if (carritoVacio) {
            carritoVacio.style.display = 'none';
        }
        
        crearSeccionProductosCarrito();
        
        if (carrito && carrito.length > 0) {
            mostrarProductosCarrito();
        } else {
            mostrarCarritoVacio();
        }
        
        console.log('Página de carrito inicializada correctamente');
        
    } catch (error) {
        console.error('Error al inicializar página de carrito:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo cargar el carrito. Por favor, recarga la página.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Crea la estructura HTML de productos del carrito con manejo de errores
 */
function crearSeccionProductosCarrito() {
    try {
        const mainCarrito = document.getElementById('mainCarrito');
        
        if (!mainCarrito) {
            throw new Error('Elemento mainCarrito no encontrado');
        }
        
        // Verificar si ya existe la sección
        const seccionExistente = document.querySelector('.mainCarritoProductos');
        if (seccionExistente) {
            console.log('Sección de productos del carrito ya existe');
            return;
        }
        
        const carritoContainer = document.createElement('section');
        carritoContainer.className = 'mainCarritoProductos';
        carritoContainer.innerHTML = `
            <div class="container">
                <div class="row">
                    <div class="col-md-8">
                        <h2>Tu carrito</h2>
                        <div id="listaProductos" class="lista-productos">
                            <!-- Los productos se cargarán aquí -->
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="resumen-carrito">
                            <h3>Resumen de compra</h3>
                            <div class="resumen-detalle">
                                <div class="subtotal">
                                    <span>Subtotal:</span>
                                    <span id="subtotal">$0</span>
                                </div>
                                <div class="total">
                                    <span>Total:</span>
                                    <span id="total">$0</span>
                                </div>
                            </div>
                            <button id="btnFinalizarCompra" class="btn btn-primary btn-lg w-100 mt-3">
                                Finalizar Compra
                            </button>
                            <a href="../index.html" class="btn btn-outline-secondary w-100 mt-2">
                                Seguir Comprando
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        const recomendaciones = document.querySelector('.mainCarritoRecomendacion');
        if (recomendaciones) {
            mainCarrito.insertBefore(carritoContainer, recomendaciones);
        } else {
            mainCarrito.appendChild(carritoContainer);
        }
        
        const btnFinalizar = document.getElementById('btnFinalizarCompra');
        if (btnFinalizar) {
            btnFinalizar.addEventListener('click', finalizarCompra);
        } else {
            console.error('Botón finalizar compra no encontrado');
        }
        
        console.log('Sección de productos del carrito creada correctamente');
        
    } catch (error) {
        console.error('Error al crear sección de productos del carrito:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo cargar la estructura del carrito.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Muestra los productos en el carrito con manejo de errores
 */
function mostrarProductosCarrito() {
    try {
        const listaProductos = document.getElementById('listaProductos');
        const carritoVacio = document.querySelector('.mainCarritoVacio');
        const carritoProductos = document.querySelector('.mainCarritoProductos');
        
        if (!listaProductos) {
            console.warn('Elemento listaProductos no encontrado');
            return;
        }
        
        // Mostrar/ocultar secciones correspondientes
        if (carritoVacio) carritoVacio.style.display = 'none';
        if (carritoProductos) carritoProductos.style.display = 'block';
        
        // Limpiar lista
        listaProductos.innerHTML = '';
        
        // Validar que el carrito tenga productos
        if (!carrito || carrito.length === 0) {
            console.log('El carrito está vacío');
            mostrarCarritoVacio();
            return;
        }
        
        // Crear elementos para cada producto
        carrito.forEach((producto, index) => {
            try {
                if (!producto || !producto.id) {
                    console.error('Producto inválido en índice:', index);
                    return;
                }
                
                const productoElement = document.createElement('div');
                productoElement.className = 'producto-carrito';
                productoElement.innerHTML = `
                    <div class="row align-items-center mb-3 p-3 border rounded">
                        <div class="col-md-2">
                            <img src="../images/artistas${producto.id}.jpg" alt="${producto.nombre || 'Producto'}" class="img-fluid rounded" onerror="this.src='../images/placeholder.jpg'">
                        </div>
                        <div class="col-md-4">
                            <h5>${producto.nombre || 'Producto sin nombre'}</h5>
                            <p class="text-muted">Precio unitario: $${producto.precio || 0}</p>
                        </div>
                        <div class="col-md-3">
                            <div class="cantidad-controls">
                                <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad('${producto.id}', -1)">-</button>
                                <span class="mx-2">${producto.cantidad || 0}</span>
                                <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad('${producto.id}', 1)">+</button>
                            </div>
                        </div>
                        <div class="col-md-2">
                            <p class="fw-bold">$${(producto.precio || 0) * (producto.cantidad || 0)}</p>
                        </div>
                        <div class="col-md-1">
                            <button class="btn btn-sm btn-danger" onclick="eliminarProducto('${producto.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                listaProductos.appendChild(productoElement);
            } catch (productoError) {
                console.error('Error al renderizar producto:', productoError);
            }
        });
        
        actualizarTotales();
        console.log('Productos del carrito mostrados correctamente');
        
    } catch (error) {
        console.error('Error al mostrar productos del carrito:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudieron cargar los productos del carrito.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
    }
}

/**
 * Muestra carrito vacío con manejo de errores
 */
function mostrarCarritoVacio() {
    try {
        const carritoVacio = document.querySelector('.mainCarritoVacio');
        const carritoProductos = document.querySelector('.mainCarritoProductos');
        
        if (carritoVacio) {
            carritoVacio.style.display = 'block';
        } else {
            console.warn('Elemento mainCarritoVacio no encontrado');
        }
        
        if (carritoProductos) {
            carritoProductos.style.display = 'none';
        }
        
        console.log('Vista de carrito vacío mostrada');
        
    } catch (error) {
        console.error('Error al mostrar carrito vacío:', error);
    }
}
