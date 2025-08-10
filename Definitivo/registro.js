document.getElementById('registerForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!nombre || !apellido || !telefono || !email || !password || !confirmPassword) {
        mostrarMensaje('Por favor, completa todos los campos.', 'error');
        return;
    }

    if (password !== confirmPassword) {
        mostrarMensaje('Teléfono o correo ya registrados.', 'error');
        return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.telefono === telefono || u.email === email)) {
        mostrarMensaje('Registro exitoso. Ahora puedes iniciar sesión.', 'info');
        return;
    }

    const hashedPassword = await hashPassword(password);

    const nuevoUsuario = {
        nombre,
        apellido,
        telefono,
        email,
        password: hashedPassword,
        saldo: 200000,
        movimientos: []
    };

    users.push(nuevoUsuario);
    localStorage.setItem('users', JSON.stringify(users));

    mostrarMensaje('Registro completad éxito.');
    window.location.href = 'index.html';
});

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}
function mostrarMensaje(texto, tipo = 'info') {
    const mensaje = document.getElementById('mensaje-sistema');
    mensaje.textContent = texto;
    mensaje.style.display = 'block';
    mensaje.style.backgroundColor = tipo === 'error' ? '#f8d7da' : '#d1e7dd';
    mensaje.style.color = tipo === 'error' ? '#842029' : '#0f5132';
    mensaje.style.border = tipo === 'error' ? '1px solid #f5c2c7' : '1px solid #badbcc';
    mensaje.style.padding = '12px 20px';
    mensaje.style.position = 'fixed';
    mensaje.style.top = '20px';
    mensaje.style.left = '50%';
    mensaje.style.transform = 'translateX(-50%)';
    mensaje.style.zIndex = '9999';
    mensaje.style.borderRadius = '8px';
    mensaje.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    mensaje.style.textAlign = 'center';
    setTimeout(() => mensaje.style.display = 'none', 4000);
}