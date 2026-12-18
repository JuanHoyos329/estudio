"""Feedback de estilo para soluciones que ya pasaron las pruebas.

Las reglas nunca escriben código por ti: señalan qué parte se puede mejorar
y qué concepto o palabra clave investigar.
"""
import ast
import re

NOMBRES_CORTOS_OK = {"i", "j", "k", "n", "m", "x", "y", "z", "_", "df", "f", "e", "a", "b", "s", "t", "v", "w", "X", "p", "q", "r", "c", "d"}


def contar_lineas(codigo, tipo="python"):
    total = 0
    en_docstring = False
    for linea in codigo.splitlines():
        s = linea.strip()
        if not s:
            continue
        if tipo == "sql":
            if not s.startswith("--"):
                total += 1
            continue
        if s.startswith("#"):
            continue
        if s.startswith(('"""', "'''")):
            comillas = s[:3]
            if not (len(s) >= 6 and s.endswith(comillas)):
                en_docstring = not en_docstring
            continue
        if en_docstring:
            continue
        total += 1
    return total


def _msg(lista, tipo, texto):
    if not any(m["msg"] == texto for m in lista):
        lista.append({"tipo": tipo, "msg": texto})


def _es_constante(nodo, valores):
    return isinstance(nodo, ast.Constant) and any(nodo.value is v for v in valores)


def _analizar_sql(codigo, ref_lineas, out):
    texto = re.sub(r"--.*", "", codigo)
    if re.search(r"select\s+\*", texto, re.I):
        _msg(out, "estilo", "Usas SELECT *. En pipelines y vistas conviene nombrar las columnas: el resultado no cambia si alguien agrega columnas a la tabla.")
    palabras = re.findall(r"\b(select|from|where|group by|order by|join|having|with|as|on)\b", texto)
    if palabras:
        _msg(out, "estilo", "Escribe las palabras clave de SQL en MAYÚSCULAS (SELECT, FROM, WHERE…). No cambia el resultado, pero se lee mucho mejor.")
    if re.search(r"\bjoin\b", texto, re.I) and not re.search(r"\b(inner|left|right|full|cross)\s+join\b", texto, re.I):
        _msg(out, "info", "Escribiste JOIN a secas. Hacer explícito el tipo (INNER, LEFT…) deja clara tu intención a quien lea la consulta.")
    if re.search(r"\bfrom\s+\w+\s*,\s*\w+", texto, re.I):
        _msg(out, "mejora", "Unes tablas con comas en el FROM (join implícito). Revisa la sintaxis JOIN … ON: separa la condición de unión de los filtros.")
    if re.search(r"\bin\s*\(\s*select", texto, re.I):
        _msg(out, "info", "Tienes un IN (SELECT …). Funciona; compáralo con un JOIN o con EXISTS y piensa cuál expresa mejor la idea.")


