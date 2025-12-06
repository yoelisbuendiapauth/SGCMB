// Obtener elementos del HTML
const usuario = document.getElementById("usuario");
const contrasena = document.getElementById("contrasena");
const btnLogin = document.getElementById("btn-login");
const togglePass = document.getElementById("toggle-pass");

// Evento del botón de iniciar sesión
btnLogin.addEventListener("click", function(e) {
    e.preventDefault();

    // Validaciones
    if (usuario.value.trim() === "") {
        alert("Por favor ingrese su usuario.");
        return;
    }

    if (contrasena.value.trim() === "") {
        alert("Por favor ingrese su contraseña.");
        return;
    }

    // Si todo está bien
    alert("Bienvenido " + usuario.value + " 👍");

    // Si quieres redirigir a otra página:
    // window.location.href = "inicio.html";
});

// Mostrar u ocultar contraseña
togglePass.addEventListener("click", function() {
    if (contrasena.type === "password") {
        contrasena.type = "text";
        togglePass.textContent = "🙈";
    } else {
        contrasena.type = "password";
        togglePass.textContent = "👁️";
    }
});
