// Inicializar flujo de login con SweetAlert2 cuando el DOM está listo con manejo de errores
document.addEventListener('DOMContentLoaded', function () {
    try {
        console.log('Inicializando aplicación...');
        
        // Verificar si ya está logueado (usando sessionStorage para que expire al cerrar pestaña)
        if (estaLogueado()) {
            console.log('Usuario ya está logueado');
            // Si ya está logueado, inicializar directamente
            actualizarInterfazLogin();
            inicializarEventosCompra();
            return;
        }

        // Mostrar modal de login con SweetAlert2
        mostrarModalLogin();
        
    } catch (error) {
        console.error('Error crítico al inicializar la aplicación:', error);
        Swal.fire({
            title: 'Error de Inicialización',
            text: 'Hubo un problema al cargar la aplicación. Por favor, recarga la página.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        }).then(() => {
            // Ofrecer recargar la página
            if (confirm('¿Deseas recargar la página?')) {
                window.location.reload();
            }
        });
    }
});

/**
 * Muestra el modal de login con SweetAlert2 con manejo de errores
 */
function mostrarModalLogin() {
    try {
        Swal.fire({
            title: 'Ingresar',
            html: `
                <div style="text-align: left;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Usuario</label>
                        <input type="text" id="swal-usuario" class="swal2-input" placeholder="······" style="width: 100%; margin: 0;" autocomplete="username">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Contraseña</label>
                        <input type="password" id="swal-password" class="swal2-input" placeholder="······" style="width: 100%; margin: 0;" autocomplete="current-password">
                    </div>
                </div>
            `,
            confirmButtonText: 'Entrar',
            confirmButtonColor: '#212529',
            allowOutsideClick: false,
            allowEscapeKey: false,
            customClass: {
                popup: 'rounded-3'
            },
            preConfirm: () => {
                try {
                    const usuarioInput = document.getElementById('swal-usuario');
                    const passInput = document.getElementById('swal-password');
                    
                    if (!usuarioInput || !passInput) {
                        throw new Error('Campos de formulario no encontrados');
                    }
                    
                    const usuario = usuarioInput.value.trim().toLowerCase();
                    const pass = passInput.value;
                    
                    const mensaje = validarDatos(usuario, pass);
                    
                    if (mensaje !== "") {
                        Swal.showValidationMessage(mensaje.replaceAll('\n', '<br>'));
                        return false;
                    }
                    
                    return { usuario, pass };
                    
                } catch (validationError) {
                    console.error('Error en validación de login:', validationError);
                    Swal.showValidationMessage('Error al validar los datos. Por favor, intenta nuevamente.');
                    return false;
                }
            }
        }).then((result) => {
            try {
                if (result.isConfirmed && result.value) {
                    console.log('Login confirmado para usuario:', result.value.usuario);
                    
                    // Guardar login en sessionStorage (expira al cerrar pestaña)
                    iniciarSesion(result.value.usuario);
                    actualizarInterfazLogin();
                    inicializarEventosCompra();
                    
                    // Mostrar mensaje de bienvenida
                    Swal.fire({
                        title: '¡Bienvenido!',
                        text: `Hola ${result.value.usuario}`,
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    }).catch((welcomeError) => {
                        console.error('Error al mostrar mensaje de bienvenida:', welcomeError);
                    });
                }
            } catch (loginError) {
                console.error('Error al procesar login:', loginError);
                Swal.fire({
                    title: 'Error',
                    text: 'No se pudo completar el login. Por favor, intenta nuevamente.',
                    icon: 'error',
                    confirmButtonColor: '#dc3545'
                }).then(() => {
                    // Volver a mostrar el formulario de login
                    mostrarModalLogin();
                });
            }
        }).catch((modalError) => {
            console.error('Error en modal de login:', modalError);
        });
        
    } catch (error) {
        console.error('Error al mostrar modal de login:', error);
        // Fallback: usar alert nativo si SweetAlert falla
        alert('Error crítico al mostrar el formulario de login. Por favor, recarga la página.');
        window.location.reload();
    } finally {
        console.log('Modal de login procesado');
    }
}


function iniciarCarrito() {
}


function mostrarResumenCompra() {
   
    mostrarModalResumenCompra();
}
