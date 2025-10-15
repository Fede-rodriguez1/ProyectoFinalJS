// Inicializar la aplicación
async function inicializarApp() {
    await cargarProductos();
    
    if (document.getElementById('mainCardsColecciones')) {
        renderizarCatalogo();
    }
    
    if (estaLogueado()) {
        actualizarInterfazLogin();
        inicializarEventosCompra();
        return;
    }

    mostrarModalLogin();
}

// Ejecutar inicialización
inicializarApp();

/**
 * Muestra el modal de login con SweetAlert2
 */
function mostrarModalLogin() {
    Swal.fire({
        title: 'Ingresar',
        html: `
            <div style="text-align: left;">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px; font-weight: 500;">Usuario</label>
                    <input type="text" id="swal-usuario" class="swal2-input" placeholder="······" style="width: 100%; margin: 0;">
                </div>
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px; font-weight: 500;">Contraseña</label>
                    <input type="password" id="swal-password" class="swal2-input" placeholder="······" style="width: 100%; margin: 0;">
                </div>
            </div>
        `,
        confirmButtonText: 'Entrar',
        confirmButtonColor: '#212529',
        allowOutsideClick: false,
        allowEscapeKey: false,
        preConfirm: () => {
            const usuario = document.getElementById('swal-usuario').value.trim().toLowerCase();
            const pass = document.getElementById('swal-password').value;
            
            const mensaje = validarDatos(usuario, pass);
            
            if (mensaje !== "") {
                Swal.showValidationMessage(mensaje.replaceAll('\n', '<br>'));
                return false;
            }
            
            return { usuario, pass };
        }
    }).then(async (result) => {
        if (result.isConfirmed) {
            iniciarSesion(result.value.usuario);
            actualizarInterfazLogin();
            
            // Asegurar que los productos estén cargados antes de inicializar eventos
            await cargarProductos();
            
            // Renderizar catálogo si estamos en la página principal
            if (document.getElementById('mainCardsColecciones')) {
                renderizarCatalogo();
            }
            
            inicializarEventosCompra();
            
            Swal.fire({
                title: '¡Bienvenido!',
                text: `Hola ${result.value.usuario}`,
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

function iniciarCarrito() {
}

function mostrarResumenCompra() {
    mostrarModalResumenCompra();
}
