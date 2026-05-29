
(function () {
  const form = document.getElementById('loginForm');
  const errorEl = document.getElementById('loginError');

  const rolePages = {
    docente: 'userprofesor.html',
    estudiante: 'estudiantes.html',
    acudiente: 'useracudiente.html',
    coordinador: 'coordinador.html'
  };

 
  const sampleUsers = [
    { tipo: 'docente', usuario: 'docente1', contrasena: 'doc123' },
    { tipo: 'estudiante', usuario: 'est1', contrasena: 'est123' },
    { tipo: 'acudiente', usuario: 'acud1', contrasena: 'acu123' },
    { tipo: 'coordinador', usuario: 'coord', contrasena: 'coord123' }
  ];

  function validate(tipo, usuario, contrasena) {
    if (!usuario || !contrasena) return { ok: false, msg: 'Complete usuario y contraseña.' };
    const found = sampleUsers.find(u => u.tipo === tipo && u.usuario === usuario && u.contrasena === contrasena);
    if (found) return { ok: true };
    
    if (contrasena.length >= 4) return { ok: true, msg: 'Ingreso simulado (credenciales no reconocidas).' };
    return { ok: false, msg: 'Usuario o contraseña inválidos.' };
  }

  if (!form) return; 

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorEl.style.color = '#b00020';
    errorEl.textContent = '';

    const tipo = document.getElementById('tipo-usuario').value;
    const usuario = document.getElementById('usuario').value.trim();
    const contrasena = document.getElementById('contrasena').value;

    const res = validate(tipo, usuario, contrasena);
    if (!res.ok) {
      errorEl.textContent = res.msg;
      return;
    }

   
    localStorage.setItem('asiste_user', JSON.stringify({ tipo, usuario, loggedAt: Date.now() }));

    const redirect = rolePages[tipo] || 'home.html';
    errorEl.style.color = 'green';
    errorEl.textContent = 'Ingreso correcto. Redirigiendo...';

    setTimeout(() => {
      window.location.href = redirect;
    }, 700);
  });

})();
