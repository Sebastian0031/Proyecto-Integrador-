document.getElementById('loginForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const telefono = document.getElementById('telefono').value.trim();
    const password = document.getElementById('password').value;
    const configLink = document.getElementById('abrir-config');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const hashedPassword = await hashPassword(password);

    const userFound = users.find(u => u.telefono === telefono && u.password === hashedPassword);

    if (userFound) {
        localStorage.setItem('currentUser', JSON.stringify(userFound));
        mostrarPantallaCarga();
    } else {
        mostrarMensajeLogin('Número de teléfono o contraseña incorrectos.', 'error');
    }
});

function mostrarPantallaCarga() {
    const overlay = document.getElementById('pantalla-carga');
    overlay.classList.add('active');

    // Redirigir después de 2 segundos
    setTimeout(() => {
        window.location.href = 'Panel.html';
    }, 2000);
}

function mostrarMensajeLogin(texto, tipo = 'info') {
    const mensaje = document.getElementById('mensaje-login');
    mensaje.textContent = texto;
    mensaje.style.display = 'block';
    mensaje.style.backgroundColor = tipo === 'error' ? '#f8d7da' : '#d1e7dd';
    mensaje.style.color = tipo === 'error' ? '#842029' : '#0f5132';
    mensaje.style.border = tipo === 'error' ? '1px solid #f5c2c7' : '1px solid #badbcc';
    setTimeout(() => mensaje.style.display = 'none', 3000);
}

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}
