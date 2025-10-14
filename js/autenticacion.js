
// Datos del usuario registrado
const userRegistrado = "santiago";
const passwordRegistrada = "pass12345";

/**
 * Verifica si el usuario está logueado
 * @returns {boolean} 
 */
function estaLogueado() {
    return sessionStorage.getItem('userLoggedIn') === 'true';
}

/**
 * Obtiene el nombre del usuario logueado
 * @returns {string|null}
 */
function obtenerUsuarioLogueado() {
    return sessionStorage.getItem('userName');
}

/**
 * Valida las credenciales del usuario
 * @param {string} usuario
 * @param {string} pass
 * @returns {string}
 */
function validarDatos(usuario, pass) {
    let mensaje = "";
    
    if (!usuario) {
        mensaje = "Es necesario ingresar un usuario";
    }
    
    if (!pass) {
        mensaje += "\nEs necesario ingresar una contraseña";
    }
    
    if (usuario != userRegistrado || pass != passwordRegistrada) {
        mensaje += "\nUsuario y/o contraseña incorrectos";
    }

    return mensaje;
}

/**
 * Inicia sesión del usuario
 * @param {string} usuario
 */
function iniciarSesion(usuario) {
    sessionStorage.setItem('userLoggedIn', 'true');
    sessionStorage.setItem('userName', usuario);
}

/**
 * Cierra la sesión del usuario
 */
function cerrarSesion() {
    sessionStorage.removeItem('userLoggedIn');
    sessionStorage.removeItem('userName');
    
    Swal.fire({
        title: 'Sesión Cerrada',
        html: '<i class="fas fa-sign-out-alt text-info" style="font-size: 3rem;"></i><p class="mt-3">Tu sesión se ha cerrado correctamente.</p>',
        icon: 'info',
        timer: 2000,
        showConfirmButton: false
    }).then(() => {
        window.location.reload();
    });
}
