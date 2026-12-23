(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const panel = $("#panel");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const movil = matchMedia("(max-width: 800px)");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const TIPOS = {
    comida:  ["Comida",  '<path d="M3 11h18a9 9 0 0 1-6 8.500V21H9v-1.500A9 9 0 0 1 3 11zM7.500 3v5M12 2v6M16.500 3v5"/>'],
    templo:  ["Templo",  '<path d="M12 1v6M9.500 3.500h5M5 21V12l7-5 7 5v9zM10 21v-5h4v5"/>'],
    cultura: ["Cultura", '<path d="M3 21h18M4 9h16L12 3zM6 9v9M12 9v9M18 9v9M4 18h16"/>'],
    plaza:   ["Plaza",   '<path d="M12 2v2M3 10c2-4 6-6 9-6s7 2 9 6zM6 10v8M18 10v8M12 10v8M3 21v-3h18v3"/>'],
    utopia:  ["Utopía, centro comunitario", '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'],
    deporte: ["Deportivo", '<circle cx="12" cy="12" r="9"/><path d="M12 7l5 3.600-2 5.900H9l-2-5.900zM12 3v4M17 10.600l4-1M15 16.500l2 3.500M9 16.500L7 20M7 10.600l-4-1"/>'],
  };
  const picto = t => `<span class="picto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${TIPOS[t][1]}</svg></span>`;

  /* ── Mapa ── */
  const mapa = L.map("mapa", { zoomControl: false, scrollWheelZoom: true, zoomSnap: .25 });
  L.control.zoom({ position: "topright", zoomInTitle: "Acercar", zoomOutTitle: "Alejar" }).addTo(mapa);
  mapa.attributionControl.setPrefix(false);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>',
  }).addTo(mapa);

  LINEAS.forEach(l => {
    const pts = l.estaciones.map(e => [e[1], e[2]]);
    L.polyline(pts, { color: l.color, weight: 5, opacity: .85, interactive: false }).addTo(mapa);
    l.estaciones.forEach(e => L.circleMarker([e[1], e[2]], { radius: 4.5, color: l.color, weight: 2.5, fillColor: "#fff", fillOpacity: 1 })
      .bindTooltip(`${esc(e[0])}, ${esc(l.nombre)}`).addTo(mapa));
  });
  const leyenda = L.control({ position: "bottomleft" });
  leyenda.onAdd = () => {
    const d = L.DomUtil.create("div", "leyenda");
    d.innerHTML = LINEAS.map(l => `<div><i style="background:${l.color}"></i>${esc(l.nombre)}</div>`).join("");
    return d;
  };
  leyenda.addTo(mapa);

  const capa = L.layerGroup().addTo(mapa);
  let pines = [], actual = null;

  // Separa en pantalla los pines que caen casi en el mismo punto.
  function separar() {
    if (!pines.length) return;
    const p = pines.map((m, i) => mapa.latLngToLayerPoint(m.real).add([i * .01, i * .013]));
    const min = 40;
    for (let k = 0; k < 80; k++) for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const v = p[j].subtract(p[i]), d = Math.hypot(v.x, v.y) || .01;
      if (d < min) { const e = v.multiplyBy((min - d) / d / 2); p[j] = p[j].add(e); p[i] = p[i].subtract(e); }
    }
    pines.forEach((m, i) => m.setLatLng(mapa.layerPointToLatLng(p[i])));
  }
  mapa.on("zoomend", separar);

  function encuadrar(pts, op) {
    const b = L.latLngBounds(pts);
    quieto || !mapa._loaded ? mapa.fitBounds(b, { ...op, animate: false }) : mapa.flyToBounds(b, { ...op, duration: .9 });
  }

  /* ── Vistas ── */
  function portada() {
    actual = null; pines = []; capa.clearLayers();
    panel.style.removeProperty("--color"); panel.style.removeProperty("--tinta");
    panel.innerHTML = `<div class="portada"><div class="intro">
        <p class="marca">${esc(NEGOCIO.nombre)}</p>
        <h1>Iztapalapa se recorre con hambre</h1>
        <p>Elige un recorrido, mira sus paradas en el mapa y aparta tu fecha.</p></div>
      ${TOURS.map(t => `<button class="barda" data-tour="${t.id}" style="--c:${t.color};--t:${t.tinta}"><b>${esc(t.nombre)}</b><span>${esc(t.gancho)}</span></button>`).join("")}</div>`;
    TOURS.forEach(t => {
      L.marker(t.rotulo, { title: t.nombre, alt: `Ver recorrido ${t.nombre}`, icon: L.divIcon({ className: "rotulo", iconSize: null, html: `<span style="--c:${t.color};--t:${t.tinta}">${esc(t.nombre)}</span>` }) })
        .on("click", () => location.hash = t.id).addTo(capa);
    });
    encuadrar(TOURS.flatMap(t => t.paradas.map(p => p.pos)), { padding: movil.matches ? [30, 30] : [70, 70] });
  }

  function detalle(t) {
    actual = t; capa.clearLayers();
    panel.style.setProperty("--color", t.color); panel.style.setProperty("--tinta", t.tinta);
    const hoy = new Date(); hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
    const dato = (k, v) => `<dt>${k}</dt><dd>${esc(v || "Por confirmar")}</dd>`;
    panel.innerHTML = `<div class="detalle">
      <button class="volver">Ver los ${TOURS.length} recorridos</button>
      <h2>${esc(t.nombre)}</h2><p class="gancho">${esc(t.gancho)}</p>
      <dl class="datos">${dato("Inicio", t.inicio)}${dato("Precio", t.precio)}${dato("Duración", t.duracion)}${t.incluye ? dato("Incluye", t.incluye) : ""}</dl>
      <h3>${t.paradas.length} paradas</h3>
      <ol class="paradas">${t.paradas.map((p, i) => `<li class="${p.tipo}"><button data-i="${i}">${picto(p.tipo)}<span><span class="n">${esc(p.nombre)}</span><small>${esc(p.nota || TIPOS[p.tipo][0])}</small></span></button></li>`).join("")}</ol>
      <form class="reserva"><h3>Aparta tu fecha</h3><div class="campos">
        <label>Fecha<input type="date" name="fecha" required min="${hoy.toISOString().slice(0, 10)}"></label>
        <label>Personas<select name="personas">${Array.from({ length: NEGOCIO.maxPersonas }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></label></div>
        <button class="accion">${NEGOCIO.whatsapp ? "Pedir lugar por WhatsApp" : "Copiar solicitud"}</button>
        <p class="aviso" role="status">${NEGOCIO.whatsapp ? "Se abre WhatsApp con tu solicitud escrita. Tu lugar queda apartado cuando te confirmemos." : "Falta configurar el WhatsApp del negocio."}</p>
      </form>
      <div class="fija"><button class="accion" data-ir>Elegir fecha</button></div></div>`;

    L.polyline(t.paradas.map(p => p.pos), { color: "#1A1446", weight: 3, dashArray: "2 8", interactive: false }).addTo(capa);
    pines = t.paradas.map((p, i) => {
      const n = p.tipo === "comida" ? 42 : 34;
      const m = L.marker(p.pos, { alt: p.nombre, zIndexOffset: p.tipo === "comida" ? 500 : 0,
        icon: L.divIcon({ className: `pin es-${p.tipo}`, iconSize: [n, n], html: `<div style="--color:${t.color};--tinta:${t.tinta};height:100%">${picto(p.tipo)}</div>` }) })
        .bindTooltip(esc(p.nombre), { direction: "top", offset: [0, -n / 2] }).on("click", () => parada(i, true)).addTo(capa);
      m.real = L.latLng(p.pos); return m;
    });
    encuadrar(t.paradas.map(p => p.pos), { padding: movil.matches ? [36, 36] : [90, 90], maxZoom: 16 });
    separar();

    const fija = $(".fija", panel);
    new IntersectionObserver(([e]) => fija.classList.toggle("oculta", e.isIntersecting), { threshold: .25 }).observe($(".reserva", panel));
    $(".reserva", panel).addEventListener("submit", reservar);
  }

  function parada(i, desdeMapa) {
    panel.querySelectorAll(".paradas li").forEach((li, k) => li.classList.toggle("activa", k === i));
    pines.forEach((m, k) => { m.getElement().classList.toggle("activa", k === i); m.closeTooltip(); });
    if (desdeMapa) $(`.paradas li:nth-child(${i + 1})`, panel).scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
    else mapa.setView(pines[i].real, 16.5, { animate: !quieto });
    pines[i].openTooltip();
  }

  async function reservar(ev) {
    ev.preventDefault();
    const f = new FormData(ev.target), n = +f.get("personas");
    const fecha = new Date(f.get("fecha") + "T12:00").toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const msg = `Hola, quiero apartar el recorrido ${actual.nombre} para ${n} ${n === 1 ? "persona" : "personas"} el ${fecha}. ¿Hay lugar?`;
    if (NEGOCIO.whatsapp) return void window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    const aviso = $(".aviso", ev.target);
    try { await navigator.clipboard.writeText(msg); aviso.textContent = `Solicitud copiada:\n${msg}`; }
    catch { aviso.textContent = `Copia este texto:\n${msg}`; }
  }

  panel.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tour) location.hash = b.dataset.tour;
    else if (b.dataset.i) parada(+b.dataset.i);
    else if (b.matches(".volver")) location.hash = "";
    else if ("ir" in b.dataset) $(".reserva", panel).scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "end" });
  });

  function ruta(ev) {
    const t = TOURS.find(x => "#" + x.id === location.hash);
    t ? detalle(t) : portada();
    panel.scrollTop = 0;
    if (ev) { scrollTo(0, 0); panel.focus({ preventScroll: true }); }
  }
  addEventListener("hashchange", ruta);
  ruta();
})();
