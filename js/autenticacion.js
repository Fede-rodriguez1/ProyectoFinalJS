
// Datos del usuario registrado
const userRegistrado = "santiago";
const passwordRegistrada = "pass12345";

/**
 * Verifica si el usuario está logueado con manejo de errores
 * @returns {boolean} 
 */
function estaLogueado() {
    try {
        const isLoggedIn = sessionStorage.getItem('userLoggedIn');
        return isLoggedIn === 'true';
    } catch (error) {
        console.error('Error al verificar estado de login:', error);
        return false;
    }
}

/**
 * Obtiene el nombre del usuario logueado con manejo de errores
 * @returns {string|null} - Nombre del usuario o null si no está logueado
 */
function obtenerUsuarioLogueado() {
    try {
        return sessionStorage.getItem('userName');
    } catch (error) {
        console.error('Error al obtener usuario logueado:', error);
        return null;
    }
}

/**
 * Valida las credenciales del usuario con manejo de errores
 * @param {string} usuario - Nombre de usuario
 * @param {string} pass - Contraseña
 * @returns {string} - Mensaje de error vacío si es válido, mensaje de error si no
 */
function validarDatos(usuario, pass) {
    try {
        let mensaje = "";
        
        // Validar que los parámetros sean strings
        if (typeof usuario !== 'string' || typeof pass !== 'string') {
            return "Los datos ingresados no son válidos";
        }
        
        if (!usuario || usuario.trim() === "") {
            mensaje = "Es necesario ingresar un usuario";
        }
        
        if (!pass || pass.trim() === "") {
            mensaje += (mensaje ? "\n" : "") + "Es necesario ingresar una contraseña";
        }
        
        // Solo validar credenciales si se ingresaron ambos campos
        if (usuario && pass) {
            if (usuario !== userRegistrado || pass !== passwordRegistrada) {
                mensaje += (mensaje ? "\n" : "") + "Usuario y/o contraseña incorrectos";
            }
        }

        return mensaje;
        
    } catch (error) {
        console.error('Error al validar datos:', error);
        return "Error al validar los datos. Por favor, intenta nuevamente.";
    }
}

/**
 * Inicia sesión del usuario con manejo de errores
 * @param {string} usuario - Nombre de usuario
 */
function iniciarSesion(usuario) {
    try {
        if (!usuario || typeof usuario !== 'string') {
            throw new Error('Nombre de usuario inválido');
        }
        
        sessionStorage.setItem('userLoggedIn', 'true');
        sessionStorage.setItem('userName', usuario);
        
        console.log('Sesión iniciada correctamente para:', usuario);
        
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudo iniciar sesión. Por favor, intenta nuevamente.',
            icon: 'error',
            confirmButtonColor: '#dc3545'
        });
        throw error;
    }
}

/**
 * Cierra la sesión del usuario con manejo de errores
 */
function cerrarSesion() {
    try {
        // Limpiar sessionStorage
        sessionStorage.removeItem('userLoggedIn');
        sessionStorage.removeItem('userName');
        
        console.log('Sesión cerrada correctamente');
        
        // Mostrar modal de sesión cerrada con SweetAlert2
        Swal.fire({
            title: 'Sesión Cerrada',
            html: '<i class="fas fa-sign-out-alt text-info" style="font-size: 3rem;"></i><p class="mt-3">Tu sesión se ha cerrado correctamente.</p>',
            icon: 'info',
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                popup: 'rounded-3'
            }
        }).then(() => {
            window.location.reload();
        }).catch((error) => {
            console.error('Error al mostrar modal:', error);
            // Recargar de todas formas
            window.location.reload();
        });
        
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
        // Intentar recargar la página de todas formas
        try {
            window.location.reload();
        } catch (reloadError) {
            console.error('Error al recargar página:', reloadError);
        }
    } finally {
        console.log('Proceso de cierre de sesión completado');
    }
}