class _Visitante(ast.NodeVisitor):
    def __init__(self, out, nivel, etiquetas):
        self.out = out
        self.nivel = nivel
        self.etiquetas = etiquetas
        self.profundidad_for = 0
        self.max_for = 0
        self.dentro_de_bucle = 0

    # ---- bucles -------------------------------------------------------
    def visit_For(self, nodo):
        it = nodo.iter
        if (isinstance(it, ast.Call) and getattr(it.func, "id", None) == "range" and it.args
                and isinstance(it.args[-1], ast.Call) and getattr(it.args[-1].func, "id", None) == "len"):
            _msg(self.out, "mejora", "Recorres con range(len(...)). En Python se puede iterar directamente sobre la colección, o con enumerate() si también necesitas el índice.")
        if (isinstance(it, ast.Call) and isinstance(it.func, ast.Attribute) and it.func.attr == "keys"):
            _msg(self.out, "estilo", "Iterar sobre un diccionario ya recorre sus claves; el .keys() sobra. Si necesitas clave y valor, mira .items().")
        if isinstance(it, ast.Call) and isinstance(it.func, ast.Attribute) and it.func.attr in ("iterrows", "itertuples"):
            _msg(self.out, "mejora", f"Usas .{it.func.attr}() para recorrer un DataFrame fila por fila. Casi siempre hay una operación vectorizada (por columnas) que hace lo mismo más rápido y en menos líneas.")
        cuerpo = [n for n in nodo.body if not isinstance(n, ast.Pass)]
        if len(cuerpo) == 1:
            unico = cuerpo[0]
            obj = unico
            if isinstance(unico, ast.If) and len(unico.body) == 1 and not unico.orelse:
                obj = unico.body[0]
            if (isinstance(obj, ast.Expr) and isinstance(obj.value, ast.Call)
                    and isinstance(obj.value.func, ast.Attribute) and obj.value.func.attr == "append"
                    and isinstance(obj.value.func.value, ast.Name)):
                _msg(self.out, "mejora", "Tu bucle solo hace .append() (quizá con un if). Ese patrón se puede expresar como una comprensión de listas en una sola línea.")
            if isinstance(obj, ast.AugAssign) and isinstance(obj.op, ast.Add):
                if isinstance(obj.value, ast.Constant) and isinstance(obj.value.value, str) or (
                        isinstance(obj.value, ast.JoinedStr)):
                    _msg(self.out, "mejora", "Concatenas cadenas con += dentro de un bucle. Investiga str.join(): es más rápido y más legible.")
                else:
                    _msg(self.out, "mejora", "Tu bucle solo acumula con +=. Revisa si una función integrada (sum, len, max, min…) o una expresión generadora hace lo mismo sin bucle explícito.")
        if "vector" in self.etiquetas:
            _msg(self.out, "mejora", "Este ejercicio se puede resolver sin bucles de Python. Piensa en operaciones vectorizadas, máscaras booleanas o broadcasting.")
        self.profundidad_for += 1
        self.dentro_de_bucle += 1
        self.max_for = max(self.max_for, self.profundidad_for)
        self.generic_visit(nodo)
        self.profundidad_for -= 1
        self.dentro_de_bucle -= 1

    def visit_While(self, nodo):
        self.dentro_de_bucle += 1
        self.generic_visit(nodo)
        self.dentro_de_bucle -= 1

    # ---- comparaciones -----------------------------------------------
    def visit_Compare(self, nodo):
        for op, der in zip(nodo.ops, nodo.comparators):
            if isinstance(op, (ast.Eq, ast.NotEq)):
                if _es_constante(der, (None,)):
                    _msg(self.out, "estilo", "Comparas con None usando == o !=. Lo idiomático es usar 'is None' / 'is not None'.")
                elif _es_constante(der, (True, False)):
                    _msg(self.out, "estilo", "Comparas con True/False. Un valor booleano ya se puede usar directo en el if (o negarlo con not).")
                elif (isinstance(nodo.left, ast.Call) and getattr(nodo.left.func, "id", None) == "len"
                      and isinstance(der, ast.Constant) and der.value == 0):
                    _msg(self.out, "estilo", "Usas len(x) == 0. Las colecciones vacías ya son 'falsas' en Python: puedes preguntar por la colección directamente.")
                elif (isinstance(nodo.left, ast.Call) and getattr(nodo.left.func, "id", None) == "type"):
                    _msg(self.out, "mejora", "Comparas tipos con type(...) ==. Investiga isinstance(): también funciona con subclases.")
        self.generic_visit(nodo)

    # ---- if / return ---------------------------------------------------
    def visit_If(self, nodo):
        def retorna_bool(cuerpo):
            return (len(cuerpo) == 1 and isinstance(cuerpo[0], ast.Return)
                    and _es_constante(cuerpo[0].value, (True, False)))
        if retorna_bool(nodo.body) and retorna_bool(nodo.orelse):
            _msg(self.out, "mejora", "Tienes 'if condición: return True / else: return False'. La condición ya es un booleano: puedes devolverla directamente.")
        self.generic_visit(nodo)

    # ---- funciones -----------------------------------------------------
    def visit_FunctionDef(self, nodo):
        for d in nodo.args.defaults + [d for d in nodo.args.kw_defaults if d is not None]:
            if isinstance(d, (ast.List, ast.Dict, ast.Set)):
                _msg(self.out, "mejora", "Tienes un argumento por defecto mutable (lista, dict o set). Se comparte entre llamadas; investiga el patrón de usar None como valor por defecto.")
        if self.nivel == "avanzado":
            if not ast.get_docstring(nodo) and not nodo.name.startswith("_"):
                _msg(self.out, "info", f"La función '{nodo.name}' no tiene docstring. En nivel avanzado conviene documentar qué recibe y qué devuelve (PEP 257).")
            sin_tipos = nodo.returns is None or any(a.annotation is None for a in nodo.args.args if a.arg not in ("self", "cls"))
            if sin_tipos:
                _msg(self.out, "info", f"La función '{nodo.name}' no tiene type hints completos. Revisa el módulo typing y PEP 484.")
        self.generic_visit(nodo)

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_Global(self, nodo):
        _msg(self.out, "mejora", "Usas 'global'. Suele ser más claro recibir los datos como parámetro y devolver el resultado.")

    # ---- excepciones ---------------------------------------------------
    def visit_ExceptHandler(self, nodo):
        if nodo.type is None:
            _msg(self.out, "mejora", "Tienes un 'except:' sin tipo. Captura solo las excepciones que esperas (por ejemplo ValueError) para no esconder errores reales.")
        if len(nodo.body) == 1 and isinstance(nodo.body[0], ast.Pass):
            _msg(self.out, "estilo", "Un except con solo 'pass' silencia errores. Al menos registra qué pasó (logging) o explica con un comentario por qué se ignora.")
        self.generic_visit(nodo)

    # ---- llamadas ------------------------------------------------------
    def visit_Call(self, nodo):
        f = nodo.func
        nombre = f.attr if isinstance(f, ast.Attribute) else getattr(f, "id", "")
        for kw in nodo.keywords:
            if kw.arg == "inplace" and _es_constante(kw.value, (True,)):
                _msg(self.out, "estilo", "Usas inplace=True. La comunidad de pandas recomienda reasignar el resultado: permite encadenar métodos (method chaining) y evita sorpresas.")
        if nombre == "apply" and isinstance(f, ast.Attribute):
            _msg(self.out, "info", "Usas .apply(). Funciona, pero es un bucle disfrazado. Revisa si existe un método vectorizado (.str, .dt, operaciones aritméticas, np.where, .map…) que lo reemplace.")
        if nombre == "append" and isinstance(f, ast.Attribute) and getattr(f.value, "id", "") in ("np", "numpy"):
            _msg(self.out, "mejora", "np.append crea un array nuevo cada vez. Si lo usas en un bucle, construye primero una lista o crea el array completo de una vez.")
        if nombre == "open" and isinstance(f, ast.Name) and not getattr(nodo, "_en_with", False):
            _msg(self.out, "estilo", "Abres un archivo sin 'with'. El gestor de contexto lo cierra solo, incluso si hay un error.")
        if nombre == "eval" and isinstance(f, ast.Name):
            _msg(self.out, "mejora", "Usas eval(). Es inseguro con datos externos; casi siempre existe una alternativa (int(), float(), json.loads, ast.literal_eval).")
        self.generic_visit(nodo)

    def visit_With(self, nodo):
        for item in nodo.items:
            if isinstance(item.context_expr, ast.Call):
                item.context_expr._en_with = True
        self.generic_visit(nodo)

    # ---- comprensiones redundantes ------------------------------------
    def visit_ListComp(self, nodo):
        if (len(nodo.generators) == 1 and not nodo.generators[0].ifs
                and isinstance(nodo.elt, ast.Name) and isinstance(nodo.generators[0].target, ast.Name)
                and nodo.elt.id == nodo.generators[0].target.id):
            _msg(self.out, "estilo", "Tu comprensión [x for x in algo] solo copia los elementos. Para eso basta con list(algo).")
        self.generic_visit(nodo)

    # ---- asignaciones --------------------------------------------------
    def visit_Assign(self, nodo):
        for t in nodo.targets:
            if (isinstance(t, ast.Subscript) and isinstance(t.value, ast.Subscript)
                    and isinstance(t.value.value, ast.Name) and t.value.value.id in ("df",)):
                _msg(self.out, "mejora", "Asignas con indexación encadenada (df[a][b] = ...). En pandas eso puede no modificar el DataFrame original; investiga .loc[filas, columnas].")
            if isinstance(t, ast.Name) and len(t.id) == 1 and t.id not in NOMBRES_CORTOS_OK:
                _msg(self.out, "estilo", f"La variable '{t.id}' tiene un nombre de una letra. Un nombre descriptivo hace el código autoexplicativo.")
        self.generic_visit(nodo)


