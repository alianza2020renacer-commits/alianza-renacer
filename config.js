<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
<title>Alianza Renacer · Sistema interno</title>
<style>
  :root {
    --fondo: #f5f6f8; --tarjeta: #ffffff; --texto: #1c2430; --suave: #5c6675;
    --borde: #dfe3e8; --primario: #1f3a5f; --primario-texto: #ffffff;
    --ok: #1d7a46; --aviso: #b26a00; --error: #b3261e; --radio: 12px;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --fondo: #12171e; --tarjeta: #1b222c; --texto: #e8ecf1; --suave: #9aa5b4;
      --borde: #2c3542; --primario: #5b8bd0; --primario-texto: #0e141b;
      --ok: #5fcf8f; --aviso: #e0a24a; --error: #f08a84;
    }
  }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0; background: var(--fondo); color: var(--texto);
    font: 16px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  }
  [hidden] { display: none !important; }
  h1, h2, h3 { margin: 0; line-height: 1.2; }
  .contenedor { max-width: 960px; margin: 0 auto; padding: 16px; }

  /* Login */
  #pantalla-login { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; }
  .caja-login {
    width: 100%; max-width: 380px; background: var(--tarjeta); border: 1px solid var(--borde);
    border-radius: 16px; padding: 28px 22px; text-align: center;
  }
  .caja-login h1 { font-size: 1.4rem; margin-bottom: 4px; }
  .caja-login p { color: var(--suave); margin: 6px 0 20px; }
  #boton-google { display: flex; justify-content: center; min-height: 44px; }
  .mensaje { margin-top: 16px; padding: 10px 12px; border-radius: 8px; font-size: .95rem; text-align: left; }
  .mensaje.error { background: color-mix(in srgb, var(--error) 14%, transparent); color: var(--error); }
  .mensaje.ok { background: color-mix(in srgb, var(--ok) 14%, transparent); color: var(--ok); }

  /* Cabecera */
  header.barra {
    position: sticky; top: 0; z-index: 5; background: var(--tarjeta); border-bottom: 1px solid var(--borde);
    padding-top: env(safe-area-inset-top);
  }
  .barra .fila { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 16px; max-width: 960px; margin: 0 auto; }
  .marca { font-weight: 700; color: var(--primario); }
  .usuario { font-size: .85rem; color: var(--suave); text-align: right; }
  nav.pestanas { display: flex; gap: 6px; padding: 0 16px 10px; max-width: 960px; margin: 0 auto; overflow-x: auto; }

  button, select, input[type="text"], input[type="email"] {
    font: inherit; color: var(--texto); background: var(--tarjeta);
    border: 1px solid var(--borde); border-radius: 10px; padding: 10px 12px; min-height: 44px;
  }
  button { cursor: pointer; }
  button.primario { background: var(--primario); color: var(--primario-texto); border-color: var(--primario); font-weight: 600; }
  button.peligro { color: var(--error); border-color: var(--error); }
  button:disabled { opacity: .5; cursor: not-allowed; }
  nav.pestanas button { border-radius: 999px; white-space: nowrap; }
  nav.pestanas button[aria-current="true"] { background: var(--primario); color: var(--primario-texto); border-color: var(--primario); }

  /* Tarjetas */
  .tarjeta { background: var(--tarjeta); border: 1px solid var(--borde); border-radius: var(--radio); padding: 16px; margin-bottom: 14px; }
  .tarjeta h2 { font-size: 1.1rem; margin-bottom: 12px; }
  .formulario { display: grid; gap: 10px; }
  .formulario label { display: grid; gap: 4px; font-size: .9rem; color: var(--suave); }
  .lista { display: grid; gap: 12px; }
  .usuario-tarjeta { display: grid; gap: 10px; }
  .usuario-cabecera { display: flex; justify-content: space-between; align-items: start; gap: 8px; flex-wrap: wrap; }
  .usuario-nombre { font-weight: 600; }
  .correo { color: var(--suave); font-size: .9rem; word-break: break-all; }
  .etiqueta { display: inline-block; font-size: .78rem; padding: 2px 10px; border-radius: 999px; border: 1px solid currentColor; }
  .etiqueta.activo { color: var(--ok); }
  .etiqueta.suspendido { color: var(--aviso); }
  .acciones { display: flex; gap: 8px; flex-wrap: wrap; }
  .acciones select { flex: 1 1 180px; }
  .meta { font-size: .8rem; color: var(--suave); }
  .vacio, .nota { color: var(--suave); }
  .nota { font-size: .9rem; margin: 8px 0; }

  /* Permisos */
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .chip { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--borde); font-size: .9rem; color: var(--suave); }
  .chip.si { color: var(--ok); border-color: var(--ok); }
  .perm-fila { display: grid; gap: 8px; padding: 12px 0; border-top: 1px solid var(--borde); }
  .perm-checks { display: flex; flex-wrap: wrap; gap: 8px; }
  label.check {
    display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 12px;
    border: 1px solid var(--borde); border-radius: 10px; cursor: pointer; user-select: none;
  }
  label.check input { width: 20px; height: 20px; margin: 0; accent-color: var(--primario); }
  label.check.excepcion { border-color: var(--aviso); }
  .resultado { margin-top: 12px; font-weight: 600; }
  .resultado.si { color: var(--ok); }
  .resultado.no { color: var(--error); }
  .fila-herramienta { display: grid; gap: 10px; }

  @media (min-width: 768px) {
    .formulario { grid-template-columns: 1fr 1fr 1fr auto; align-items: end; }
    .usuario-tarjeta { grid-template-columns: 1.4fr 1fr auto; align-items: center; }
    .fila-herramienta { grid-template-columns: 1fr 1fr auto; align-items: end; }
  }
