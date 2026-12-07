// Monta la barra lateral y la superior del panel. Cada pantalla define
// window.SCREEN = { active, crumb } antes de cargar este script.
(function () {
  const S = window.SCREEN || {};
  const items = [
    ["dashboard", "▦", "Escritorio"],
    ["paginas", "▤", "Páginas", 4],
    ["equipo", "◉", "Equipo", 6],
    ["prensa", "✎", "Prensa y noticias", 3],
    ["medios", "▣", "Biblioteca de medios", 48],
    ["mensajes", "✉", "Mensajes de contacto", 5],
  ];
  const conf = [
    ["idiomas", "⇄", "Idiomas y traducciones"],
    ["ajustes", "⚙", "Ajustes del sitio"],
    ["usuarios", "☺", "Usuarios"],
  ];
  const link = ([k, ic, label, n]) =>
    `<a class="${k === S.active ? "on" : ""}"><span class="ic">${ic}</span>${label}${n ? `<span class="count">${n}</span>` : ""}</a>`;

  const side = document.createElement("aside");
  side.className = "side";
  side.innerHTML = `
    <div class="brand"><img src="../../../public/img/logo.jpg" alt="" /><span>Panel</span></div>
    <div class="nav-title">Contenido</div>
    <nav class="nav">${items.map(link).join("")}</nav>
    <div class="nav-title">Configuración</div>
    <nav class="nav">${conf.map(link).join("")}</nav>
    <div class="user"><div class="avatar">AM</div><div><b>Administración</b><small>Editor · Evostem</small></div></div>`;
  document.body.prepend(side);

  const top = document.querySelector(".top");
  if (top) {
    top.innerHTML = `
      <div class="crumb">${S.crumb || ""}</div>
      <div class="search">⌕ Buscar en el contenido…</div>
      <div class="btn-site">↗ Ver sitio web</div>`;
  }
})();
