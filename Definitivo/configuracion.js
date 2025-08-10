let currentUser = JSON.parse(localStorage.getItem('currentUser'));

document.getElementById('nuevoNombre').value = currentUser.nombre;
document.getElementById('nuevoApellido').value = currentUser.apellido;
document.getElementById('nuevoTelefono').value = currentUser.telefono;
document.getElementById('nuevoEmail').value = currentUser.email;

document.getElementById('config-form').addEventListener('submit', function (event) {
  event.preventDefault();

  const nuevoNombre = document.getElementById('nuevoNombre').value.trim();
  const nuevoApellido = document.getElementById('nuevoApellido').value.trim();
  const nuevoTelefono = document.getElementById('nuevoTelefono').value.trim();
  const nuevoEmail = document.getElementById('nuevoEmail').value.trim();

  if (!nuevoNombre || !nuevoApellido || !nuevoTelefono || !nuevoEmail) {
    mostrarMensaje('Por favor, completa todos los campos correctamente.', 'error');
    return;
  }

  let users = JSON.parse(localStorage.getItem('users') || '[]');
  const duplicado = users.find(u =>
    (u.telefono === nuevoTelefono || u.email === nuevoEmail) &&
    u.telefono !== currentUser.telefono
  );

  if (duplicado) {
    mostrarMensaje('El teléfono o correo ya está registrado por otro usuario.', 'error');
    return;
  }

  currentUser.nombre = nuevoNombre;
  currentUser.apellido = nuevoApellido;
  currentUser.telefono = nuevoTelefono;
  currentUser.email = nuevoEmail;

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
  localStorage.setItem('users', JSON.stringify(users));

  mostrarMensaje('Cambios guardados exitosamente.', 'info'); // ✅ PASO 4
});

document.getElementById('password-form').addEventListener('submit', function (event) {
  event.preventDefault();

  const nueva = document.getElementById('nuevaPassword').value.trim();
  const confirmar = document.getElementById('confirmarPassword').value.trim();

  if (!nueva || !confirmar) {
    mostrarMensaje('Completa ambos campos de contraseña.', 'error');
    return;
  }

  if (nueva !== confirmar) {
    mostrarMensaje('Las contraseñas no coinciden.', 'error');
    return;
  }

  hashPassword(nueva).then(hashed => {
  currentUser.password = hashed;

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
  localStorage.setItem('users', JSON.stringify(users));

  mostrarMensaje('Contraseña cambiada con éxito.', 'info');
});


  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
  localStorage.setItem('users', JSON.stringify(users));

  mostrarMensaje('Contraseña cambiada con éxito.', 'info');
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

document.getElementById('eliminar-cuenta').addEventListener('click', () => {
  document.getElementById('modal-eliminar').style.display = 'block';
});

document.getElementById('cerrar-modal').addEventListener('click', () => {
  document.getElementById('modal-eliminar').style.display = 'none';
});
document.getElementById('cancelar-eliminacion').addEventListener('click', () => {
  document.getElementById('modal-eliminar').style.display = 'none';
});


document.getElementById('confirmar-eliminacion').addEventListener('click', () => {
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  users = users.filter(u => u.telefono !== currentUser.telefono);
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.removeItem('currentUser');

  document.getElementById('modal-eliminar').style.display = 'none';
  window.location.href = 'index.html';
});
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}
