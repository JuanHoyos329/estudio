/* Web Worker (módulo): ejecuta Python con Pyodide sin congelar la página. */
const PYODIDE_VERSION = "314.0.8";
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodide = null;
let listo = null;

async function iniciar() {
  const { loadPyodide } = await import(PYODIDE_URL + "pyodide.mjs");
  pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
  const base = new URL("../py/", self.location.href);
  for (const nombre of ["harness.py", "feedback.py"]) {
    const txt = await (await fetch(new URL(nombre, base) + "?v=" + Date.now())).text();
    pyodide.FS.writeFile("/home/pyodide/" + nombre, txt);
  }
  await pyodide.runPythonAsync("import sys; sys.path.insert(0, '/home/pyodide'); import harness, feedback");
  postMessage({ tipo: "listo" });
}

self.onmessage = async (ev) => {
  const m = ev.data;
  try {
    if (!listo) listo = iniciar();
    await listo;
    if (m.tipo === "precalentar") return;
    const todo = [m.codigo, m.preparacion || "", ...(m.pruebas || []).map((p) => p[1])].join("\n");
    if (m.tipoEj !== "sql") {
      postMessage({ tipo: "estado", texto: "Cargando librerías…" });
      await pyodide.loadPackagesFromImports(todo);
    } else if (/\bpandas\b|\bpd\./.test(todo)) {
      await pyodide.loadPackage("pandas");
    }
    postMessage({ tipo: "ejecutando" });
    const fn = pyodide.globals.get("harness").ejecutar;
    const r = fn.callKwargs({
      codigo: m.codigo,
      preparacion: m.preparacion || "",
      pruebas: pyodide.toPy(m.pruebas || []),
      modo: m.modo,
      tipo: m.tipoEj || "python",
      ref_lineas: m.refLineas || null,
      nivel: m.nivel || "basico",
      etiquetas: pyodide.toPy(m.etiquetas || []),
    });
    fn.destroy();
    postMessage({ tipo: "resultado", id: m.id, datos: JSON.parse(r) });
  } catch (e) {
    postMessage({ tipo: "resultado", id: m.id, datos: { error: "Error interno del entorno: " + e.message, pruebas: [], feedback: [], figuras: [], stdout: "" } });
  }
};