</style>
</head>
<body>

<!-- Los dos valores de conexión están en el archivo config.js (se crea una sola vez) -->
<script src="config.js"></script>
<script>
  const CONFIG = window.AJUSTES || {
    CLIENT_ID: 'PEGA_AQUI_EL_CLIENT_ID',
    API_URL:   'PEGA_AQUI_LA_URL_DEL_SCRIPT'
  };
</script>

<!-- Pantalla de acceso -->
<main id="pantalla-login">
  <div class="caja-login">
    <h1>Alianza Renacer</h1>
    <p>Sistema interno de alabanza.<br>Acceso solo para cuentas autorizadas.</p>
    <div id="boton-google" aria-label="Iniciar sesión con Google"></div>
    <div id="mensaje-login" class="mensaje" hidden role="alert"></div>
  </div>
</main>

<!-- Aplicación -->
<div id="pantalla-app" hidden>
  <header class="barra">
    <div class="fila">
      <span class="marca">Alianza Renacer</span>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="usuario"><div id="usuario-nombre"></div><div id="usuario-rol"></div></div>
        <button id="boton-salir" type="button">Salir</button>
      </div>
    </div>
    <nav class="pestanas" id="pestanas" aria-label="Secciones"></nav>
  </header>

  <div class="contenedor">
    <div id="mensaje-app" class="mensaje" hidden role="status"></div>

    <!-- Inicio -->
    <section id="vista-inicio" class="vista">
      <div class="tarjeta">
        <h2 id="saludo"></h2>
        <p style="margin:0;color:var(--suave)">Has iniciado sesión correctamente. Solo ves los apartados a los que tienes acceso. Los módulos se irán activando en las siguientes fases.</p>
      </div>
      <div class="tarjeta">
        <h2>Comprobar un permiso</h2>
        <p class="nota" style="margin-top:0">Herramienta de prueba. Pregunta al servidor si tu cuenta puede hacer una acción. Los intentos denegados quedan registrados en el historial.</p>
        <div class="fila-herramienta">
          <label class="nota">Módulo<select id="prueba-modulo"></select></label>
          <label class="nota">Acción<select id="prueba-accion"></select></label>
          <button id="boton-probar" class="primario" type="button">Comprobar</button>
        </div>
        <div id="prueba-resultado" class="resultado" role="status"></div>
      </div>
    </section>

    <!-- Módulo genérico (hasta que se activen en las siguientes fases) -->
    <section id="vista-modulo" class="vista" hidden>
      <div class="tarjeta">
        <h2 id="modulo-titulo"></h2>
        <p class="nota" style="margin-top:0">Este módulo se activará en una fase posterior. Estos son tus permisos en él:</p>
        <div id="modulo-chips" class="chips"></div>
      </div>
    </section>

    <!-- Administradores -->
    <section id="vista-admins" class="vista" hidden>
      <div class="tarjeta">
        <h2>Añadir administrador</h2>
        <div class="formulario">
          <label>Correo de Google<input id="nuevo-correo" type="email" inputmode="email" autocomplete="off" placeholder="nombre@gmail.com"></label>
          <label>Nombre<input id="nuevo-nombre" type="text" maxlength="80" autocomplete="off" placeholder="Nombre y apellido"></label>
          <label>Rol<select id="nuevo-rol"></select></label>
          <button id="boton-crear" class="primario" type="button">Añadir</button>
        </div>
        <p class="nota">Recuerda añadir también su correo como usuario de prueba en Google Cloud (Google Auth Platform → Público).</p>
      </div>
      <div class="tarjeta">
        <h2>Administradores</h2>
        <div id="lista-admins" class="lista"><span class="vacio">Cargando…</span></div>
      </div>
    </section>

    <!-- Permisos -->
    <section id="vista-permisos" class="vista" hidden>
      <div id="contenido-permisos"><div class="tarjeta"><span class="vacio">Cargando…</span></div></div>
    </section>
  </div>
