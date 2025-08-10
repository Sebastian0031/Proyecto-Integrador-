window.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section');

  let currentUser = JSON.parse(localStorage.getItem('currentUser'));
  let saldo = currentUser.saldo || 0;
  let movimientos = currentUser.movimientos || [];

  document.getElementById('user-name').textContent = `${currentUser.nombre} ${currentUser.apellido}`;

  function formatearPesosColombianos(valor) {
    return '$' + valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const sectionId = link.getAttribute('data-section');

      if (sectionId) {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        sections.forEach(s => s.classList.remove('active'));
        const section = document.getElementById(sectionId);
        if (section) {
          section.classList.add('active');
          section.focus();
        }
      }
    });
  });

  const actualizarResumen = () => {
    const saldoElemento = document.querySelector('#resumen strong');
    const listaMovimientos = document.querySelector('#resumen ul');

    saldoElemento.textContent = formatearPesosColombianos(saldo);
    listaMovimientos.innerHTML = '';

    movimientos.slice(-5).reverse().forEach(mov => {
      const li = document.createElement('li');
      li.textContent = `${mov.tipo}: ${formatearPesosColombianos(mov.monto)}`;
      listaMovimientos.appendChild(li);
    });
  };

  const agregarRegistro = (mensaje) => {
    const lista = document.getElementById('registro-lista');
    const item = document.createElement('li');
    const fecha = new Date().toLocaleString();
    item.textContent = `[${fecha}] ${mensaje}`;
    lista.appendChild(item);
  };

  const mostrarMensaje = (texto, tipo = 'info') => {
    const mensaje = document.getElementById('mensaje-sistema');
    mensaje.textContent = texto;
    mensaje.style.display = 'block';
    mensaje.style.backgroundColor = tipo === 'error' ? '#f8d7da' : '#d1e7dd';
    mensaje.style.color = tipo === 'error' ? '#842029' : '#0f5132';
    mensaje.style.border = tipo === 'error' ? '1px solid #f5c2c7' : '1px solid #badbcc';
    setTimeout(() => mensaje.style.display = 'none', 4000);
  };

  const validarTransferencia = (destinatario, monto) => {
    if (destinatario === "" || isNaN(monto) || monto <= 0) {
      mostrarMensaje('Por favor, ingresa un destinatario válido y un monto positivo.', 'error');
      return false;
    }
    if (monto > saldo) {
      mostrarMensaje('Fondos insuficientes para realizar la transferencia.', 'error');
      return false;
    }
    return true;
  };

  // Transferencia
  document.getElementById('transfer-form').addEventListener('submit', function (event) {
    event.preventDefault();
    const destinatario = document.getElementById('destinatario').value.trim();
    const monto = parseFloat(document.getElementById('monto').value);

    if (!validarTransferencia(destinatario, monto)) return;

    saldo -= monto;
    movimientos.push({ tipo: `Transferencia a ${destinatario}`, monto });
    actualizarResumen();

    currentUser.saldo = saldo;
    currentUser.movimientos = movimientos;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
    localStorage.setItem('users', JSON.stringify(users));

    mostrarMensaje(`Transferencia de ${formatearPesosColombianos(monto)} a ${destinatario} realizada con éxito.`, 'info');
    agregarRegistro(`Transferencia realizada a ${destinatario} por ${formatearPesosColombianos(monto)}.`);
    this.reset();
  });

  // Pago
  document.getElementById('pagos-form').addEventListener('submit', function (event) {
    event.preventDefault();
    const factura = document.getElementById('factura').value;
    const montoPago = parseFloat(document.getElementById('montoPago').value);
    const fechaPago = document.getElementById('fechaPago').value;

    if (!factura || isNaN(montoPago) || montoPago <= 0 || !fechaPago) {
      mostrarMensaje('Por favor, completa todos los campos correctamente.', 'error');
      return;
    }

    if (montoPago > saldo) {
      mostrarMensaje('Fondos insuficientes para realizar el pago.', 'error');
      return;
    }

    saldo -= montoPago;
    movimientos.push({ tipo: `Pago de ${factura}`, monto: montoPago });
    actualizarResumen();

    currentUser.saldo = saldo;
    currentUser.movimientos = movimientos;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
    localStorage.setItem('users', JSON.stringify(users));

    mostrarMensaje(`Pago de ${formatearPesosColombianos(montoPago)} para la factura de ${factura} programado para el ${fechaPago}.`, 'info');
    agregarRegistro(`Pago programado de ${formatearPesosColombianos(montoPago)} para la factura de ${factura} el ${fechaPago}.`);
    this.reset();
  });

  // Depósito
  document.getElementById('deposito-form').addEventListener('submit', function (event) {
    event.preventDefault();
    const montoDeposito = parseFloat(document.getElementById('montoDeposito').value);
    if (isNaN(montoDeposito) || montoDeposito <= 0) {
      mostrarMensaje('Por favor, ingresa un monto válido para el depósito.', 'error');
      return;
    }

    saldo += montoDeposito;
    movimientos.push({ tipo: 'Depósito', monto: montoDeposito });
    actualizarResumen();

    currentUser.saldo = saldo;
    currentUser.movimientos = movimientos;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
    localStorage.setItem('users', JSON.stringify(users));

    mostrarMensaje(`Depósito de ${formatearPesosColombianos(montoDeposito)} realizado con éxito.`, 'info');
    agregarRegistro(`Depósito realizado por ${formatearPesosColombianos(montoDeposito)}.`);
    this.reset();
  });

  // Cambio de contraseña (solo si el botón existe)
  const pwdBtn = document.getElementById('config-password');
  if (pwdBtn) {
    pwdBtn.addEventListener('click', function () {
      const nuevaPwd = prompt("Ingresa tu nueva contraseña:");
      if (nuevaPwd && nuevaPwd.trim() !== "") {
        currentUser.password = nuevaPwd;

        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        let users = JSON.parse(localStorage.getItem('users') || '[]');
        users = users.map(u => u.telefono === currentUser.telefono ? currentUser : u);
        localStorage.setItem('users', JSON.stringify(users));

        mostrarMensaje("Contraseña cambiada con éxito.", 'info');
        agregarRegistro("Contraseña cambiada exitosamente.");
      }
    });
  }

  // Cierre de sesión con doble clic
  let confirmandoCierre = false;
  const logoutBtn = document.getElementById('logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function (e) {
      e.preventDefault();

      if (!confirmandoCierre) {
        mostrarMensaje("Haz clic nuevamente para confirmar el cierre de sesión.", 'info');
        confirmandoCierre = true;
        setTimeout(() => confirmandoCierre = false, 5000);
        return;
      }

      localStorage.removeItem('currentUser');

      const overlay = document.getElementById('cierre-carga');
      if (overlay) overlay.classList.add('active');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 2000);
    });
  }

  // Inicia con resumen
  agregarRegistro("Sesión iniciada.");
  actualizarResumen();
});