def analizar(codigo, tipo="python", ref_lineas=None, nivel="basico", etiquetas=None):
    etiquetas = etiquetas or []
    out = []
    lineas = contar_lineas(codigo, tipo)
    if tipo == "sql":
        _analizar_sql(codigo, ref_lineas, out)
    else:
        try:
            arbol = ast.parse(codigo)
        except SyntaxError:
            return out
        v = _Visitante(out, nivel, etiquetas)
        v.visit(arbol)
        if v.max_for >= 2:
            _msg(out, "info", "Tienes bucles anidados. Revisa si un diccionario o un set (búsquedas O(1)), o una operación vectorizada, evita el segundo bucle.")
        if re.search(r"^\s*from\s+\S+\s+import\s+\*", codigo, re.M):
            _msg(out, "estilo", "Evita 'from ... import *': no se sabe de dónde viene cada nombre. Importa solo lo que usas o usa un alias.")
        if re.search(r"^\s*print\(", codigo, re.M) and "print" not in etiquetas:
            _msg(out, "info", "Dejaste print() en la solución. Úsalos para depurar, pero quítalos (o cambia a logging) cuando el código ya funcione.")
    if ref_lineas:
        if lineas > ref_lineas * 1.6 + 2:
            _msg(out, "mejora", f"Tu solución tiene {lineas} líneas de código; una solución idiomática ronda las {ref_lineas}. Busca pasos que se puedan combinar o funciones de la librería que ya hagan parte del trabajo.")
        elif lineas <= ref_lineas:
            _msg(out, "logro", f"Tu solución tiene {lineas} líneas (referencia: {ref_lineas}). ¡Concisa!")
        else:
            _msg(out, "info", f"Tu solución tiene {lineas} líneas (referencia: {ref_lineas}).")
    orden = {"mejora": 0, "estilo": 1, "info": 2, "logro": 3}
    out.sort(key=lambda m: orden.get(m["tipo"], 9))
    return out
