"""Motor de ejecución y verificación de ejercicios.

Se carga dentro de Pyodide (navegador) y también se usa localmente para
validar el contenido. No contiene soluciones: solo ejecuta tu código,
corre las pruebas y devuelve el resultado en JSON.
"""
import base64
import contextlib
import io
import json
import linecache
import os
import sys
import traceback

os.environ.setdefault("MPLBACKEND", "AGG")

ARCHIVO_USUARIO = "<tu_codigo>"


def _cerrar_figuras():
    if "matplotlib.pyplot" in sys.modules:
        sys.modules["matplotlib.pyplot"].close("all")


def _figuras():
    if "matplotlib.pyplot" not in sys.modules:
        return []
    plt = sys.modules["matplotlib.pyplot"]
    salida = []
    for num in plt.get_fignums()[:4]:
        buf = io.BytesIO()
        plt.figure(num).savefig(buf, format="png", dpi=80, bbox_inches="tight")
        salida.append(base64.b64encode(buf.getvalue()).decode())
    return salida


def _formatear_error(exc):
    """Muestra solo las líneas de TU código en el traceback."""
    if isinstance(exc, SyntaxError) and exc.filename == ARCHIVO_USUARIO:
        linea = (exc.text or "").rstrip()
        marca = " " * max((exc.offset or 1) - 1, 0) + "^"
        return f"SyntaxError en la línea {exc.lineno}: {exc.msg}\n    {linea}\n    {marca}"
    marcos = [m for m in traceback.extract_tb(exc.__traceback__) if m.filename == ARCHIVO_USUARIO]
    partes = []
    for m in marcos[-3:]:
        partes.append(f"  línea {m.lineno}, en {m.name}: {m.line or ''}")
    cabecera = "Traceback (solo tu código):\n" if partes else ""
    return cabecera + "\n".join(partes) + ("\n" if partes else "") + f"{type(exc).__name__}: {exc}"


def _tabla_sql(cursor, filas, limite=25):
    cols = [d[0] for d in (cursor.description or [])]
    if not cols:
        return "(la sentencia no devolvió filas)"
    datos = [[str(v) for v in f] for f in filas[:limite]]
    anchos = [max([len(c)] + [len(f[i]) for f in datos]) for i, c in enumerate(cols)]
    lineas = [" | ".join(c.ljust(anchos[i]) for i, c in enumerate(cols))]
    lineas.append("-+-".join("-" * a for a in anchos))
    lineas += [" | ".join(v.ljust(anchos[i]) for i, v in enumerate(f)) for f in datos]
    if len(filas) > limite:
        lineas.append(f"... ({len(filas)} filas en total)")
    else:
        lineas.append(f"({len(filas)} filas)")
    return "\n".join(lineas)


def ejecutar(codigo, preparacion="", pruebas=None, modo="run", tipo="python",
             ref_lineas=None, nivel="basico", etiquetas=None):
    """Ejecuta el código del usuario.

    modo='run'   -> solo ejecuta y muestra la salida.
    modo='check' -> ejecuta, corre las pruebas y, si todas pasan, da feedback.
    """
    pruebas = pruebas or []
    etiquetas = etiquetas or []
    res = {"stdout": "", "error": None, "pruebas": [], "figuras": [],
           "feedback": [], "ok": False, "lineas": 0}
    ns = {"__name__": "__main__"}
    salida = io.StringIO()
    _cerrar_figuras()
    try:
        with contextlib.redirect_stdout(salida), contextlib.redirect_stderr(salida):
            if preparacion:
                exec(preparacion, ns)
            if tipo == "sql":
                ns["consulta"] = codigo
                if modo == "run":
                    cur = ns["conn"].cursor()
                    sentencias = [s for s in codigo.split(";") if s.strip()]
                    if not sentencias:
                        print("(escribe una consulta)")
                    for s in sentencias:
                        cur.execute(s)
                        print(_tabla_sql(cur, cur.fetchall()))
            else:
                linecache.cache[ARCHIVO_USUARIO] = (len(codigo), None, codigo.splitlines(True), ARCHIVO_USUARIO)
                exec(compile(codigo, ARCHIVO_USUARIO, "exec"), ns)
    except Exception as exc:  # noqa: BLE001 - queremos mostrar cualquier error
        res["error"] = _formatear_error(exc)

    res["figuras"] = _figuras()

    if modo == "check" and res["error"] is None:
        todas = True
        for desc, cod in pruebas:
            local = dict(ns)
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    exec(cod, local)
                res["pruebas"].append({"desc": desc, "ok": True, "msg": ""})
            except AssertionError as exc:
                todas = False
                res["pruebas"].append({"desc": desc, "ok": False,
                                       "msg": str(exc) or "El resultado no coincide con lo esperado."})
            except Exception as exc:  # noqa: BLE001
                todas = False
                res["pruebas"].append({"desc": desc, "ok": False, "msg": _formatear_error(exc)})
        res["ok"] = todas and bool(pruebas)
        try:
            import feedback
            res["lineas"] = feedback.contar_lineas(codigo, tipo)
            if res["ok"]:
                res["feedback"] = feedback.analizar(codigo, tipo=tipo, ref_lineas=ref_lineas,
                                                    nivel=nivel, etiquetas=etiquetas)
        except Exception as exc:  # noqa: BLE001
            res["feedback"] = [{"tipo": "info", "msg": f"No se pudo generar feedback: {exc}"}]

    res["stdout"] = salida.getvalue()[-20000:]
    _cerrar_figuras()
    return json.dumps(res, ensure_ascii=False)