</div>

<script src="https://accounts.google.com/gsi/client" async defer></script>
<script>
(function () {
  'use strict';

  // ---------- Utilidades ----------
  const $ = (id) => document.getElementById(id);
  const CLAVE_TOKEN = 'ar_token';
  const ACCIONES = ['ver', 'crear', 'modificar', 'sustituir', 'eliminar'];
  const ETIQUETA = { ver: 'Ver', crear: 'Crear', modificar: 'Modificar', sustituir: 'Sustituir', eliminar: 'Eliminar' };
  const estado = {
    token: null, usuario: null, roles: [],
    modulos: [], todos: [], matriz: null, sel: { rol: null, usuario: null }
  };

  function crear(etiqueta, atributos, hijos) {
    const e = document.createElement(etiqueta);
    Object.keys(atributos || {}).forEach(function (k) {
      if (k === 'texto') e.textContent = atributos[k];
      else if (k === 'clase') e.className = atributos[k];
      else if (k.indexOf('on') === 0) e.addEventListener(k.substring(2), atributos[k]);
      else e.setAttribute(k, atributos[k]);
    });
    (hijos || []).forEach(function (h) { if (h) e.appendChild(h); });
    return e;
  }

  function mostrarMensaje(id, texto, tipo) {
    const m = $(id);
    m.textContent = texto;
    m.className = 'mensaje ' + (tipo || 'ok');
    m.hidden = !texto;
  }
  const mensajeApp = (t, tipo) => mostrarMensaje('mensaje-app', t, tipo);

  function formatearFecha(v) {
    if (!v) return 'nunca';
    const d = new Date(v);
    return isNaN(d) ? '—' : d.toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
  }

  function leerCaducidad(token) {
    try {
      const carga = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return carga.exp * 1000;
    } catch (e) { return 0; }
  }

  // ---------- Comunicación con el servidor ----------
  async function api(accion, datos) {
    let respuesta;
    try {
      respuesta = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // evita bloqueos CORS
        body: JSON.stringify({ token: estado.token, accion: accion, datos: datos || {} }),
        redirect: 'follow'
      });
    } catch (e) {
      throw { codigo: 'RED', mensaje: 'No se pudo conectar con el servidor. Revisa tu conexión.' };
    }
    let json;
    try { json = await respuesta.json(); }
    catch (e) { throw { codigo: 'RESPUESTA', mensaje: 'Respuesta inesperada del servidor. Revisa la URL del script.' }; }
    if (!json.ok) {
      if (json.codigo === 'TOKEN_INVALIDO') cerrarSesion('Tu sesión ha caducado. Inicia sesión de nuevo.');
      throw json;
    }
    return json.datos;
  }

  // ---------- Inicio de sesión ----------
  function configuracionCompleta() {
    return CONFIG.CLIENT_ID.indexOf('PEGA_AQUI') === -1 && CONFIG.API_URL.indexOf('PEGA_AQUI') === -1;
  }

  function prepararGoogle() {
    if (!configuracionCompleta()) {
      mostrarMensaje('mensaje-login', 'Configuración incompleta: falta el archivo config.js con CLIENT_ID y API_URL.', 'error');
      return;
    }
    if (!window.google || !google.accounts || !google.accounts.id) { setTimeout(prepararGoogle, 200); return; }
    google.accounts.id.initialize({
      client_id: CONFIG.CLIENT_ID,
      callback: alRecibirCredencial,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    google.accounts.id.renderButton($('boton-google'), {
      theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill', locale: 'es', width: 280
    });
  }

  function alRecibirCredencial(respuesta) {
    estado.token = respuesta.credential;
    try { sessionStorage.setItem(CLAVE_TOKEN, estado.token); } catch (e) { /* sin almacenamiento */ }
    iniciarSesion();
  }

  async function iniciarSesion() {
    mostrarMensaje('mensaje-login', '', 'ok');
    try {
      estado.usuario = await api('sesion');
      const p = await api('permisos_mios');
      estado.modulos = p.modulos;
      estado.todos = p.todos;
      mostrarApp();
    } catch (err) {
      estado.token = null;
      try { sessionStorage.removeItem(CLAVE_TOKEN); } catch (e) {}
      if (err.codigo !== 'TOKEN_INVALIDO') mostrarMensaje('mensaje-login', err.mensaje || 'No se pudo iniciar sesión.', 'error');
    }
  }

  function cerrarSesion(aviso) {
    estado.token = null; estado.usuario = null; estado.matriz = null;
    try { sessionStorage.removeItem(CLAVE_TOKEN); } catch (e) {}
    if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect();
    $('pantalla-app').hidden = true;
    $('pantalla-login').hidden = false;
    mostrarMensaje('mensaje-login', aviso || '', aviso ? 'error' : 'ok');
  }

  // ---------- Aplicación y navegación ----------
  function mostrarApp() {
    $('pantalla-login').hidden = true;
    $('pantalla-app').hidden = false;
    $('usuario-nombre').textContent = estado.usuario.nombre;
    $('usuario-rol').textContent = estado.usuario.rolNombre;
    $('saludo').textContent = 'Bienvenido, ' + estado.usuario.nombre.split(' ')[0];

    // Herramienta de prueba de permisos
    const selM = $('prueba-modulo'); selM.textContent = '';
    estado.todos.forEach(function (m) { selM.appendChild(crear('option', { value: m.modulo_id, texto: m.nombre })); });
    const selA = $('prueba-accion'); selA.textContent = '';
    ACCIONES.forEach(function (a) { selA.appendChild(crear('option', { value: a, texto: ETIQUETA[a] })); });
    $('prueba-resultado').textContent = '';

    construirPestanas();
    irA('inicio');
  }

  function agregarPestana(vista, texto) {
    $('pestanas').appendChild(crear('button', {
      type: 'button', texto: texto, 'data-vista': vista, onclick: function () { irA(vista); }
    }));
  }

  function construirPestanas() {
    $('pestanas').textContent = '';
    agregarPestana('inicio', 'Inicio');
    estado.modulos.forEach(function (m) {
      if (m.modulo_id !== 'administracion') agregarPestana('modulo:' + m.modulo_id, m.nombre);
    });
    if (estado.usuario.esAdminGeneral) {
      agregarPestana('admins', 'Administradores');
      agregarPestana('permisos', 'Permisos');
    }
  }

  function irA(vista) {
    mensajeApp('', 'ok');
    document.querySelectorAll('.vista').forEach(function (s) { s.hidden = true; });
    document.querySelectorAll('#pestanas button').forEach(function (b) {
      b.setAttribute('aria-current', b.getAttribute('data-vista') === vista ? 'true' : 'false');
    });

    if (vista === 'inicio') { $('vista-inicio').hidden = false; }
    else if (vista === 'admins') { $('vista-admins').hidden = false; cargarAdmins(); }
    else if (vista === 'permisos') { $('vista-permisos').hidden = false; cargarPermisos(); }
    else if (vista.indexOf('modulo:') === 0) { pintarModulo(vista.substring(7)); $('vista-modulo').hidden = false; }
  }

  function pintarModulo(id) {
    const m = estado.modulos.filter(function (x) { return x.modulo_id === id; })[0];
    if (!m) return;
    $('modulo-titulo').textContent = m.nombre;
    const chips = $('modulo-chips');
    chips.textContent = '';
    ACCIONES.forEach(function (a) {
      const si = m.acciones[a];
      chips.appendChild(crear('span', { clase: 'chip ' + (si ? 'si' : ''), texto: (si ? '✔ ' : '— ') + ETIQUETA[a] }));
    });
  }

  // ---------- Prueba de permisos ----------
  async function probarPermiso() {
    const r = $('prueba-resultado');
    $('boton-probar').disabled = true;
    try {
      const d = await api('permisos_probar', { modulo_id: $('prueba-modulo').value, accion: $('prueba-accion').value });
      r.className = 'resultado ' + (d.permitido ? 'si' : 'no');
      r.textContent = d.permitido ? '✔ Permitido' : '✖ Denegado';
    } catch (err) {
      r.className = 'resultado no';
      r.textContent = err.mensaje || 'No se pudo comprobar.';
    } finally { $('boton-probar').disabled = false; }
  }

  // ---------- Gestión de administradores ----------
  async function cargarAdmins() {
    try {
      const datos = await api('usuarios_listar');
      estado.roles = datos.roles;
      const selector = $('nuevo-rol');
      if (!selector.options.length) {
        datos.roles.forEach(function (r) { selector.appendChild(crear('option', { value: r.rol_id, texto: r.nombre })); });
      }
      pintarAdmins(datos.usuarios);
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo cargar la lista.', 'error');
    }
  }

  function pintarAdmins(usuarios) {
    const cont = $('lista-admins');
    cont.textContent = '';
    if (!usuarios.length) { cont.appendChild(crear('span', { clase: 'vacio', texto: 'No hay administradores.' })); return; }

    usuarios.forEach(function (u) {
      const selectorRol = crear('select', { 'aria-label': 'Rol de ' + u.nombre });
      estado.roles.forEach(function (r) {
        const o = crear('option', { value: r.rol_id, texto: r.nombre });
        if (r.rol_id === u.rol) o.selected = true;
        selectorRol.appendChild(o);
      });
      selectorRol.addEventListener('change', function () { cambiarRol(u, selectorRol); });

      const suspendido = u.estado === 'suspendido';
      const tarjeta = crear('div', { clase: 'usuario-tarjeta' }, [
        crear('div', {}, [
          crear('div', { clase: 'usuario-cabecera' }, [
            crear('span', { clase: 'usuario-nombre', texto: u.nombre }),
            crear('span', { clase: 'etiqueta ' + u.estado, texto: suspendido ? 'Suspendido' : 'Activo' })
          ]),
          crear('div', { clase: 'correo', texto: u.email }),
          crear('div', { clase: 'meta', texto: 'Última conexión: ' + formatearFecha(u.ultima_conexion) })
        ]),
        crear('div', { clase: 'acciones' }, [selectorRol]),
        crear('div', { clase: 'acciones' }, [
          crear('button', { type: 'button', texto: suspendido ? 'Reactivar' : 'Suspender', onclick: function () { cambiarEstado(u); } }),
          crear('button', { type: 'button', clase: 'peligro', texto: 'Eliminar', onclick: function () { eliminar(u); } })
        ])
      ]);
      cont.appendChild(crear('div', { clase: 'tarjeta', style: 'margin:0' }, [tarjeta]));
    });
  }

  async function crearAdmin() {
    const correo = $('nuevo-correo').value.trim();
    const nombre = $('nuevo-nombre').value.trim();
    const rol = $('nuevo-rol').value;
    if (!correo || !nombre) { mensajeApp('Escribe el correo y el nombre.', 'error'); return; }
    $('boton-crear').disabled = true;
    try {
      await api('usuarios_crear', { email: correo, nombre: nombre, rol: rol });
      $('nuevo-correo').value = ''; $('nuevo-nombre').value = '';
      mensajeApp('Administrador añadido: ' + correo, 'ok');
      cargarAdmins();
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo añadir.', 'error');
    } finally { $('boton-crear').disabled = false; }
  }

  async function cambiarRol(u, selector) {
    const nuevo = selector.value;
    const nombreRol = selector.options[selector.selectedIndex].text;
    if (!confirm('¿Cambiar el rol de ' + u.nombre + ' a «' + nombreRol + '»?')) { selector.value = u.rol; return; }
    try {
      await api('usuarios_actualizar', { email: u.email, rol: nuevo });
      mensajeApp('Rol actualizado.', 'ok');
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo cambiar el rol.', 'error');
    }
    cargarAdmins();
  }

  async function cambiarEstado(u) {
    const nuevo = u.estado === 'suspendido' ? 'activo' : 'suspendido';
    const pregunta = nuevo === 'suspendido'
      ? '¿Suspender el acceso de ' + u.nombre + '?'
      : '¿Reactivar el acceso de ' + u.nombre + '?';
    if (!confirm(pregunta)) return;
    try {
      await api('usuarios_estado', { email: u.email, estado: nuevo });
      mensajeApp(nuevo === 'suspendido' ? 'Acceso suspendido.' : 'Acceso reactivado.', 'ok');
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo cambiar el estado.', 'error');
    }
    cargarAdmins();
  }

  async function eliminar(u) {
    if (!confirm('¿Eliminar la autorización de ' + u.nombre + ' (' + u.email + ')?\nPodrás volver a añadirla más tarde.')) return;
    try {
      await api('usuarios_eliminar', { email: u.email, confirmar: true });
      mensajeApp('Autorización eliminada.', 'ok');
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo eliminar.', 'error');
    }
    cargarAdmins();
  }

  // ---------- Panel de permisos (solo administrador general) ----------
  async function cargarPermisos() {
    try {
      estado.matriz = await api('permisos_matriz');
      pintarPermisos();
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudieron cargar los permisos.', 'error');
    }
  }

  function permisosDeRol(rolId, moduloId) {
    return estado.matriz.permisos.filter(function (p) { return p.rol_id === rolId && p.modulo_id === moduloId; })[0] || {};
  }

  function efectivoUsuario(u, moduloId, accion) {
    const base = !!permisosDeRol(u.rol, moduloId)[accion];
    const email = u.email.toLowerCase();
    const o = estado.matriz.overrides.filter(function (x) {
      return x.email.toLowerCase() === email && x.modulo_id === moduloId && x.accion === accion;
    })[0];
    return { base: base, valor: o ? o.permitido : base, excepcion: !!o };
  }

  function casilla(texto, marcado, deshabilitado, excepcion, alCambiar) {
    const input = crear('input', { type: 'checkbox' });
    input.checked = marcado;
    input.disabled = deshabilitado;
    input.addEventListener('change', function () { alCambiar(input.checked, input); });
    return crear('label', { clase: 'check' + (excepcion ? ' excepcion' : '') }, [input, crear('span', { texto: texto })]);
  }

  function pintarPermisos() {
    const m = estado.matriz;
    const cont = $('contenido-permisos');
    cont.textContent = '';
    const editables = m.modulos.filter(function (x) { return !x.soloGeneral; });

    // --- Permisos por rol ---
    if (!estado.sel.rol) {
      const primero = m.roles.filter(function (r) { return r.rol_id !== 'admin_general'; })[0] || m.roles[0];
      estado.sel.rol = primero.rol_id;
    }
    const selRol = crear('select', { 'aria-label': 'Rol' });
    m.roles.forEach(function (r) {
      const o = crear('option', { value: r.rol_id, texto: r.nombre });
      if (r.rol_id === estado.sel.rol) o.selected = true;
      selRol.appendChild(o);
    });
    selRol.addEventListener('change', function () { estado.sel.rol = selRol.value; pintarPermisos(); });
    const esGeneral = estado.sel.rol === 'admin_general';

    const tarjetaRol = crear('div', { clase: 'tarjeta' }, [
      crear('h2', { texto: 'Permisos por rol' }),
      selRol,
      esGeneral ? crear('p', { clase: 'nota', texto: 'El administrador general siempre tiene acceso completo. No se puede modificar.' })
                : crear('p', { clase: 'nota', texto: 'Los cambios se guardan al marcar o desmarcar. Sin «Ver», el resto de acciones no tiene efecto.' })
    ]);
    editables.forEach(function (mod) {
      const p = permisosDeRol(estado.sel.rol, mod.modulo_id);
      tarjetaRol.appendChild(crear('div', { clase: 'perm-fila' }, [
        crear('strong', { texto: mod.nombre }),
        crear('div', { clase: 'perm-checks' }, ACCIONES.map(function (a) {
          return casilla(ETIQUETA[a], esGeneral ? true : !!p[a], esGeneral, false, function (v, input) {
            guardarRol(estado.sel.rol, mod.modulo_id, a, v, input);
          });
        }))
      ]));
    });
    cont.appendChild(tarjetaRol);

    // --- Excepciones por usuario ---
    const usuarios = m.usuarios.filter(function (u) { return u.rol !== 'admin_general'; });
    const tarjetaUsu = crear('div', { clase: 'tarjeta' }, [crear('h2', { texto: 'Excepciones por usuario' })]);
    if (!usuarios.length) {
      tarjetaUsu.appendChild(crear('p', { clase: 'nota', texto: 'Aún no hay otros administradores. Añádelos en la pestaña Administradores.' }));
    } else {
      if (!estado.sel.usuario || !usuarios.some(function (u) { return u.email === estado.sel.usuario; })) {
        estado.sel.usuario = usuarios[0].email;
      }
      const selUsu = crear('select', { 'aria-label': 'Usuario' });
      usuarios.forEach(function (u) {
        const o = crear('option', { value: u.email, texto: u.nombre + ' (' + u.email + ')' });
        if (u.email === estado.sel.usuario) o.selected = true;
        selUsu.appendChild(o);
      });
      selUsu.addEventListener('change', function () { estado.sel.usuario = selUsu.value; pintarPermisos(); });
      const u = usuarios.filter(function (x) { return x.email === estado.sel.usuario; })[0];

      tarjetaUsu.appendChild(selUsu);
      tarjetaUsu.appendChild(crear('p', { clase: 'nota',
        texto: 'Parte de los permisos de su rol. Las casillas con borde naranja son excepciones. Si vuelves a marcar lo mismo que el rol, la excepción se elimina.' }));

      editables.forEach(function (mod) {
        tarjetaUsu.appendChild(crear('div', { clase: 'perm-fila' }, [
          crear('strong', { texto: mod.nombre }),
          crear('div', { clase: 'perm-checks' }, ACCIONES.map(function (a) {
            const e = efectivoUsuario(u, mod.modulo_id, a);
            return casilla(ETIQUETA[a], e.valor, false, e.excepcion, function (v, input) {
              guardarExcepcion(u, mod.modulo_id, a, v, e.base, input);
            });
          }))
        ]));
      });
      tarjetaUsu.appendChild(crear('div', { clase: 'acciones', style: 'margin-top:12px' }, [
        crear('button', { type: 'button', texto: 'Quitar todas las excepciones', onclick: function () { restablecer(u); } })
      ]));
    }
    cont.appendChild(tarjetaUsu);
  }

  async function guardarRol(rol, modulo, accion, valor, input) {
    try {
      await api('permisos_guardar_rol', { rol_id: rol, modulo_id: modulo, accion: accion, valor: valor });
      mensajeApp('Permiso guardado.', 'ok');
      await cargarPermisos();
    } catch (err) {
      input.checked = !valor;
      mensajeApp(err.mensaje || 'No se pudo guardar el permiso.', 'error');
    }
  }

  async function guardarExcepcion(u, modulo, accion, valor, base, input) {
    try {
      await api('permisos_usuario_guardar', {
        email: u.email, modulo_id: modulo, accion: accion, permitido: valor === base ? null : valor
      });
      mensajeApp('Permiso guardado.', 'ok');
      await cargarPermisos();
    } catch (err) {
      input.checked = !valor;
      mensajeApp(err.mensaje || 'No se pudo guardar el permiso.', 'error');
    }
  }

  async function restablecer(u) {
    if (!confirm('¿Quitar todas las excepciones de ' + u.nombre + '? Volverá a tener solo los permisos de su rol.')) return;
    try {
      await api('permisos_usuario_restablecer', { email: u.email });
      mensajeApp('Excepciones eliminadas.', 'ok');
      await cargarPermisos();
    } catch (err) {
      mensajeApp(err.mensaje || 'No se pudo restablecer.', 'error');
    }
  }

  // ---------- Arranque ----------
  $('boton-salir').addEventListener('click', function () { cerrarSesion(''); });
  $('boton-crear').addEventListener('click', crearAdmin);
  $('boton-probar').addEventListener('click', probarPermiso);

  window.addEventListener('load', function () {
    prepararGoogle();
    // Recuperar sesión si el token guardado sigue vigente (al recargar la página)
    let guardado = null;
    try { guardado = sessionStorage.getItem(CLAVE_TOKEN); } catch (e) {}
    if (guardado && configuracionCompleta() && leerCaducidad(guardado) > Date.now() + 60000) {
      estado.token = guardado;
      iniciarSesion();
    }
  });
})();
</script>
</body>
</html>
