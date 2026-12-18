/* Estudio · aplicación principal (sin dependencias de build). */
(() => {
  "use strict";
  const C = window.CURSO;
  const REF = window.REF_LINEAS || {};
  const CLAVE = "estudio-progreso-v1";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  marked.setOptions({ gfm: true, breaks: false });
  const md = (t) => marked.parse(String(t || "").replace(/^\n+/, ""));

  /* ------------------------------------------------------------------ */
  /* Progreso                                                            */
  /* ------------------------------------------------------------------ */
  const P = Object.assign(
    { ruta: "datos", inicio: null, codigo: {}, hechos: {}, intentos: {}, pistas: {}, completadas: {}, leidas: {} },
    JSON.parse(localStorage.getItem(CLAVE) || "{}")
  );
  const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(P));
  if (!P.inicio) { P.inicio = new Date().toISOString().slice(0, 10); guardar(); }

  /* ------------------------------------------------------------------ */
  /* Índices del contenido                                               */
  /* ------------------------------------------------------------------ */
  const modPorId = Object.fromEntries(C.modulos.map((m) => [m.id, m]));
  const lecPorId = {};
  const ejPorId = {};
  C.modulos.forEach((m) => m.lecciones.forEach((l) => {
    l.modulo = m;
    lecPorId[l.id] = l;
    (l.ejercicios || []).forEach((e) => { e.leccion = l; ejPorId[e.id] = e; });
  }));
  const ordenNivel = { basico: 0, intermedio: 1, avanzado: 2 };

  function leccionesDeRuta(ruta) {
    const mods = C.rutas[ruta].modulos.map((id) => modPorId[id]).filter(Boolean);
    const lista = [];
    mods.forEach((m, im) => m.lecciones.forEach((l, il) => lista.push({ l, im, il })));
    lista.sort((a, b) => ordenNivel[a.l.nivel] - ordenNivel[b.l.nivel] || a.im - b.im || a.il - b.il);
    return lista.map((x) => x.l);
  }

  function estadoLeccion(l) {
    const ejs = l.ejercicios || [];
    if (P.completadas[l.id]) return "hecha";
    if (ejs.length && ejs.every((e) => P.hechos[e.id])) return "hecha";
    if (ejs.some((e) => P.hechos[e.id] || P.codigo[e.id]) || P.leidas[l.id]) return "en-curso";
    return "pendiente";
  }

  function siguientePendiente(ruta) {
    return leccionesDeRuta(ruta).find((l) => estadoLeccion(l) !== "hecha");
  }

  /* ------------------------------------------------------------------ */
  /* Python (Web Worker)                                                 */
  /* ------------------------------------------------------------------ */
  const indicador = $("#estado-python");
  let worker = null;
  let pendiente = null;
  let contador = 0;
  let temporizador = null;

  function crearWorker() {
    worker = new Worker("assets/worker.js", { type: "module" });
    indicador.textContent = "Python: cargando…";
    indicador.className = "estado-python cargando";
    worker.onmessage = (ev) => {
      const m = ev.data;
      if (m.tipo === "listo") { indicador.textContent = "Python listo"; indicador.className = "estado-python listo"; }
      else if (m.tipo === "estado") { indicador.textContent = m.texto; }
      else if (m.tipo === "ejecutando") {
        indicador.textContent = "Ejecutando…";
        clearTimeout(temporizador);
        temporizador = setTimeout(() => {
          worker.terminate(); worker = null;
          if (pendiente) pendiente.resolve({ error: "Tu código tardó más de 20 segundos. ¿Hay un bucle infinito? Se reinició Python.", pruebas: [], feedback: [], figuras: [], stdout: "" });
          pendiente = null;
          indicador.textContent = "Python: reiniciado"; indicador.className = "estado-python";
        }, 20000);
      } else if (m.tipo === "resultado") {
        clearTimeout(temporizador);
        indicador.textContent = "Python listo"; indicador.className = "estado-python listo";
        if (pendiente && pendiente.id === m.id) { pendiente.resolve(m.datos); pendiente = null; }
      }
    };
    worker.onerror = (e) => {
      indicador.textContent = "Python: error al cargar (¿sin internet?)";
      if (pendiente) { pendiente.resolve({ error: "No se pudo cargar Python en el navegador: " + (e.message || "revisa tu conexión"), pruebas: [], feedback: [], figuras: [], stdout: "" }); pendiente = null; }
    };
    worker.postMessage({ tipo: "precalentar" });
  }

  function ejecutarPython(datos) {
    if (!worker) crearWorker();
    return new Promise((resolve) => {
      const id = ++contador;
      pendiente = { id, resolve };
      worker.postMessage(Object.assign({ tipo: "ejecutar", id }, datos));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Cabecera y lateral                                                  */
  /* ------------------------------------------------------------------ */
  function pintarSelectorRuta() {
    $("#selector-ruta").innerHTML = Object.entries(C.rutas).map(([id, r]) =>
      `<button class="chip ${P.ruta === id ? "activo" : ""}" data-ruta="${id}">${r.icono} ${esc(r.nombre)}</button>`).join("");
    $("#selector-ruta").querySelectorAll("button").forEach((b) => b.onclick = () => {
      P.ruta = b.dataset.ruta; guardar(); render();
    });
  }

  function pintarLateral(actual) {
    const lecs = leccionesDeRuta(P.ruta);
    let html = "";
    C.niveles.forEach((n) => {
      const delNivel = lecs.filter((l) => l.nivel === n.id);
      if (!delNivel.length) return;
      const hechas = delNivel.filter((l) => estadoLeccion(l) === "hecha").length;
      html += `<div class="grupo-nivel"><h3>${n.nombre} <span class="mini">${hechas}/${delNivel.length}</span></h3>`;
      let modActual = null;
      delNivel.forEach((l) => {
        if (l.modulo !== modActual) { modActual = l.modulo; html += `<div class="mod-titulo">${l.modulo.icono} ${esc(l.modulo.titulo)}</div>`; }
        const est = estadoLeccion(l);
        html += `<a class="item-lec ${est} ${actual === l.id ? "actual" : ""}" href="#/leccion/${l.id}"><span class="punto"></span>${esc(l.titulo)}</a>`;
      });
      html += `</div>`;
    });
    $("#lateral").innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* Vistas                                                              */
  /* ------------------------------------------------------------------ */
  function semanaActual() {
    const ms = Date.now() - new Date(P.inicio + "T00:00:00").getTime();
    return Math.max(1, Math.floor(ms / (7 * 864e5)) + 1);
  }

  function vistaInicio() {
    const filas = Object.entries(C.rutas).map(([id, r]) => {
      const lecs = leccionesDeRuta(id);
      const hechas = lecs.filter((l) => estadoLeccion(l) === "hecha").length;
      const pct = Math.round((100 * hechas) / lecs.length);
      const sig = siguientePendiente(id);
      return `<div class="tarjeta ruta ${P.ruta === id ? "activa" : ""}">
        <h2>${r.icono} ${esc(r.nombre)}</h2>
        <p>${esc(r.descripcion)}</p>
        <div class="barra-progreso"><div style="width:${pct}%"></div></div>
        <p class="mini">${hechas} de ${lecs.length} lecciones · ${lecs.length} semanas a 2 h/semana</p>
        ${sig ? `<a class="btn primario" href="#/leccion/${sig.id}" data-ruta="${id}">Continuar: ${esc(sig.titulo)}</a>` : `<p>🎉 ¡Ruta completada!</p>`}
      </div>`;
    }).join("");
    const totalEj = Object.keys(ejPorId).length;
    const hechos = Object.keys(P.hechos).filter((k) => ejPorId[k]).length;
    $("#principal").innerHTML = `
      <section class="hero">
        <h1>Tu plataforma de repaso</h1>
        <p>Construida a partir de tus ${C.repos.length} repositorios. Cada lección tiene <b>concepto</b>, <b>ejemplo</b>, <b>recursos</b> y <b>práctica verificada</b>.
        Al resolver un ejercicio recibes feedback para escribirlo mejor.</p>
        <div class="regla">🔒 <b>Regla de oro:</b> aquí nunca vas a ver la solución. Solo pistas graduales, conceptos y enlaces a la documentación oficial, papers y guías.</div>
      </section>
      <div class="rejilla-2">${filas}</div>
      <div class="tarjeta">
        <h2>Resumen</h2>
        <p>Ejercicios resueltos: <b>${hechos}</b> de ${totalEj} · Semana ${semanaActual()} desde que empezaste (${esc(P.inicio)}).</p>
        <p class="mini">Tu progreso y tu código se guardan en este navegador. Usa <b>Exportar</b> de vez en cuando para tener una copia (y para pasarlo a otro computador con <b>Importar</b>).</p>
        <h3>Cómo usar cada lección (≈2 horas)</h3>
        <ol>
          <li><b>Concepto</b> (20–30 min): lee y abre al menos un recurso.</li>
          <li><b>Ejemplo</b> (10 min): ejecútalo, cámbialo, rómpelo. El ejemplo usa la librería en otro contexto, no resuelve el ejercicio.</li>
          <li><b>Práctica</b> (60–80 min): escribe tu solución, <i>Ejecutar</i> para probar y <i>Verificar</i> para correr las pruebas.</li>
          <li><b>Feedback</b>: cuando pasen las pruebas, mejora tu código con las sugerencias y vuelve a verificar.</li>
        </ol>
      </div>`;
    $("#principal").querySelectorAll("a[data-ruta]").forEach((a) => a.addEventListener("click", () => { P.ruta = a.dataset.ruta; guardar(); }));
  }

  function vistaPlan() {
    const lecs = leccionesDeRuta(P.ruta);
    const r = C.rutas[P.ruta];
    const inicio = new Date(P.inicio + "T00:00:00");
    const sem = semanaActual();
    const filas = lecs.map((l, i) => {
      const f = new Date(inicio.getTime() + i * 7 * 864e5);
      const est = estadoLeccion(l);
      const tipo = l.notebook ? "📓 Notebook" : l.java ? "☕ Java + JUnit" : `${(l.ejercicios || []).length} ejercicios`;
      return `<tr class="${est} ${i + 1 === sem ? "hoy" : ""}">
        <td>${i + 1}</td><td>${f.toLocaleDateString("es-CO", { day: "2-digit", month: "short" })}</td>
        <td><a href="#/leccion/${l.id}">${esc(l.titulo)}</a></td>
        <td>${l.modulo.icono} ${esc(l.modulo.titulo)}</td>
        <td><span class="nivel ${l.nivel}">${esc(C.niveles.find((n) => n.id === l.nivel).nombre)}</span></td>
        <td>${tipo}</td><td class="estado">${est === "hecha" ? "✅" : est === "en-curso" ? "🟡" : "⬜"}</td></tr>`;
    }).join("");
    const meses = Math.ceil(lecs.length / 4.3);
    $("#principal").innerHTML = `
      <h1>Plan de estudio · ${r.icono} ${esc(r.nombre)}</h1>
      <p>${lecs.length} lecciones, una por semana a <b>2 horas por semana</b> (≈${meses} meses). Avanza de Básico a Avanzado: primero todo lo básico de cada librería, luego lo intermedio y al final lo avanzado, para que cada tema se apoye en el anterior.</p>
      <p>Fecha de inicio: <input type="date" id="inp-inicio" value="${esc(P.inicio)}"> · Estás en la semana <b>${sem}</b>. Si te atrasas no pasa nada: el plan es una guía, lo importante es el orden.</p>
      <table class="tabla-plan"><thead><tr><th>Sem.</th><th>Fecha</th><th>Lección</th><th>Módulo</th><th>Nivel</th><th>Práctica</th><th></th></tr></thead><tbody>${filas}</tbody></table>`;
    $("#inp-inicio").onchange = (e) => { P.inicio = e.target.value; guardar(); vistaPlan(); };
  }

  function vistaRepos() {
    const relacion = {};
    C.modulos.forEach((m) => m.lecciones.forEach((l) => (l.repos || []).forEach((r) => (relacion[r] = relacion[r] || []).push(l))));
    const tarjeta = (r) => `<div class="tarjeta repo">
      <h3><a href="https://github.com/JuanHoyos329/${esc(r.nombre)}" target="_blank" rel="noopener">${esc(r.nombre)}</a></h3>
      <p class="mini">${esc(r.tec)}</p>
      ${(relacion[r.nombre] || []).length ? `<p>Lecciones que repasan lo que usaste aquí:</p><ul>${relacion[r.nombre].map((l) => `<li><a href="#/leccion/${l.id}">${esc(l.titulo)}</a> <span class="nivel ${l.nivel}">${l.nivel}</span></li>`).join("")}</ul>` : ""}
    </div>`;
    $("#principal").innerHTML = `<h1>Tus repositorios por categoría</h1>
      <p>Así clasifiqué tu código. Cada repo enlaza a las lecciones donde se repasa lo que usaste.</p>
      <h2>🛠️ Ingeniería de datos</h2><div class="rejilla-3">${C.repos.filter((r) => r.cat === "datos").map(tarjeta).join("")}</div>
      <h2>🧠 Inteligencia artificial y estadística</h2><div class="rejilla-3">${C.repos.filter((r) => r.cat === "ia").map(tarjeta).join("")}</div>`;
  }

  /* ---------------------------- Lección ------------------------------ */
  let editor = null;
  let ejActual = null;
  let pestanaActual = "concepto";

  function vistaLeccion(id, pestana) {
    const l = lecPorId[id];
    if (!l) { location.hash = "#/"; return; }
    if (!C.rutas[P.ruta].modulos.includes(l.modulo.id)) {
      const otra = Object.keys(C.rutas).find((r) => C.rutas[r].modulos.includes(l.modulo.id));
      if (otra) { P.ruta = otra; guardar(); pintarSelectorRuta(); }
    }
    pintarLateral(id);
    pestanaActual = pestana || pestanaActual || "concepto";
    const lecs = leccionesDeRuta(P.ruta);
    const idx = lecs.indexOf(l);
    const ant = lecs[idx - 1], sig = lecs[idx + 1];
    const nivelNombre = C.niveles.find((n) => n.id === l.nivel).nombre;
    const tienePractica = (l.ejercicios || []).length || l.notebook || l.java;
    $("#principal").innerHTML = `
      <div class="cabecera-lec">
        <div class="migas">${l.modulo.icono} ${esc(l.modulo.titulo)} · <span class="nivel ${l.nivel}">${nivelNombre}</span> · Semana ${idx + 1} de tu ruta</div>
        <h1>${esc(l.titulo)}</h1>
        ${(l.repos || []).length ? `<div class="mini">Lo usaste en: ${l.repos.map((r) => `<a href="https://github.com/JuanHoyos329/${esc(r)}" target="_blank" rel="noopener">${esc(r)}</a>`).join(", ")}</div>` : ""}
      </div>
      <div class="pestanas">
        ${["concepto", "ejemplo", "recursos", "practica"].map((p) => `<button data-p="${p}" class="${pestanaActual === p ? "activa" : ""}">${{ concepto: "📖 Concepto", ejemplo: "🧪 Ejemplo", recursos: "🔗 Recursos", practica: "✍️ Práctica" }[p]}</button>`).join("")}
      </div>
      <div id="contenido-pestana"></div>
      <div class="nav-lec">
        ${ant ? `<a href="#/leccion/${ant.id}">← ${esc(ant.titulo)}</a>` : "<span></span>"}
        ${sig ? `<a href="#/leccion/${sig.id}">${esc(sig.titulo)} →</a>` : "<span></span>"}
      </div>`;
    $("#principal").querySelectorAll(".pestanas button").forEach((b) => b.onclick = () => {
      pestanaActual = b.dataset.p;
      $("#principal").querySelectorAll(".pestanas button").forEach((x) => x.classList.toggle("activa", x === b));
      pintarPestana(l);
    });
    if (!tienePractica && pestanaActual === "practica") pestanaActual = "concepto";
    pintarPestana(l);
    window.scrollTo(0, 0);
  }

  function resaltar(el) { el.querySelectorAll("pre code").forEach((b) => hljs.highlightElement(b)); }

  function pintarPestana(l) {
    const cont = $("#contenido-pestana");
    editor = null;
    if (pestanaActual === "concepto") {
      cont.innerHTML = `<article class="texto">${md(l.concepto)}</article>
        <label class="marca-leida"><input type="checkbox" id="chk-leida" ${P.leidas[l.id] ? "checked" : ""}> Ya leí el concepto</label>`;
      $("#chk-leida").onchange = (e) => { P.leidas[l.id] = e.target.checked; guardar(); pintarLateral(l.id); };
      resaltar(cont);
    } else if (pestanaActual === "ejemplo") {
      cont.innerHTML = `<article class="texto">${md(l.ejemploTexto || "Ejecuta el ejemplo, cambia valores y observa qué pasa. Ojo: muestra la herramienta en **otro contexto**; no es la solución de la práctica.")}</article>
        <div class="editor-caja"><textarea id="ed-ejemplo"></textarea></div>
        <div class="botonera">${l.ejemploTipo === "texto" ? "" : `<button class="btn primario" id="btn-ej-run">▶ Ejecutar ejemplo</button>`}</div>
        <div id="salida-ejemplo"></div>`;
      const ed = CodeMirror.fromTextArea($("#ed-ejemplo"), { mode: l.ejemploLenguaje || "python", theme: "material-darker", lineNumbers: true, readOnly: l.ejemploTipo === "texto" ? "nocursor" : false, viewportMargin: Infinity });
      ed.setValue((l.ejemplo || "").replace(/^\n/, ""));
      const btn = $("#btn-ej-run");
      if (btn) btn.onclick = async () => {
        btn.disabled = true;
        const r = await ejecutarPython({ codigo: ed.getValue(), modo: "run", tipoEj: "python" });
        btn.disabled = false;
        pintarSalida($("#salida-ejemplo"), r, false);
      };
      resaltar(cont);
    } else if (pestanaActual === "recursos") {
      cont.innerHTML = `<article class="texto"><p>Lee de las fuentes originales. Están ordenadas de lo más práctico a lo más profundo.</p>
        <ul class="recursos">${(l.recursos || []).map(([t, u, tipo]) => `<li><span class="tipo-rec">${esc(tipo || iconoRecurso(u))}</span> <a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></article>`;
    } else {
      pintarPractica(l, cont);
    }
  }

  function iconoRecurso(u) {
    if (/arxiv|doi|jmlr|nature\.com|research\.google|usenix|jstatsoft/.test(u)) return "📄 Paper";
    if (/github\.com/.test(u)) return "💻 Repo";
    if (/youtube/.test(u)) return "🎬 Video";
    if (/kaggle|realpython|geeksforgeeks|w3schools|sqlbolt|mode\.com|datacamp/.test(u)) return "🧭 Guía";
    return "📚 Docs";
  }

  /* --------------------------- Práctica ------------------------------ */
  const URL_REPO = "https://github.com/JuanHoyos329/estudio";
  function pintarPractica(l, cont) {
    if (l.notebook) {
      const ruta = "site/" + l.notebook;
      cont.innerHTML = `<article class="texto">${md(l.practicaTexto || "")}
        <div class="tarjeta">
          <h3>📓 Práctica en notebook</h3>
          <p>Esta práctica necesita librerías que no corren en el navegador. El notebook trae concepto, celdas para tu código (<code>raise NotImplementedError</code>) y una celda de <b>pruebas</b> y <b>feedback</b> al final de cada ejercicio.</p>
          <p><a class="btn primario" target="_blank" rel="noopener" href="https://colab.research.google.com/github/JuanHoyos329/estudio/blob/main/${ruta}">Abrir en Google Colab</a>
          <a class="btn" href="${l.notebook}" download>Descargar .ipynb</a></p>
          <p class="mini">Como el repo es privado, Colab te pedirá autorizar GitHub la primera vez (marca "Include private repos"). En Colab activa GPU solo si el notebook lo pide.</p>
          <label class="marca-leida"><input type="checkbox" id="chk-nb" ${P.completadas[l.id] ? "checked" : ""}> Todas las pruebas del notebook pasaron</label>
        </div></article>`;
      $("#chk-nb").onchange = (e) => { P.completadas[l.id] = e.target.checked; guardar(); pintarLateral(l.id); };
      resaltar(cont);
      if (!(l.ejercicios || []).length) return;
      cont.insertAdjacentHTML("beforeend", `<h3>Calentamiento en el navegador</h3>`);
    }
    if (l.java) {
      cont.innerHTML = `<article class="texto">${md(l.practicaTexto || "")}
        <div class="tarjeta"><h3>☕ Práctica en Java</h3>
        <p>Los ejercicios están en la carpeta <code>java/</code> del repo. Cada clase tiene métodos que lanzan <code>UnsupportedOperationException</code>: reemplázalos con tu implementación.</p>
        <ol><li>Clona el repo y abre <code>java/</code> en tu IDE (IntelliJ o VS Code con Extension Pack for Java).</li>
        <li>Corre <code>mvn test</code> en tu computador, o haz <i>push</i>: GitHub Actions corre las pruebas JUnit y te muestra cuáles pasan.</li></ol>
        <p><a class="btn" target="_blank" rel="noopener" href="${URL_REPO}/tree/main/java">Ver carpeta java/</a>
        <a class="btn" target="_blank" rel="noopener" href="${URL_REPO}/actions/workflows/java.yml">Ver resultados en Actions</a></p>
        <label class="marca-leida"><input type="checkbox" id="chk-java" ${P.completadas[l.id] ? "checked" : ""}> Todas las pruebas JUnit pasaron</label></div></article>`;
      $("#chk-java").onchange = (e) => { P.completadas[l.id] = e.target.checked; guardar(); pintarLateral(l.id); };
      if (!(l.ejercicios || []).length) return;
      cont.insertAdjacentHTML("beforeend", `<h3>Calentamiento en Python (navegador)</h3>`);
    }
    const ejs = l.ejercicios || [];
    if (!ejActual || ejActual.leccion !== l) ejActual = ejs.find((e) => !P.hechos[e.id]) || ejs[0];
    const lista = ejs.map((e, i) => `<button class="ej-chip ${P.hechos[e.id] ? "hecho" : ""} ${e === ejActual ? "activo" : ""}" data-id="${e.id}">${P.hechos[e.id] ? "✅" : i + 1 + "."} ${esc(e.titulo)}</button>`).join("");
    cont.insertAdjacentHTML("beforeend", `<div class="ej-lista">${lista}</div><div id="ej-zona"></div>`);
    cont.querySelectorAll(".ej-chip").forEach((b) => b.onclick = () => { ejActual = ejPorId[b.dataset.id]; pintarPestana(l); });
    pintarEjercicio(ejActual, $("#ej-zona"));
  }

  function pintarEjercicio(e, zona) {
    const pistasVistas = P.pistas[e.id] || 0;
    const sql = e.tipo === "sql";
    zona.innerHTML = `
      <div class="ejercicio">
        <article class="texto enunciado">${md(e.enunciado)}</article>
        ${(e.pruebas || []).length ? `<details class="casos"><summary>Qué se va a verificar (${e.pruebas.length} pruebas)</summary><ul>${e.pruebas.map((p) => `<li>${esc(p[0])}</li>`).join("")}</ul></details>` : ""}
        <div class="editor-caja"><textarea id="ed-ej"></textarea></div>
        <div class="botonera">
          <button class="btn" id="btn-run" title="Ctrl+Enter">▶ Ejecutar</button>
          <button class="btn primario" id="btn-check" title="Shift+Enter">✓ Verificar</button>
          <button class="btn" id="btn-pista">💡 Pista (${pistasVistas}/${(e.pistas || []).length})</button>
          <button class="btn peligro" id="btn-reset">↺ Reiniciar</button>
          <span class="mini">${P.intentos[e.id] ? `Intentos: ${P.intentos[e.id]}` : ""}</span>
        </div>
        <div id="pistas">${(e.pistas || []).slice(0, pistasVistas).map((p, i) => `<div class="pista"><b>Pista ${i + 1}:</b> ${md(p)}</div>`).join("")}</div>
        <div id="salida"></div>
      </div>`;
    editor = CodeMirror.fromTextArea($("#ed-ej"), {
      mode: sql ? "text/x-sqlite" : "python", theme: "material-darker", lineNumbers: true, indentUnit: 4,
      matchBrackets: true, autoCloseBrackets: true, viewportMargin: Infinity,
      extraKeys: {
        Tab: (cm) => cm.somethingSelected() ? cm.indentSelection("add") : cm.replaceSelection("    ", "end"),
        "Shift-Tab": (cm) => cm.indentSelection("subtract"),
        "Ctrl-Enter": () => correr("run"), "Cmd-Enter": () => correr("run"),
        "Shift-Enter": () => correr("check"),
        "Ctrl-/": "toggleComment", "Cmd-/": "toggleComment",
      },
    });
    editor.setValue(P.codigo[e.id] ?? (e.inicial || "").replace(/^\n/, ""));
    let t = null;
    editor.on("change", () => { clearTimeout(t); t = setTimeout(() => { P.codigo[e.id] = editor.getValue(); guardar(); }, 400); });
    $("#btn-run").onclick = () => correr("run");
    $("#btn-check").onclick = () => correr("check");
    $("#btn-pista").onclick = () => {
      const total = (e.pistas || []).length;
      if ((P.pistas[e.id] || 0) >= total) return;
      P.pistas[e.id] = (P.pistas[e.id] || 0) + 1; guardar();
      P.codigo[e.id] = editor.getValue();
      pintarEjercicio(e, zona);
    };
    $("#btn-reset").onclick = () => {
      const b = $("#btn-reset");
      if (b.dataset.confirmar) { delete P.codigo[e.id]; guardar(); pintarEjercicio(e, zona); }
      else { b.dataset.confirmar = "1"; b.textContent = "¿Seguro? clic otra vez"; setTimeout(() => { if (b.isConnected) { delete b.dataset.confirmar; b.textContent = "↺ Reiniciar"; } }, 3000); }
    };
    resaltar(zona);

    async function correr(modo) {
      const codigo = editor.getValue();
      P.codigo[e.id] = codigo; guardar();
      const salida = $("#salida");
      salida.innerHTML = `<div class="cargando">${worker ? "Ejecutando…" : "Cargando Python en tu navegador (la primera vez tarda unos segundos)…"}</div>`;
      $("#btn-run").disabled = $("#btn-check").disabled = true;
      const r = await ejecutarPython({ codigo, preparacion: e.preparacion || "", pruebas: modo === "check" ? e.pruebas : [], modo, tipoEj: e.tipo || "python", refLineas: REF[e.id], nivel: e.leccion.nivel, etiquetas: e.etiquetas || [] });
      if (!$("#btn-run")) return;
      $("#btn-run").disabled = $("#btn-check").disabled = false;
      if (modo === "check") {
        P.intentos[e.id] = (P.intentos[e.id] || 0) + 1;
        if (r.ok && !P.hechos[e.id]) { P.hechos[e.id] = { fecha: new Date().toISOString(), intentos: P.intentos[e.id] }; }
        guardar();
        pintarLateral(e.leccion.id);
        document.querySelectorAll(".ej-chip").forEach((b) => { if (b.dataset.id === e.id && r.ok) { b.classList.add("hecho"); b.firstChild.textContent = "✅ "; } });
      }
      pintarSalida(salida, r, modo === "check", e);
    }
  }

  function pintarSalida(el, r, verificacion, e) {
    let h = "";
    if (verificacion && r.pruebas && r.pruebas.length) {
      const ok = r.pruebas.filter((p) => p.ok).length;
      h += `<div class="resultado ${r.ok ? "bien" : "mal"}">${r.ok ? "🎉 ¡Todas las pruebas pasaron!" : `❌ Pasaron ${ok} de ${r.pruebas.length} pruebas`}</div>`;
      h += `<ul class="pruebas">${r.pruebas.map((p) => `<li class="${p.ok ? "ok" : "ko"}">${p.ok ? "✔" : "✘"} ${esc(p.desc)}${p.msg ? `<pre>${esc(p.msg)}</pre>` : ""}</li>`).join("")}</ul>`;
    }
    if (r.error) h += `<div class="resultado mal">Error</div><pre class="consola error">${esc(r.error)}</pre>`;
    if (r.stdout) h += `<div class="etiqueta">Salida</div><pre class="consola">${esc(r.stdout)}</pre>`;
    (r.figuras || []).forEach((f) => { h += `<img class="figura" alt="figura" src="data:image/png;base64,${f}">`; });
    if (verificacion && r.ok) {
      const fb = r.feedback || [];
      const etiquetas = { mejora: "🔧 Mejora", estilo: "🎨 Estilo", info: "ℹ️ Nota", logro: "🏆 Bien" };
      h += `<div class="feedback"><h3>Feedback para mejorar tu código</h3>`;
      h += fb.length ? `<ul>${fb.map((f) => `<li class="fb-${f.tipo}"><b>${etiquetas[f.tipo] || f.tipo}:</b> ${esc(f.msg)}</li>`).join("")}</ul>` : `<p>No encontré nada que mejorar automáticamente. 👌</p>`;
      if (e && (e.consejos || []).length) h += `<h4>Para ir más allá</h4><ul>${e.consejos.map((c) => `<li>${md(c)}</li>`).join("")}</ul>`;
      h += `<p class="mini">El feedback se basa en análisis automático: tómalo como sugerencias, no como reglas absolutas.</p></div>`;
    }
    if (!h) h = `<pre class="consola">(sin salida)</pre>`;
    el.innerHTML = h;
  }

  /* ------------------------------------------------------------------ */
  /* Exportar / importar                                                 */
  /* ------------------------------------------------------------------ */
  $("#btn-exportar").onclick = () => {
    const blob = new Blob([JSON.stringify(P, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `estudio-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  $("#inp-importar").onchange = async (ev) => {
    const f = ev.target.files[0];
    if (!f) return;
    try {
      const datos = JSON.parse(await f.text());
      Object.assign(P, datos); guardar(); render();
      $("#estado-python").textContent = "Progreso importado ✔";
    } catch { $("#estado-python").textContent = "Archivo inválido"; }
  };

  /* ------------------------------------------------------------------ */
  /* Router                                                              */
  /* ------------------------------------------------------------------ */
  function render() {
    pintarSelectorRuta();
    const [, vista, id, pest] = (location.hash || "#/").split("/");
    if (vista === "leccion" && id) return vistaLeccion(id, pest);
    pintarLateral(null);
    if (vista === "plan") return vistaPlan();
    if (vista === "repos") return vistaRepos();
    vistaInicio();
  }
  window.addEventListener("hashchange", () => { ejActual = null; pestanaActual = "concepto"; render(); });
  render();
})();
