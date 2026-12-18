"""Genera site/content/curso.js a partir de los módulos en contenido/.

Uso: python tools/build.py
"""
import importlib.util
import json
import pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORDEN = ["python", "numpy", "pandas", "sql", "visualizacion", "ingenieria", "bigdata", "estadistica", "sklearn", "deep"]


def cargar_modulos():
    mods = []
    for f in sorted((RAIZ / "contenido").glob("m*.py")):
        spec = importlib.util.spec_from_file_location(f.stem, f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mods.append(mod.MODULO)
    mods.sort(key=lambda m: ORDEN.index(m["id"]))
    return mods


def validar_estructura(mods):
    ids = set()
    for m in mods:
        for l in m["lecciones"]:
            assert l["nivel"] in ("basico", "intermedio", "avanzado"), l["id"]
            for x in [l] + l.get("ejercicios", []):
                assert x["id"] not in ids, f"id duplicado: {x['id']}"
                ids.add(x["id"])
            for e in l.get("ejercicios", []):
                for clave in ("titulo", "enunciado", "inicial", "pruebas", "pistas"):
                    assert e.get(clave), f"{e['id']} sin {clave}"
                if e.get("tipo", "python") == "python":
                    compile(e["inicial"], e["id"], "exec")
                for desc, cod in e["pruebas"]:
                    compile(cod, e["id"] + ":" + desc, "exec")


if __name__ == "__main__":
    mods = cargar_modulos()
    validar_estructura(mods)
    destino = RAIZ / "site" / "content" / "curso.js"
    destino.write_text("/* Generado por tools/build.py desde contenido/. No editar a mano. */\nwindow.CURSO.modulos = "
                       + json.dumps(mods, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    n = sum(len(l.get("ejercicios", [])) for m in mods for l in m["lecciones"])
    print(f"{len(mods)} módulos, {sum(len(m['lecciones']) for m in mods)} lecciones, {n} ejercicios -> {destino}")
