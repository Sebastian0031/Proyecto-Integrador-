document.querySelector('form').addEventListener('submit', function (event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existe = users.some(u => u.email === email);

    if (existe) {
        mostrarMensaje(`Se ha enviado un enlace de recuperación a ${email} (simulado).`);
    } else {
        mostrarMensaje('Correo no registrado.', 'error');

    }
});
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
  