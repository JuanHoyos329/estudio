"""Módulo 1 · Python (común a las dos rutas)."""

MODULO = {
    "id": "python",
    "titulo": "Python",
    "icono": "🐍",
    "lecciones": [
        # ------------------------------------------------------------------
        {
            "id": "py-tipos",
            "titulo": "Variables, tipos y operadores",
            "nivel": "basico",
            "repos": ["Estadistica", "ETL_Class"],
            "concepto": r"""
## ¿Qué estás repasando?
Todo en Python es un **objeto** con un **tipo**. Las variables son *nombres* que apuntan a objetos, no cajas que los contienen.

| Tipo | Ejemplo | Mutable |
|---|---|---|
| `int` | `42` | no |
| `float` | `3.14`, `1e-3` | no |
| `bool` | `True`, `False` (son subclase de `int`) | no |
| `str` | `"hola"` | no |
| `NoneType` | `None` | no |

## Operadores que más se olvidan
- `/` siempre devuelve `float`; `//` es división entera (redondea hacia abajo); `%` es el residuo.
- `**` es potencia. `divmod(a, b)` devuelve `(a // b, a % b)` de una vez.
- `round(x, n)` redondea con *redondeo bancario* (`round(2.5) == 2`).
- Comparaciones encadenadas: `0 <= x < 10` es válido y muy legible.
- `is` compara **identidad** (mismo objeto); `==` compara **valor**. Usa `is` solo con `None`, `True`, `False`.

## Conversión de tipos
`int("42")`, `float("3.5")`, `str(10)`, `bool(0)`. Ojo: `int("3.5")` lanza `ValueError`; `int(3.9)` trunca a `3`.

## Floats: no compares con `==`
`0.1 + 0.2 == 0.3` es `False` por la representación binaria. Para comparar usa `math.isclose`.

## Errores comunes
- Mezclar `str` y números: `"Edad: " + 5` falla. Usa f-strings: `f"Edad: {edad}"`.
- Formatear decimales: `f"{valor:.2f}"`, miles: `f"{n:,}"`, porcentaje: `f"{p:.1%}"`.
""",
            "ejemplo": r"""
# Ejecuta y cambia los valores para ver qué pasa
distancia_km = 42.195
tiempo_min = 185

ritmo = tiempo_min / distancia_km          # float
horas, minutos = divmod(tiempo_min, 60)    # división entera y residuo a la vez

print(type(ritmo), type(horas))
print(f"Ritmo: {ritmo:.2f} min/km")
print(f"Tiempo: {horas} h {minutos} min")
print("¿Entre 3 y 4 horas?", 180 <= tiempo_min < 240)

import math
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(round(2.5), round(3.5), round(2.675, 2))   # ¡sorpresa!
""",
            "recursos": [
                ["Tutorial oficial: Python como calculadora", "https://docs.python.org/es/3/tutorial/introduction.html"],
                ["Tipos integrados (docs oficiales)", "https://docs.python.org/es/3/library/stdtypes.html"],
                ["Formato de cadenas: mini-lenguaje de format", "https://docs.python.org/es/3/library/string.html#format-specification-mini-language"],
                ["Aritmética de punto flotante: problemas y limitaciones", "https://docs.python.org/es/3/tutorial/floatingpoint.html"],
                ["Real Python: Python's f-strings", "https://realpython.com/python-f-strings/"],
            ],
            "ejercicios": [
                {
                    "id": "py-tipos-1",
                    "titulo": "Segundos a h:m:s",
                    "enunciado": r"""
Escribe la función `segundos_a_hms(segundos)` que recibe un entero de segundos y devuelve una **cadena** con formato `HH:MM:SS` (siempre dos dígitos por parte).

```
segundos_a_hms(3725)  -> "01:02:05"
segundos_a_hms(59)    -> "00:00:59"
segundos_a_hms(90061) -> "25:01:01"
```
""",
                    "inicial": "def segundos_a_hms(segundos):\n    # tu código aquí\n    pass\n",
                    "pruebas": [
                        ["3725 segundos", "r = segundos_a_hms(3725)\nassert r == '01:02:05', f'esperaba \"01:02:05\", obtuve {r!r}'"],
                        ["Menos de un minuto", "r = segundos_a_hms(59)\nassert r == '00:00:59', f'obtuve {r!r}'"],
                        ["Cero", "r = segundos_a_hms(0)\nassert r == '00:00:00', f'obtuve {r!r}'"],
                        ["Más de 24 horas", "r = segundos_a_hms(90061)\nassert r == '25:01:01', f'obtuve {r!r}'"],
                        ["Devuelve str", "assert isinstance(segundos_a_hms(10), str), 'debe devolver una cadena'"],
                    ],
                    "pistas": [
                        "Piensa en cuántos segundos tiene una hora y cuántos un minuto. Hay una función integrada que te da el cociente y el residuo a la vez.",
                        "Para rellenar con ceros a la izquierda revisa el *format specification mini-language*: el ancho y el carácter de relleno.",
                        "Puedes encadenar dos divisiones: primero separas las horas, luego del residuo separas minutos y segundos.",
                    ],
                    "consejos": ["Compara tu versión con la del módulo `datetime.timedelta`: ¿qué devuelve `str(timedelta(seconds=3725))`?"],
                },
                {
                    "id": "py-tipos-2",
                    "titulo": "Comparar floats con tolerancia",
                    "enunciado": r"""
En un ETL a veces tienes que verificar que dos totales coinciden aunque vengan de cálculos distintos.

Escribe `totales_coinciden(a, b, tolerancia=1e-9)` que devuelva `True` si `a` y `b` son "iguales" dentro de una **tolerancia relativa** dada, y `False` si no.

```
totales_coinciden(0.1 + 0.2, 0.3)          -> True
totales_coinciden(100.0, 100.5)            -> False
totales_coinciden(100.0, 100.5, 0.01)      -> True
```
""",
                    "inicial": "def totales_coinciden(a, b, tolerancia=1e-9):\n    pass\n",
                    "pruebas": [
                        ["0.1 + 0.2 vs 0.3", "assert totales_coinciden(0.1 + 0.2, 0.3) is True"],
                        ["Diferentes", "assert totales_coinciden(100.0, 100.5) is False"],
                        ["Con tolerancia 1%", "assert totales_coinciden(100.0, 100.5, 0.01) is True"],
                        ["Números grandes", "assert totales_coinciden(1e12, 1e12 + 1) is True"],
                        ["Devuelve bool", "assert isinstance(totales_coinciden(1, 2), bool)"],
                    ],
                    "pistas": [
                        "No reinventes la rueda: el módulo `math` tiene una función pensada exactamente para esto.",
                        "Lee en la documentación la diferencia entre `rel_tol` y `abs_tol`.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-cadenas",
            "titulo": "Cadenas de texto",
            "nivel": "basico",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "ODS3_SUICIDIO_Y_CONSUMO"],
            "concepto": r"""
## Cadenas (`str`)
Son **inmutables**: cada método devuelve una cadena nueva. En tus ETL (Healthcare, ODS3) las limpiaste muchísimo con `strip`, `lower` y `unicodedata`.

## Métodos esenciales
| Método | Para qué |
|---|---|
| `strip()`, `lstrip()`, `rstrip()` | quitar espacios (o caracteres dados) en los extremos |
| `lower()`, `upper()`, `title()`, `casefold()` | mayúsculas/minúsculas (`casefold` es más agresivo para comparar) |
| `split(sep)`, `"sep".join(lista)` | partir y unir |
| `replace(a, b)` | reemplazar |
| `startswith`, `endswith`, `in` | buscar |
| `isdigit()`, `isalpha()`, `isspace()` | validar |

## Slicing
`s[inicio:fin:paso]` — `s[::-1]` invierte, `s[-3:]` toma los últimos 3.

## Unicode y tildes
Una letra con tilde puede representarse como un solo carácter (`á`) o como `a` + tilde combinante. `unicodedata.normalize("NFKD", s)` separa las tildes y después puedes filtrar los caracteres combinantes (`unicodedata.combining(c)`).

## Errores comunes
- `split()` sin argumentos ya colapsa espacios múltiples; `split(" ")` no.
- Concatenar con `+` dentro de un bucle es lento: usa `join`.
""",
            "ejemplo": r"""
import unicodedata

texto = "  Hola,   MUNDO  cruel  "
print(repr(texto.strip()))
print(texto.split())            # colapsa espacios
print(texto.split(" ")[:5])     # ¡no colapsa!
print("-".join(["a", "b", "c"]))
print("python"[::-1], "python"[-3:])

palabra = "canción"
descompuesta = unicodedata.normalize("NFKD", palabra)
print(len(palabra), len(descompuesta))          # 7 vs 8: la tilde quedó aparte
for c in descompuesta:
    print(repr(c), unicodedata.name(c), unicodedata.combining(c))
""",
            "recursos": [
                ["Métodos de str (docs oficiales)", "https://docs.python.org/es/3/library/stdtypes.html#string-methods"],
                ["unicodedata (docs oficiales)", "https://docs.python.org/es/3/library/unicodedata.html"],
                ["Unicode HOWTO", "https://docs.python.org/es/3/howto/unicode.html"],
                ["Real Python: Strings and Character Data", "https://realpython.com/python-strings/"],
            ],
            "ejercicios": [
                {
                    "id": "py-cadenas-1",
                    "titulo": "Normalizar nombres",
                    "enunciado": r"""
Los nombres llegan sucios desde un formulario. Escribe `normalizar_nombre(nombre)` que:
1. quite espacios al inicio y al final,
2. colapse espacios múltiples internos en uno solo,
3. deje cada palabra con la primera letra en mayúscula y el resto en minúscula.

```
normalizar_nombre("  jUAN   camilo  HOYOS ") -> "Juan Camilo Hoyos"
normalizar_nombre("ana")                     -> "Ana"
```
""",
                    "inicial": "def normalizar_nombre(nombre):\n    pass\n",
                    "pruebas": [
                        ["Espacios y mayúsculas mezcladas", "r = normalizar_nombre('  jUAN   camilo  HOYOS ')\nassert r == 'Juan Camilo Hoyos', f'obtuve {r!r}'"],
                        ["Una palabra", "r = normalizar_nombre('ana')\nassert r == 'Ana', f'obtuve {r!r}'"],
                        ["Tabs y saltos", "r = normalizar_nombre('\\tmaria\\n  lopez')\nassert r == 'Maria Lopez', f'obtuve {r!r}'"],
                        ["Cadena vacía", "r = normalizar_nombre('   ')\nassert r == '', f'obtuve {r!r}'"],
                    ],
                    "pistas": [
                        "Hay un método que parte por *cualquier* espacio en blanco y descarta los vacíos si no le pasas argumento.",
                        "Después de partir, piensa cómo volver a unir las palabras con un solo espacio.",
                        "Revisa qué hace `str.title()` y si te sirve o prefieres `capitalize()` palabra por palabra.",
                    ],
                },
                {
                    "id": "py-cadenas-2",
                    "titulo": "Quitar tildes (como en tu ETL)",
                    "enunciado": r"""
Escribe `quitar_tildes(texto)` que elimine tildes y diéresis pero conserve todo lo demás (la `ñ` se convierte en `n`).

```
quitar_tildes("Bogotá D.C.")      -> "Bogota D.C."
quitar_tildes("Pingüino Ñandú")   -> "Pinguino Nandu"
```
""",
                    "inicial": "import unicodedata\n\ndef quitar_tildes(texto):\n    pass\n",
                    "pruebas": [
                        ["Bogotá", "r = quitar_tildes('Bogotá D.C.')\nassert r == 'Bogota D.C.', f'obtuve {r!r}'"],
                        ["Diéresis y eñe", "r = quitar_tildes('Pingüino Ñandú')\nassert r == 'Pinguino Nandu', f'obtuve {r!r}'"],
                        ["Sin tildes no cambia", "r = quitar_tildes('Cali 2024!')\nassert r == 'Cali 2024!', f'obtuve {r!r}'"],
                        ["Todas las vocales", "r = quitar_tildes('áéíóú ÁÉÍÓÚ')\nassert r == 'aeiou AEIOU', f'obtuve {r!r}'"],
                    ],
                    "pistas": [
                        "Primero descompón el texto con la forma de normalización que separa letra y tilde.",
                        "Luego quédate solo con los caracteres que **no** son combinantes. Mira la función `unicodedata.combining`.",
                        "Une los caracteres que quedaron. Una expresión generadora dentro de `join` queda en una línea.",
                    ],
                    "consejos": ["En pandas, lo mismo se hace vectorizado con `Series.str.normalize('NFKD')` y luego `.str.encode('ascii', 'ignore').str.decode('ascii')`. ¿Qué diferencia hay entre ambos enfoques con caracteres como `ß`?"],
                },
                {
                    "id": "py-cadenas-3",
                    "titulo": "¿Es palíndromo?",
                    "enunciado": r"""
Escribe `es_palindromo(frase)` que devuelva `True` si la frase se lee igual al derecho y al revés, **ignorando** mayúsculas, espacios y signos de puntuación (solo cuentan letras y dígitos).

```
es_palindromo("Anita lava la tina")  -> True
es_palindromo("Yo hago yoga, ¡hoy!") -> True
es_palindromo("Python")              -> False
```
""",
                    "inicial": "def es_palindromo(frase):\n    pass\n",
                    "pruebas": [
                        ["Anita lava la tina", "assert es_palindromo('Anita lava la tina') is True"],
                        ["Con puntuación", "assert es_palindromo('Yo hago yoga, ¡hoy!') is True"],
                        ["No palíndromo", "assert es_palindromo('Python') is False"],
                        ["Con números", "assert es_palindromo('12-321') is True"],
                    ],
                    "pistas": [
                        "Primero filtra la frase: hay un método de str que dice si un carácter es letra o dígito.",
                        "Recuerda el slicing con paso negativo.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-colecciones",
            "titulo": "Listas, tuplas, sets y diccionarios",
            "nivel": "basico",
            "repos": ["ETL_Class", "datalife"],
            "concepto": r"""
## Las cuatro colecciones
| | Ordenada | Mutable | Duplicados | Uso típico |
|---|---|---|---|---|
| `list` | sí | sí | sí | secuencias que cambian |
| `tuple` | sí | no | sí | registros fijos, claves de dict |
| `set` | no | sí | no | pertenencia rápida, quitar duplicados |
| `dict` | sí (por inserción) | sí | claves únicas | mapear clave → valor |

## Complejidad (importa en datos)
- `x in lista` es **O(n)**; `x in set` y `clave in dict` son **O(1)** en promedio.
- `lista.append` es O(1); `lista.insert(0, x)` es O(n) (para eso existe `collections.deque`).

## Diccionarios
- `d.get(k, defecto)` evita `KeyError`.
- `d.setdefault(k, [])` y `collections.defaultdict` sirven para agrupar.
- `d.items()` recorre pares; desde 3.9 puedes unir con `d1 | d2`.

## Desempaquetado
`a, b = b, a` intercambia; `primero, *resto = lista`; `for clave, valor in d.items()`.

## Copias
`b = a` **no copia**: los dos nombres apuntan al mismo objeto. `a.copy()` o `list(a)` hace copia superficial; `copy.deepcopy` copia anidados.
""",
            "ejemplo": r"""
inventario = {"agua": 120, "arroz": 40}
inventario["mantas"] = 15
print(inventario.get("aceite", 0))

# set: operaciones de conjuntos
llegaron = {"ana", "luis", "eva"}
registrados = {"ana", "eva", "sofia"}
print(llegaron & registrados, llegaron - registrados, llegaron | registrados)

# agrupar con setdefault
personas = [("Cali", "ana"), ("Palmira", "luis"), ("Cali", "eva")]
por_ciudad = {}
for ciudad, nombre in personas:
    por_ciudad.setdefault(ciudad, []).append(nombre)
print(por_ciudad)

# copia vs referencia
a = [1, 2, 3]
b = a
b.append(99)
print(a)   # ¡a también cambió!
""",
            "recursos": [
                ["Tutorial: estructuras de datos", "https://docs.python.org/es/3/tutorial/datastructures.html"],
                ["Complejidad temporal de operaciones (Python Wiki)", "https://wiki.python.org/moin/TimeComplexity"],
                ["Real Python: Dictionaries in Python", "https://realpython.com/python-dicts/"],
                ["Real Python: Sets in Python", "https://realpython.com/python-sets/"],
            ],
            "ejercicios": [
                {
                    "id": "py-col-1",
                    "titulo": "Frecuencia de palabras",
                    "enunciado": r"""
Escribe `frecuencias(texto)` que devuelva un **diccionario** `{palabra: veces}` contando palabras en minúscula. Las palabras están separadas por espacios; ignora los signos `.,;:!?` pegados a las palabras.

```
frecuencias("El perro y el gato. ¡El fin!")
-> {"el": 3, "perro": 1, "y": 1, "gato": 1, "¡el": ...}  ✗  (cuidado con "¡")
```
Considera también `¡` y `¿` como signos a ignorar. Resultado esperado: `{"el": 3, "perro": 1, "y": 1, "gato": 1, "fin": 1}`.

*No uses `collections.Counter` todavía (lo verás en la lección de librería estándar).*
""",
                    "inicial": "def frecuencias(texto):\n    pass\n",
                    "pruebas": [
                        ["Ejemplo del enunciado", "r = frecuencias('El perro y el gato. ¡El fin!')\nassert r == {'el': 3, 'perro': 1, 'y': 1, 'gato': 1, 'fin': 1}, f'obtuve {r}'"],
                        ["Texto vacío", "assert frecuencias('') == {}"],
                        ["Devuelve dict", "assert type(frecuencias('a b a')) is dict"],
                    ],
                    "pistas": [
                        "Parte el texto en palabras; a cada palabra quítale los signos de los extremos. `strip` acepta una cadena con los caracteres a quitar.",
                        "Para contar sin `if clave in dict`, revisa qué hace el segundo argumento de `dict.get`, o investiga `collections.Counter`.",
                        "Si una palabra queda vacía después de limpiar, no la cuentes.",
                    ],
                },
                {
                    "id": "py-col-2",
                    "titulo": "Quitar duplicados conservando el orden",
                    "enunciado": r"""
Escribe `unicos_en_orden(items)` que devuelva una **lista** sin duplicados, manteniendo el orden de la **primera aparición**.

```
unicos_en_orden([3, 1, 3, 2, 1]) -> [3, 1, 2]
unicos_en_orden(["b", "a", "b"]) -> ["b", "a"]
```
Debe ser eficiente: con 100 000 elementos no debe tardar.
""",
                    "inicial": "def unicos_en_orden(items):\n    pass\n",
                    "pruebas": [
                        ["Números", "r = unicos_en_orden([3, 1, 3, 2, 1])\nassert r == [3, 1, 2], f'obtuve {r}'"],
                        ["Cadenas", "assert unicos_en_orden(['b', 'a', 'b']) == ['b', 'a']"],
                        ["Vacía", "assert unicos_en_orden([]) == []"],
                        ["Rendimiento (100 000 elementos)", "import time\nt = time.time()\nr = unicos_en_orden(list(range(50000)) * 2)\nassert len(r) == 50000\nassert time.time() - t < 2, 'demasiado lento: ¿estás buscando en una lista?'"],
                    ],
                    "pistas": [
                        "Un `set` no conserva orden, pero sí sirve para saber *rápido* si ya viste un elemento.",
                        "Desde Python 3.7 los diccionarios conservan el orden de inserción... y sus claves son únicas. Revisa `dict.fromkeys`.",
                    ],
                },
                {
                    "id": "py-col-3",
                    "titulo": "Agrupar registros",
                    "enunciado": r"""
Tienes una lista de tuplas `(ciudad, persona)`. Escribe `agrupar(registros)` que devuelva un dict `{ciudad: [personas en orden de llegada]}`.

```
agrupar([("Cali", "ana"), ("Buga", "luis"), ("Cali", "eva")])
-> {"Cali": ["ana", "eva"], "Buga": ["luis"]}
```
""",
                    "inicial": "def agrupar(registros):\n    pass\n",
                    "pruebas": [
                        ["Ejemplo", "r = agrupar([('Cali', 'ana'), ('Buga', 'luis'), ('Cali', 'eva')])\nassert r == {'Cali': ['ana', 'eva'], 'Buga': ['luis']}, f'obtuve {r}'"],
                        ["Vacío", "assert agrupar([]) == {}"],
                        ["Devuelve listas", "r = agrupar([('x', 1)])\nassert isinstance(r['x'], list)"],
                    ],
                    "pistas": [
                        "Desempaqueta cada tupla directamente en el `for`.",
                        "Recuerda `setdefault` o `collections.defaultdict(list)`.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-control",
            "titulo": "Condicionales y bucles",
            "nivel": "basico",
            "repos": ["lluvia-valle-kan", "Estadistica"],
            "concepto": r"""
## Condicionales
```python
if condicion:
    ...
elif otra:
    ...
else:
    ...
```
- Valores "falsos": `0`, `0.0`, `""`, `[]`, `{}`, `set()`, `None`, `False`. Todo lo demás es verdadero.
- Expresión condicional: `x = a if cond else b`.
- `match`/`case` (3.10+) para comparar contra patrones estructurales.

## Bucles
- `for x in iterable:` recorre cualquier iterable. `range(inicio, fin, paso)`.
- `enumerate(it, start=1)` da índice y valor; `zip(a, b)` recorre en paralelo (`strict=True` en 3.10+ falla si difieren en largo).
- `while cond:` cuando no sabes cuántas vueltas habrá.
- `break` sale del bucle; `continue` salta a la siguiente vuelta.
- `for ... else:` el `else` se ejecuta si **no** hubo `break` (útil para búsquedas).

## Funciones integradas que evitan bucles
`sum`, `min`, `max`, `any`, `all`, `sorted`, `reversed`, `len`. Muchas aceptan `key=`.
""",
            "ejemplo": r"""
temperaturas = [22.5, 31.0, 18.2, 35.4, 27.9]

for i, t in enumerate(temperaturas, start=1):
    estado = "calor" if t >= 30 else "templado" if t >= 20 else "frío"
    print(f"día {i}: {t}°C -> {estado}")

print("¿algún día > 35?", any(t > 35 for t in temperaturas))
print("¿todos > 15?", all(t > 15 for t in temperaturas))

# for-else: buscar el primer día bajo 20°C
for dia, t in enumerate(temperaturas):
    if t < 20:
        print("primer día frío:", dia)
        break
else:
    print("no hubo días fríos")
""",
            "recursos": [
                ["Tutorial: más herramientas de control de flujo", "https://docs.python.org/es/3/tutorial/controlflow.html"],
                ["Funciones integradas (any, all, zip, enumerate…)", "https://docs.python.org/es/3/library/functions.html"],
                ["PEP 636: tutorial de match/case", "https://peps.python.org/pep-0636/"],
                ["Real Python: Python for loops", "https://realpython.com/python-for-loop/"],
            ],
            "ejercicios": [
                {
                    "id": "py-ctrl-1",
                    "titulo": "Clasificar lluvia diaria",
                    "enunciado": r"""
Como en tu proyecto de lluvia del Valle, clasifica lecturas diarias (mm). Escribe `clasificar_lluvia(lecturas)` que devuelva un dict con el **conteo** por categoría:

| Categoría | Regla |
|---|---|
| `"seco"` | exactamente 0 |
| `"ligera"` | mayor que 0 y menor que 10 |
| `"moderada"` | desde 10 y menor que 30 |
| `"fuerte"` | 30 o más |

Las lecturas negativas o `None` son errores del sensor: cuéntalas en `"invalida"`. El dict siempre debe tener las 5 claves.
""",
                    "inicial": "def clasificar_lluvia(lecturas):\n    pass\n",
                    "pruebas": [
                        ["Caso mixto", "r = clasificar_lluvia([0, 5.2, 12, 30, 45.1, 0, None, -3])\nassert r == {'seco': 2, 'ligera': 1, 'moderada': 1, 'fuerte': 2, 'invalida': 2}, f'obtuve {r}'"],
                        ["Lista vacía: todas en cero", "assert clasificar_lluvia([]) == {'seco': 0, 'ligera': 0, 'moderada': 0, 'fuerte': 0, 'invalida': 0}"],
                        ["Límite 10 es moderada", "assert clasificar_lluvia([10])['moderada'] == 1"],
                        ["Límite 30 es fuerte", "assert clasificar_lluvia([30])['fuerte'] == 1"],
                    ],
                    "pistas": [
                        "Inicializa el dict con todas las claves en 0 antes del bucle (`dict.fromkeys` ayuda).",
                        "El orden de las condiciones importa: revisa primero los inválidos (`None` antes de comparar con números).",
                        "Las comparaciones encadenadas como `0 < x < 10` hacen el código más legible.",
                    ],
                },
                {
                    "id": "py-ctrl-2",
                    "titulo": "Primos hasta n",
                    "enunciado": r"""
Escribe `primos_hasta(n)` que devuelva la lista de números primos `<= n`, en orden.

```
primos_hasta(20) -> [2, 3, 5, 7, 11, 13, 17, 19]
primos_hasta(1)  -> []
```
Debe resolver `n = 100_000` en menos de 2 segundos.
""",
                    "inicial": "def primos_hasta(n):\n    pass\n",
                    "pruebas": [
                        ["Hasta 20", "r = primos_hasta(20)\nassert r == [2, 3, 5, 7, 11, 13, 17, 19], f'obtuve {r}'"],
                        ["n = 1", "assert primos_hasta(1) == []"],
                        ["n = 2", "assert primos_hasta(2) == [2]"],
                        ["Rendimiento n = 100 000", "import time\nt = time.time()\nr = primos_hasta(100000)\nassert len(r) == 9592, f'esperaba 9592 primos, obtuve {len(r)}'\nassert time.time() - t < 2, 'demasiado lento'"],
                    ],
                    "pistas": [
                        "Para saber si k es primo basta con probar divisores hasta la raíz cuadrada de k.",
                        "Hay un algoritmo clásico que marca múltiplos en vez de probar divisores: la **Criba de Eratóstenes**.",
                        "En la criba, empieza a tachar los múltiplos de p desde p*p.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-funciones",
            "titulo": "Funciones",
            "nivel": "basico",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Music-Analytics-ETL-Platform"],
            "concepto": r"""
## Anatomía
```python
def nombre(posicional, con_defecto=10, *args, solo_clave, **kwargs):
    '''Docstring: qué hace, qué recibe, qué devuelve.'''
    return resultado
```
- Sin `return` explícito la función devuelve `None`.
- Devolver varios valores = devolver una **tupla**: `return minimo, maximo`.
- `*args` recoge posicionales extra (tupla); `**kwargs` recoge nombrados extra (dict).
- Lo que va después de `*` es **solo por clave** (obliga a escribir `f(x, modo="r")`).
- Lo que va antes de `/` es **solo posicional** (3.8+).

## Ámbito (LEGB)
Python busca nombres en: **L**ocal → **E**nclosing (funciones externas) → **G**lobal → **B**uilt-in.

## La trampa del argumento por defecto mutable
Los valores por defecto se evalúan **una sola vez**, al definir la función. `def f(x, acumulado=[])` comparte la misma lista entre llamadas. Usa `None` y créala adentro.

## Funciones puras
Para ETL y ML: una función que solo depende de sus argumentos y no modifica nada externo es fácil de probar y de paralelizar. Tus pipelines `extract → transform → load` siguen esa idea.
""",
            "ejemplo": r"""
def describir_albergue(nombre, capacidad, *servicios, ciudad="Cali", **extra):
    print(f"{nombre} ({ciudad}) cap={capacidad}")
    print("  servicios:", servicios)
    print("  extra:", extra)

describir_albergue("Coliseo", 300, "agua", "baños", ciudad="Jamundí", responsable="Eva")

def rango(valores):
    return min(valores), max(valores)      # tupla

bajo, alto = rango([4, 9, 1])
print(bajo, alto)

# La trampa del defecto mutable
def mala(x, lista=[]):
    lista.append(x)
    return lista

print(mala(1), mala(2))   # ¡[1, 2] [1, 2]!
""",
            "recursos": [
                ["Tutorial: definir funciones", "https://docs.python.org/es/3/tutorial/controlflow.html#defining-functions"],
                ["Tutorial: más sobre definición de funciones (args, kwargs, / y *)", "https://docs.python.org/es/3/tutorial/controlflow.html#more-on-defining-functions"],
                ["PEP 257: convenciones de docstrings", "https://peps.python.org/pep-0257/"],
                ["Real Python: Defining Your Own Python Function", "https://realpython.com/defining-your-own-python-function/"],
            ],
            "ejercicios": [
                {
                    "id": "py-fn-1",
                    "titulo": "Resumen estadístico",
                    "enunciado": r"""
Escribe `resumen(valores)` que reciba una lista de números y devuelva un **dict** con `minimo`, `maximo`, `media` y `mediana`.

- Si la lista está vacía, lanza `ValueError` con un mensaje claro.
- La mediana de una cantidad par de elementos es el promedio de los dos centrales.
- **No uses** el módulo `statistics` ni NumPy: la idea es que practiques funciones.

```
resumen([3, 1, 4, 1, 5]) -> {"minimo": 1, "maximo": 5, "media": 2.8, "mediana": 3}
```
""",
                    "inicial": "def resumen(valores):\n    pass\n",
                    "pruebas": [
                        ["Cantidad impar", "r = resumen([3, 1, 4, 1, 5])\nassert r == {'minimo': 1, 'maximo': 5, 'media': 2.8, 'mediana': 3}, f'obtuve {r}'"],
                        ["Cantidad par", "r = resumen([4, 1, 3, 2])\nassert r['mediana'] == 2.5, f'mediana esperada 2.5, obtuve {r[\"mediana\"]}'"],
                        ["No modifica la lista original", "datos = [3, 1, 2]\nresumen(datos)\nassert datos == [3, 1, 2], 'tu función ordenó/modificó la lista original'"],
                        ["Lista vacía lanza ValueError", "try:\n    resumen([])\n    raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                    ],
                    "pistas": [
                        "`sorted()` devuelve una lista nueva; `list.sort()` modifica la original. Una prueba revisa eso.",
                        "Con `len(lista) // 2` encuentras el centro; usa `%` para saber si es par.",
                        "Para lanzar un error: `raise TipoDeError('mensaje')`.",
                    ],
                },
                {
                    "id": "py-fn-2",
                    "titulo": "Argumentos flexibles",
                    "enunciado": r"""
Escribe `precio_final(precio, *descuentos, impuesto=0.19)`:
- aplica cada descuento (en porcentaje, ej. `10` = 10 %) **en cadena**, uno tras otro,
- luego suma el impuesto (por defecto 19 %),
- devuelve el resultado redondeado a 2 decimales.
- `impuesto` debe ser **solo por clave**.

```
precio_final(100)               -> 119.0
precio_final(100, 10)           -> 107.1      # 100 * 0.9 * 1.19
precio_final(100, 10, 50)       -> 53.55      # 100 * 0.9 * 0.5 * 1.19
precio_final(100, impuesto=0)   -> 100.0
```
""",
                    "inicial": "def precio_final(precio):\n    pass\n",
                    "pruebas": [
                        ["Sin descuentos", "assert precio_final(100) == 119.0"],
                        ["Un descuento", "r = precio_final(100, 10)\nassert r == 107.1, f'obtuve {r}'"],
                        ["Dos descuentos en cadena", "r = precio_final(100, 10, 50)\nassert r == 53.55, f'obtuve {r}'"],
                        ["Impuesto 0", "assert precio_final(100, impuesto=0) == 100.0"],
                        ["impuesto es solo por clave", "import inspect\np = inspect.signature(precio_final).parameters['impuesto']\nassert p.kind == p.KEYWORD_ONLY, 'impuesto debe ir después de *descuentos'"],
                    ],
                    "pistas": [
                        "`*descuentos` recibe una tupla con todos los descuentos extra (puede estar vacía).",
                        "Todo parámetro que pongas después de `*descuentos` queda como solo por clave automáticamente.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-comprensiones",
            "titulo": "Comprensiones y generadores",
            "nivel": "intermedio",
            "repos": ["PENGWIN_PelvicFracSeg", "SistemaRAGMultimodal"],
            "concepto": r"""
## Comprensiones
Una forma declarativa de construir colecciones:
```python
[expresion for x in iterable if condicion]       # lista
{clave: valor for x in iterable}                 # dict
{expresion for x in iterable}                    # set
(expresion for x in iterable)                    # generador (perezoso)
```
- Puedes anidar `for`: se leen en el mismo orden que bucles anidados.
- Si la comprensión no cabe en una línea legible, usa un bucle normal.
- La expresión condicional va **antes** del `for`: `[x if x > 0 else 0 for x in xs]`; el filtro va **después**.

## Generadores
Una función con `yield` devuelve un **generador**: produce valores uno por uno, bajo demanda, sin guardar todo en memoria. Ideal para leer archivos grandes o procesar por **lotes** (como los batches de tu RAG o PENGWIN).

- `next(gen)` pide el siguiente valor; al agotarse lanza `StopIteration`.
- Un generador se recorre **una sola vez**.
- `sum(x * x for x in datos)` no crea una lista intermedia.
- `itertools.islice` toma una porción de cualquier iterable.
""",
            "ejemplo": r"""
notas = {"ana": 4.5, "luis": 2.8, "eva": 3.9, "sofia": 2.1}

aprobados = [n for n, nota in notas.items() if nota >= 3.0]
redondeadas = {n: round(nota) for n, nota in notas.items()}
print(aprobados, redondeadas)

def cuenta_regresiva(n):
    print("  (inicio)")
    while n > 0:
        yield n
        n -= 1
    print("  (fin)")

gen = cuenta_regresiva(3)
print(gen)                 # todavía no se ejecutó nada
print(next(gen))
print(list(gen))           # consume lo que queda
print(list(gen))           # ¡vacío! ya se agotó

import sys
print(sys.getsizeof([x for x in range(100000)]), "bytes (lista)")
print(sys.getsizeof((x for x in range(100000))), "bytes (generador)")
""",
            "recursos": [
                ["Tutorial: comprensiones de listas", "https://docs.python.org/es/3/tutorial/datastructures.html#list-comprehensions"],
                ["Tutorial: generadores", "https://docs.python.org/es/3/tutorial/classes.html#generators"],
                ["PEP 289: expresiones generadoras", "https://peps.python.org/pep-0289/"],
                ["Real Python: How to Use Generators and yield", "https://realpython.com/introduction-to-python-generators/"],
                ["itertools (docs)", "https://docs.python.org/es/3/library/itertools.html"],
            ],
            "ejercicios": [
                {
                    "id": "py-comp-1",
                    "titulo": "Una línea por transformación",
                    "enunciado": r"""
Implementa estas tres funciones. Cada una se puede resolver con **una sola comprensión**.

1. `cuadrados_pares(nums)` → lista con el cuadrado de los números pares.
2. `indexar(registros)` → recibe una lista de dicts con clave `"id"` y devuelve `{id: registro}`.
3. `palabras_largas(texto, n)` → **set** de palabras (en minúscula) con más de `n` letras.

```
cuadrados_pares([1, 2, 3, 4])                        -> [4, 16]
indexar([{"id": 7, "n": "a"}])                       -> {7: {"id": 7, "n": "a"}}
palabras_largas("Datos y más DATOS grandes", 4)      -> {"datos", "grandes"}
```
""",
                    "inicial": "def cuadrados_pares(nums):\n    pass\n\n\ndef indexar(registros):\n    pass\n\n\ndef palabras_largas(texto, n):\n    pass\n",
                    "pruebas": [
                        ["cuadrados_pares", "assert cuadrados_pares([1, 2, 3, 4]) == [4, 16]"],
                        ["cuadrados_pares con negativos", "assert cuadrados_pares([-2, 0, 5]) == [4, 0]"],
                        ["indexar", "r = indexar([{'id': 7, 'n': 'a'}, {'id': 9, 'n': 'b'}])\nassert r == {7: {'id': 7, 'n': 'a'}, 9: {'id': 9, 'n': 'b'}}, f'obtuve {r}'"],
                        ["palabras_largas", "r = palabras_largas('Datos y más DATOS grandes', 4)\nassert r == {'datos', 'grandes'}, f'obtuve {r}'"],
                        ["palabras_largas devuelve set", "assert isinstance(palabras_largas('a b', 0), set)"],
                    ],
                    "pistas": [
                        "Estructura: `[expresión for elemento in iterable if condición]`.",
                        "Para el dict: `{clave: valor for ...}`; para el set, llaves sin `:`.",
                    ],
                },
                {
                    "id": "py-comp-2",
                    "titulo": "Generador de lotes",
                    "enunciado": r"""
Al cargar datos a una base o generar embeddings se procesa por **lotes**. Escribe el generador `en_lotes(iterable, tamano)` que entregue listas de `tamano` elementos (el último puede ser más corto).

- Debe funcionar con **cualquier iterable**, incluso con otro generador o con uno infinito (no puedes usar `len` ni slicing sobre la entrada).
- Si `tamano < 1`, lanza `ValueError`.

```
list(en_lotes(range(7), 3)) -> [[0, 1, 2], [3, 4, 5], [6]]
```
""",
                    "inicial": "def en_lotes(iterable, tamano):\n    pass\n",
                    "pruebas": [
                        ["range(7) en lotes de 3", "r = list(en_lotes(range(7), 3))\nassert r == [[0, 1, 2], [3, 4, 5], [6]], f'obtuve {r}'"],
                        ["Es un generador", "import types\nassert isinstance(en_lotes([1], 1), types.GeneratorType), 'usa yield'"],
                        ["Funciona con iterable infinito", "import itertools\ng = en_lotes(itertools.count(), 2)\nassert next(g) == [0, 1] and next(g) == [2, 3]"],
                        ["Lista vacía", "assert list(en_lotes([], 3)) == []"],
                        ["tamano inválido", "try:\n    list(en_lotes([1, 2], 0))\n    raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                    ],
                    "pistas": [
                        "Convierte la entrada en un iterador con `iter()` para poder ir consumiéndola por partes.",
                        "`itertools.islice(iterador, n)` toma hasta n elementos de un iterador.",
                        "El bucle termina cuando el lote que tomaste viene vacío. (Python 3.12 tiene `itertools.batched`, pero aquí la idea es que lo construyas.)",
                        "Ojo con la validación: en un generador, el código no corre hasta el primer `next()`. Las pruebas usan `list(...)`, así que está bien.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-errores",
            "titulo": "Excepciones y archivos",
            "nivel": "intermedio",
            "repos": ["ETL_Class", "Healthcare-Data-Warehouse-ETL-Pipeline", "datalife"],
            "concepto": r"""
## try / except / else / finally
```python
try:
    valor = int(texto)
except ValueError as e:      # solo lo que esperas
    ...
else:                        # corre si NO hubo excepción
    ...
finally:                     # corre siempre (limpieza)
    ...
```
- Captura **excepciones específicas**. `except:` a secas atrapa hasta `KeyboardInterrupt`.
- `raise NuevoError("msg") from e` encadena la causa original (muy útil para depurar ETL).
- Crea tus propias excepciones heredando de `Exception`: `class RegistroInvalido(Exception): pass`.
- EAFP ("es más fácil pedir perdón que permiso") es el estilo idiomático en Python.

## Archivos
```python
with open(ruta, "r", encoding="utf-8") as f:
    for linea in f:          # lee línea por línea, sin cargar todo
        ...
```
- `with` cierra el archivo aunque haya error.
- Modos: `"r"`, `"w"` (sobrescribe), `"a"` (agrega), `"rb"`/`"wb"` binario.
- **Siempre** especifica `encoding="utf-8"` (en Windows el defecto puede ser otro).
- `pathlib.Path` es la forma moderna de manejar rutas: `Path("datos") / "archivo.csv"`.
- Para CSV usa el módulo `csv` (maneja comillas y comas internas) y para JSON el módulo `json`.
""",
            "ejemplo": r"""
import json
from pathlib import Path

class LecturaInvalida(Exception):
    '''Error de dominio: una lectura de sensor que no se puede usar.'''

def parsear_mm(texto):
    try:
        mm = float(texto)
    except ValueError as e:
        raise LecturaInvalida(f"no es número: {texto!r}") from e
    if mm < 0:
        raise LecturaInvalida(f"negativa: {mm}")
    return mm

for t in ["12.5", "abc", "-1"]:
    try:
        print(parsear_mm(t))
    except LecturaInvalida as e:
        print("descartada ->", e)

ruta = Path("/tmp/ejemplo.json")
ruta.write_text(json.dumps({"estacion": "Buga", "mm": [1, 2]}), encoding="utf-8")
with ruta.open(encoding="utf-8") as f:
    print(json.load(f))
""",
            "recursos": [
                ["Tutorial: errores y excepciones", "https://docs.python.org/es/3/tutorial/errors.html"],
                ["Jerarquía de excepciones integradas", "https://docs.python.org/es/3/library/exceptions.html#exception-hierarchy"],
                ["Tutorial: leer y escribir archivos", "https://docs.python.org/es/3/tutorial/inputoutput.html#reading-and-writing-files"],
                ["pathlib (docs)", "https://docs.python.org/es/3/library/pathlib.html"],
                ["csv (docs)", "https://docs.python.org/es/3/library/csv.html"],
            ],
            "ejercicios": [
                {
                    "id": "py-err-1",
                    "titulo": "Separar registros válidos e inválidos",
                    "enunciado": r"""
Recibes líneas de texto con formato `nombre,edad`. Escribe `parsear_registros(lineas)` que devuelva una tupla `(validos, errores)`:

- `validos`: lista de dicts `{"nombre": str, "edad": int}` (nombre sin espacios extra).
- `errores`: lista de tuplas `(numero_de_linea, linea_original)` empezando en 1.

Una línea es inválida si no tiene exactamente 2 campos, si la edad no es entero, si la edad está fuera de `[0, 120]` o si el nombre queda vacío.

```
parsear_registros(["ana,30", "luis,abc", "eva", " sofia , 41"])
-> ([{"nombre": "ana", "edad": 30}, {"nombre": "sofia", "edad": 41}],
    [(2, "luis,abc"), (3, "eva")])
```
""",
                    "inicial": "def parsear_registros(lineas):\n    validos, errores = [], []\n    # tu código aquí\n    return validos, errores\n",
                    "pruebas": [
                        ["Ejemplo del enunciado", "v, e = parsear_registros(['ana,30', 'luis,abc', 'eva', ' sofia , 41'])\nassert v == [{'nombre': 'ana', 'edad': 30}, {'nombre': 'sofia', 'edad': 41}], f'validos: {v}'\nassert e == [(2, 'luis,abc'), (3, 'eva')], f'errores: {e}'"],
                        ["Edad fuera de rango", "v, e = parsear_registros(['x,150', 'y,-1', 'z,0'])\nassert [r['nombre'] for r in v] == ['z'] and len(e) == 2, f'{v} {e}'"],
                        ["Nombre vacío", "v, e = parsear_registros([' ,20'])\nassert v == [] and e == [(1, ' ,20')]"],
                        ["Demasiados campos", "v, e = parsear_registros(['a,1,2'])\nassert e == [(1, 'a,1,2')]"],
                    ],
                    "pistas": [
                        "`enumerate(lineas, start=1)` te da el número de línea.",
                        "Intenta convertir con `int()` dentro de un `try` y captura solo `ValueError`.",
                        "Puedes lanzar tú mismo un `ValueError` para los casos de rango o nombre vacío, y así manejar todos los inválidos en un solo `except`.",
                    ],
                },
                {
                    "id": "py-err-2",
                    "titulo": "Resumen de un archivo CSV",
                    "enunciado": r"""
Ya existe el archivo `/tmp/ventas.csv` (lo crea la preparación) con encabezado `fecha,producto,cantidad,precio`. Algunas filas tienen la cantidad vacía.

Escribe `total_por_producto(ruta)` que lea el archivo y devuelva un dict `{producto: total_vendido}` donde total = cantidad × precio, **omitiendo** las filas con cantidad vacía. Redondea cada total a 2 decimales.

*Usa el módulo `csv` y `with`.*
""",
                    "preparacion": "from pathlib import Path\nPath('/tmp/ventas.csv').write_text('fecha,producto,cantidad,precio\\n2024-01-01,agua,10,2.5\\n2024-01-01,arroz,,3.1\\n2024-01-02,agua,4,2.5\\n2024-01-02,\"manta, doble\",2,40.0\\n2024-01-03,arroz,3,3.1\\n', encoding='utf-8')\n",
                    "inicial": "import csv\n\ndef total_por_producto(ruta):\n    pass\n",
                    "pruebas": [
                        ["Totales correctos", "r = total_por_producto('/tmp/ventas.csv')\nassert r == {'agua': 35.0, 'manta, doble': 80.0, 'arroz': 9.3}, f'obtuve {r}'"],
                        ["Maneja comas dentro de comillas", "r = total_por_producto('/tmp/ventas.csv')\nassert 'manta, doble' in r, 'parece que partiste por coma a mano: usa csv'"],
                    ],
                    "pistas": [
                        "`csv.DictReader` te da cada fila como dict usando el encabezado.",
                        "Una cadena vacía es falsa: puedes saltar la fila con `continue`.",
                        "Para acumular por producto, revisa el segundo argumento de `dict.get` (valor por defecto). Redondea solo al final.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-poo",
            "titulo": "Programación orientada a objetos",
            "nivel": "intermedio",
            "repos": ["datalife", "SistemaRAGMultimodal", "PENGWIN_PelvicFracSeg"],
            "concepto": r"""
## Clases
```python
class Albergue:
    tipo = "temporal"                 # atributo de clase (compartido)

    def __init__(self, nombre, capacidad):
        self.nombre = nombre          # atributos de instancia
        self._personas = []           # "_" = uso interno por convención

    @property
    def ocupacion(self):              # se usa como atributo: a.ocupacion
        return len(self._personas)

    def __repr__(self):               # cómo se muestra al depurar
        return f"Albergue({self.nombre!r})"
```

## Métodos especiales (dunder)
`__len__`, `__contains__`, `__iter__`, `__eq__`, `__lt__`, `__str__`, `__repr__`… hacen que tus objetos se comporten como tipos nativos.

## Herencia y polimorfismo
Una subclase sobrescribe métodos; `super().__init__(...)` llama al padre. En PyTorch heredas de `nn.Module`; en sklearn de `BaseEstimator`. Es exactamente esto.

## `@dataclass`
Genera `__init__`, `__repr__` y `__eq__` automáticamente. Con `frozen=True` es inmutable, con `order=True` comparable. `field(default_factory=list)` para defaults mutables.

## `@classmethod` y `@staticmethod`
- `@classmethod` recibe la clase (`cls`): ideal para constructores alternativos (`Lectura.desde_csv(linea)`).
- `@staticmethod` no recibe ni instancia ni clase.
""",
            "ejemplo": r"""
from dataclasses import dataclass, field

@dataclass(order=True)
class Tarea:
    prioridad: int
    nombre: str = field(compare=False)
    etiquetas: list = field(default_factory=list, compare=False)

    @classmethod
    def desde_texto(cls, texto):
        p, n = texto.split(":")
        return cls(int(p), n.strip())

tareas = [Tarea(3, "limpiar"), Tarea.desde_texto("1: extraer"), Tarea(2, "cargar")]
print(sorted(tareas))

class Figura:
    def area(self):
        raise NotImplementedError

class Cuadrado(Figura):
    def __init__(self, lado):
        self.lado = lado
    def area(self):
        return self.lado ** 2
    def __repr__(self):
        return f"Cuadrado({self.lado})"

print([f.area() for f in [Cuadrado(2), Cuadrado(3)]])
""",
            "recursos": [
                ["Tutorial: clases", "https://docs.python.org/es/3/tutorial/classes.html"],
                ["dataclasses (docs)", "https://docs.python.org/es/3/library/dataclasses.html"],
                ["Modelo de datos: métodos especiales", "https://docs.python.org/es/3/reference/datamodel.html#special-method-names"],
                ["Real Python: Object-Oriented Programming in Python", "https://realpython.com/python3-object-oriented-programming/"],
                ["Real Python: Python's property()", "https://realpython.com/python-property/"],
            ],
            "ejercicios": [
                {
                    "id": "py-poo-1",
                    "titulo": "Clase Albergue (como DataLife)",
                    "enunciado": r"""
Crea la clase `Albergue`:

- `Albergue(nombre, capacidad)`.
- `registrar(persona)`: agrega una persona (str). Si está lleno lanza `ValueError`; si la persona ya está registrada, lanza `ValueError` también.
- `retirar(persona)`: la quita; si no está, lanza `KeyError`.
- Propiedad `disponibles` (solo lectura): cupos libres.
- `len(albergue)` devuelve cuántas personas hay y `"ana" in albergue` funciona.
- `repr(albergue)` devuelve `Albergue('Coliseo', 2/300)` (nombre, ocupación/capacidad).
""",
                    "inicial": "class Albergue:\n    def __init__(self, nombre, capacidad):\n        pass\n",
                    "pruebas": [
                        ["Registrar y contar", "a = Albergue('Coliseo', 300)\na.registrar('ana'); a.registrar('luis')\nassert len(a) == 2 and a.disponibles == 298"],
                        ["Operador in", "a = Albergue('X', 5)\na.registrar('eva')\nassert 'eva' in a and 'zoe' not in a"],
                        ["Lleno lanza ValueError", "a = Albergue('X', 1)\na.registrar('a')\ntry:\n    a.registrar('b'); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                        ["Duplicado lanza ValueError", "a = Albergue('X', 5)\na.registrar('a')\ntry:\n    a.registrar('a'); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                        ["Retirar", "a = Albergue('X', 5)\na.registrar('a'); a.retirar('a')\nassert len(a) == 0\ntry:\n    a.retirar('a'); raise AssertionError('debía lanzar KeyError')\nexcept KeyError:\n    pass"],
                        ["disponibles es solo lectura", "a = Albergue('X', 5)\ntry:\n    a.disponibles = 10; raise AssertionError('disponibles no debe poder asignarse')\nexcept AttributeError:\n    pass"],
                        ["repr", "a = Albergue('Coliseo', 300)\na.registrar('ana'); a.registrar('luis')\nassert repr(a) == \"Albergue('Coliseo', 2/300)\", f'obtuve {a!r}'"],
                    ],
                    "pistas": [
                        "Para guardar personas sin duplicados y buscar rápido, ¿qué colección conviene?",
                        "`@property` sin *setter* hace que asignar lance `AttributeError` automáticamente.",
                        "Los métodos especiales que necesitas son `__len__`, `__contains__` y `__repr__`. En el repr, `!r` pone las comillas.",
                    ],
                },
                {
                    "id": "py-poo-2",
                    "titulo": "Herencia: pasos de un pipeline",
                    "enunciado": r"""
Diseña una mini-jerarquía de pasos de transformación:

- Clase base `Paso` con método `aplicar(self, datos)` que lanza `NotImplementedError`, y `__call__` que llama a `aplicar` (así un paso se usa como función).
- `Filtrar(condicion)`: `aplicar` devuelve la lista de elementos que cumplen `condicion(x)`.
- `Mapear(funcion)`: devuelve la lista con `funcion(x)` aplicada a cada elemento.
- `Pipeline(*pasos)`: también es un `Paso`; su `aplicar` pasa los datos por cada paso en orden.

```
p = Pipeline(Filtrar(lambda x: x > 0), Mapear(lambda x: x * 10))
p([-1, 2, 3]) -> [20, 30]
```
""",
                    "inicial": "class Paso:\n    pass\n\n\nclass Filtrar(Paso):\n    pass\n\n\nclass Mapear(Paso):\n    pass\n\n\nclass Pipeline(Paso):\n    pass\n",
                    "pruebas": [
                        ["Pipeline completo", "p = Pipeline(Filtrar(lambda x: x > 0), Mapear(lambda x: x * 10))\nr = p([-1, 2, 3])\nassert r == [20, 30], f'obtuve {r}'"],
                        ["Herencia correcta", "assert issubclass(Filtrar, Paso) and issubclass(Mapear, Paso) and issubclass(Pipeline, Paso)"],
                        ["Paso base no implementado", "try:\n    Paso().aplicar([1]); raise AssertionError('debía lanzar NotImplementedError')\nexcept NotImplementedError:\n    pass"],
                        ["Pipelines anidados", "interno = Pipeline(Mapear(str.upper))\np = Pipeline(Filtrar(lambda s: len(s) > 1), interno)\nassert p(['a', 'bc', 'de']) == ['BC', 'DE']"],
                        ["Devuelve listas", "assert isinstance(Mapear(abs)([-1]), list)"],
                    ],
                    "pistas": [
                        "`__call__` se define una vez en la clase base y todas las subclases lo heredan.",
                        "Cada subclase guarda en `__init__` lo que necesita (la condición, la función o los pasos).",
                        "En `Pipeline.aplicar`, el resultado de un paso es la entrada del siguiente.",
                    ],
                    "consejos": ["Este patrón es el mismo de `sklearn.pipeline.Pipeline` y `torch.nn.Sequential`. Abre su código fuente en GitHub y busca dónde recorren los pasos."],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-stdlib",
            "titulo": "Librería estándar: collections, itertools, datetime",
            "nivel": "intermedio",
            "repos": ["Music-Analytics-ETL-Platform", "datalife", "PENGWIN_PelvicFracSeg"],
            "concepto": r"""
## `collections`
- `Counter(iterable)` cuenta; `.most_common(k)` da el top-k.
- `defaultdict(list)` crea la lista vacía al primer acceso.
- `deque` cola con `append`/`popleft` O(1); `deque(maxlen=n)` es una ventana deslizante.
- `namedtuple` tupla con nombres de campos.

## `itertools`
`chain`, `groupby` (¡requiere datos **ordenados** por la clave!), `islice`, `product`, `combinations`, `accumulate`, `pairwise` (3.10+).

## `datetime`
- `date`, `datetime`, `timedelta`. Parsear: `datetime.strptime("2024-03-01", "%Y-%m-%d")`; formatear: `.strftime(...)` o `.isoformat()`.
- `date.weekday()` → lunes = 0 … domingo = 6.
- Zonas horarias: `zoneinfo.ZoneInfo("America/Bogota")` (lo usaste en DataLife).
- Restar fechas da un `timedelta`; `.days` da los días.

## `functools`
`lru_cache`/`cache` (memoización), `partial`, `reduce`, `wraps` (lo verás en decoradores).
""",
            "ejemplo": r"""
from collections import Counter, defaultdict, deque
from datetime import date, datetime, timedelta
from itertools import groupby, accumulate

generos = ["rock", "pop", "rock", "jazz", "pop", "rock"]
print(Counter(generos).most_common(2))

ventas = [("2024-01", 10), ("2024-01", 5), ("2024-02", 7)]
for mes, grupo in groupby(ventas, key=lambda v: v[0]):
    print(mes, sum(c for _, c in grupo))

print(list(accumulate([1, 2, 3, 4])))     # suma acumulada

hoy = date(2024, 3, 15)
print(hoy.weekday(), hoy + timedelta(days=30), (date(2024, 12, 25) - hoy).days)
print(datetime.strptime("15/03/2024 08:30", "%d/%m/%Y %H:%M").isoformat())

ultimas = deque(maxlen=3)
for x in range(6):
    ultimas.append(x)
print(ultimas)
""",
            "recursos": [
                ["collections (docs)", "https://docs.python.org/es/3/library/collections.html"],
                ["itertools (docs) y sus recetas", "https://docs.python.org/es/3/library/itertools.html#itertools-recipes"],
                ["datetime: códigos de formato strftime/strptime", "https://docs.python.org/es/3/library/datetime.html#strftime-and-strptime-format-codes"],
                ["zoneinfo (docs)", "https://docs.python.org/es/3/library/zoneinfo.html"],
                ["Python Module of the Week (PyMOTW-3)", "https://pymotw.com/3/"],
            ],
            "ejercicios": [
                {
                    "id": "py-std-1",
                    "titulo": "Top artistas",
                    "enunciado": r"""
Recibes una lista de reproducciones (nombres de artista, con mayúsculas inconsistentes y espacios). Escribe `top_artistas(reproducciones, k)` que devuelva una lista de tuplas `(artista_normalizado, veces)` con los `k` más escuchados. Normaliza a minúsculas y sin espacios en los extremos. En empates, gana el que apareció primero.

```
top_artistas([" Shakira", "karol g", "SHAKIRA", "Bad Bunny", "Karol G "], 2)
-> [("shakira", 2), ("karol g", 2)]
```
""",
                    "inicial": "from collections import Counter\n\ndef top_artistas(reproducciones, k):\n    pass\n",
                    "pruebas": [
                        ["Ejemplo", "r = top_artistas([' Shakira', 'karol g', 'SHAKIRA', 'Bad Bunny', 'Karol G '], 2)\nassert r == [('shakira', 2), ('karol g', 2)], f'obtuve {r}'"],
                        ["k mayor que el total", "r = top_artistas(['a', 'b'], 5)\nassert r == [('a', 1), ('b', 1)], f'obtuve {r}'"],
                        ["Vacía", "assert top_artistas([], 3) == []"],
                    ],
                    "pistas": [
                        "Normaliza con una expresión generadora y pásala directo al `Counter`.",
                        "`most_common` respeta el orden de inserción en los empates.",
                    ],
                },
                {
                    "id": "py-std-2",
                    "titulo": "Días hábiles",
                    "enunciado": r"""
Escribe `dias_habiles(inicio, fin, festivos=())` que reciba fechas en texto `"YYYY-MM-DD"` y devuelva cuántos días de **lunes a viernes** hay entre `inicio` y `fin`, **ambos incluidos**, sin contar los `festivos` (también en texto).

```
dias_habiles("2024-03-01", "2024-03-10")                 -> 6
dias_habiles("2024-03-18", "2024-03-22", ["2024-03-25"]) -> 5
dias_habiles("2024-03-18", "2024-03-22", ["2024-03-19"]) -> 4
```
""",
                    "inicial": "from datetime import date, timedelta\n\ndef dias_habiles(inicio, fin, festivos=()):\n    pass\n",
                    "pruebas": [
                        ["Del 1 al 10 de marzo 2024", "r = dias_habiles('2024-03-01', '2024-03-10')\nassert r == 6, f'obtuve {r}'"],
                        ["Festivo fuera del rango", "assert dias_habiles('2024-03-18', '2024-03-22', ['2024-03-25']) == 5"],
                        ["Festivo dentro del rango", "assert dias_habiles('2024-03-18', '2024-03-22', ['2024-03-19']) == 4"],
                        ["Un sábado solo", "assert dias_habiles('2024-03-02', '2024-03-02') == 0"],
                        ["Rango de un año", "r = dias_habiles('2024-01-01', '2024-12-31')\nassert r == 262, f'obtuve {r}'"],
                    ],
                    "pistas": [
                        "`date.fromisoformat` convierte el texto a fecha.",
                        "Convierte los festivos a un `set` de fechas para buscar en O(1).",
                        "Recorre con un `timedelta(days=i)` desde el inicio. `weekday()` < 5 significa lunes a viernes.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-funcional",
            "titulo": "Funciones de orden superior y decoradores",
            "nivel": "avanzado",
            "repos": ["SistemaRAGMultimodal", "datalife"],
            "concepto": r"""
## Las funciones son objetos
Se pueden pasar como argumento, devolver y guardar en variables. `sorted(datos, key=funcion)`, `map`, `filter` y `functools.reduce` reciben funciones.

## Closures
Una función interna que **recuerda** variables de la función externa aunque esta ya haya terminado. Usa `nonlocal` para modificarlas.

## Decoradores
Un decorador es una función que recibe una función y devuelve otra:
```python
@mi_decorador
def f(...): ...
# equivale a: f = mi_decorador(f)
```
- Usa `functools.wraps` para conservar el nombre y docstring de la función original.
- **Decorador con parámetros** = una función que *devuelve* un decorador: `@reintentar(3)` → tres niveles de funciones.
- Casos reales: `tenacity.retry` (lo usaste en tu RAG), `@app.route` en Flask (DataLife), `@functools.lru_cache`, `@torch.no_grad()`.

## `lambda`
Funciones anónimas de una expresión. Úsalas para `key=` cortos; si necesitas nombre, usa `def`.
""",
            "ejemplo": r"""
import functools, time

def medir(func):
    @functools.wraps(func)
    def envoltura(*args, **kwargs):
        t0 = time.perf_counter()
        resultado = func(*args, **kwargs)
        print(f"{func.__name__} tardó {time.perf_counter() - t0:.4f}s")
        return resultado
    return envoltura

@medir
def suma_cuadrados(n):
    '''Suma de cuadrados hasta n.'''
    return sum(i * i for i in range(n))

print(suma_cuadrados(100000), suma_cuadrados.__name__, suma_cuadrados.__doc__)

def crear_contador():
    total = 0
    def incrementar():
        nonlocal total
        total += 1
        return total
    return incrementar

c = crear_contador()
print(c(), c(), c())
print(sorted(["ana", "Luis", "eva"], key=str.lower))
""",
            "recursos": [
                ["Glosario: decorador", "https://docs.python.org/es/3/glossary.html#term-decorator"],
                ["functools (wraps, lru_cache, partial)", "https://docs.python.org/es/3/library/functools.html"],
                ["PEP 318: decoradores", "https://peps.python.org/pep-0318/"],
                ["Real Python: Primer on Python Decorators", "https://realpython.com/primer-on-python-decorators/"],
                ["tenacity (la librería de reintentos de tu RAG)", "https://tenacity.readthedocs.io/en/latest/"],
            ],
            "ejercicios": [
                {
                    "id": "py-fun-1",
                    "titulo": "Decorador de reintentos",
                    "enunciado": r"""
Las APIs fallan. Escribe el decorador **con parámetros** `reintentar(veces, excepciones=(Exception,))`:

- Llama a la función; si lanza una de las `excepciones`, la vuelve a intentar hasta completar `veces` intentos **en total**.
- Si el último intento también falla, relanza la excepción original.
- Excepciones que no están en la tupla se propagan de inmediato.
- Debe conservar `__name__` y `__doc__` de la función decorada.
- Agrega a la función decorada un atributo `intentos` con el número de intentos usados en la **última** llamada.
""",
                    "inicial": "import functools\n\ndef reintentar(veces, excepciones=(Exception,)):\n    pass\n",
                    "pruebas": [
                        ["Éxito al tercer intento", "estado = {'n': 0}\n@reintentar(3)\ndef inestable():\n    estado['n'] += 1\n    if estado['n'] < 3:\n        raise ConnectionError('falló')\n    return 'ok'\nassert inestable() == 'ok' and estado['n'] == 3\nassert inestable.intentos == 3, f'intentos={getattr(inestable, \"intentos\", None)}'"],
                        ["Se rinde y relanza", "@reintentar(2)\ndef siempre_falla():\n    raise TimeoutError('x')\ntry:\n    siempre_falla(); raise AssertionError('debía relanzar TimeoutError')\nexcept TimeoutError:\n    pass\nassert siempre_falla.intentos == 2"],
                        ["Excepción no listada se propaga sin reintentar", "c = {'n': 0}\n@reintentar(5, excepciones=(ConnectionError,))\ndef f():\n    c['n'] += 1\n    raise KeyError('k')\ntry:\n    f()\nexcept KeyError:\n    pass\nassert c['n'] == 1, f'se llamó {c[\"n\"]} veces'"],
                        ["Conserva nombre y docstring", "@reintentar(2)\ndef descargar():\n    '''Descarga algo.'''\n    return 1\nassert descargar.__name__ == 'descargar' and descargar.__doc__ == 'Descarga algo.'"],
                        ["Pasa argumentos", "@reintentar(1)\ndef suma(a, b=0):\n    return a + b\nassert suma(2, b=3) == 5"],
                    ],
                    "pistas": [
                        "Son tres niveles: `reintentar(veces)` devuelve un `decorador(func)` que devuelve una `envoltura(*args, **kwargs)`.",
                        "Un `for` sobre los intentos con `try/except excepciones` dentro. Cuando funcione, `return` de inmediato.",
                        "Para relanzar en el último intento: dentro del `except`, si ya no quedan intentos, un `raise` sin argumentos relanza la excepción actual.",
                        "El atributo `intentos` se puede asignar a la envoltura misma: las funciones aceptan atributos.",
                    ],
                },
                {
                    "id": "py-fun-2",
                    "titulo": "Memoización a mano",
                    "enunciado": r"""
Escribe el decorador `memoizar(func)` que guarde en caché los resultados según los argumentos posicionales (asume que son *hashables*). Además:

- Expón el caché como atributo `func_decorada.cache` (un dict).
- Expón un método `func_decorada.limpiar()` que vacíe el caché.

Luego úsalo en `fib(n)` (Fibonacci recursivo, `fib(0)=0`, `fib(1)=1`) para que `fib(200)` sea instantáneo.

*No uses `functools.lru_cache` (la idea es entender cómo funciona por dentro).*
""",
                    "inicial": "import functools\n\ndef memoizar(func):\n    pass\n\n\n@memoizar\ndef fib(n):\n    pass\n",
                    "pruebas": [
                        ["fib(10)", "assert fib(10) == 55"],
                        ["fib(200) rápido", "import time\nt = time.time()\nr = fib(200)\nassert r == 280571172992510140037611932413038677189525, 'valor incorrecto'\nassert time.time() - t < 1"],
                        ["Caché visible", "fib.limpiar()\nfib(5)\nassert set(fib.cache) >= {(0,), (1,), (5,)}, f'claves: {list(fib.cache)[:6]}'"],
                        ["limpiar vacía el caché", "fib(3); fib.limpiar()\nassert len(fib.cache) == 0"],
                        ["No usa lru_cache", "assert not hasattr(fib, 'cache_info'), 'implementa el caché a mano'"],
                    ],
                    "pistas": [
                        "La clave del caché puede ser la tupla `args` completa.",
                        "Dentro de `fib`, las llamadas recursivas también pasan por el decorador porque el nombre `fib` ya apunta a la versión decorada.",
                        "Para `limpiar`, define una función interna que llame a `cache.clear()` y asígnala como atributo.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-iteradores",
            "titulo": "Protocolo de iteración y context managers",
            "nivel": "avanzado",
            "repos": ["PENGWIN_PelvicFracSeg", "Real-Time-Happiness-Prediction-Pipeline"],
            "concepto": r"""
## Protocolo de iteración
- Un **iterable** tiene `__iter__()` que devuelve un **iterador**.
- Un **iterador** tiene `__next__()` que devuelve el siguiente valor o lanza `StopIteration`.
- Si `__iter__` es un generador (usa `yield`), Python se encarga del resto. Así funcionan los `Dataset`/`DataLoader` de PyTorch por dentro.
- `yield from otro_iterable` delega en otro generador.

## Pipelines de generadores
Encadenar generadores (`leer → filtrar → transformar`) procesa flujos de datos sin cargarlos en memoria: la base del streaming (tu proyecto de Kafka).

## Context managers
Objetos usables con `with`. Implementan:
- `__enter__(self)`: se ejecuta al entrar; lo que devuelve se asigna a la variable del `as`.
- `__exit__(self, tipo, valor, traza)`: se ejecuta **siempre** al salir. Si devuelve `True` la excepción se suprime.

Atajo: `@contextlib.contextmanager` con un generador que hace `yield` una vez (lo de antes del `yield` es el enter; lo de después, en un `finally`, el exit).

Casos reales: `open`, conexiones a BD, `torch.no_grad()`, `torch.autocast`, transacciones de SQLAlchemy.
""",
            "ejemplo": r"""
import contextlib, time

class Cuenta:
    '''Iterable que se puede recorrer varias veces.'''
    def __init__(self, n):
        self.n = n
    def __iter__(self):
        for i in range(self.n):
            yield i

c = Cuenta(3)
print(list(c), list(c))      # se recorre dos veces sin problema

def numeros():
    yield from range(3)
    yield from "ab"
print(list(numeros()))

@contextlib.contextmanager
def etapa(nombre):
    print(f"[{nombre}] inicio")
    t0 = time.perf_counter()
    try:
        yield nombre.upper()
    finally:
        print(f"[{nombre}] fin en {time.perf_counter() - t0:.3f}s")

with etapa("extract") as e:
    print("dentro de", e)
""",
            "recursos": [
                ["Tipos de iteradores (docs)", "https://docs.python.org/es/3/library/stdtypes.html#iterator-types"],
                ["contextlib (docs)", "https://docs.python.org/es/3/library/contextlib.html"],
                ["Generator Tricks for Systems Programmers (David Beazley)", "https://www.dabeaz.com/generators/"],
                ["Real Python: Context Managers and the with Statement", "https://realpython.com/python-with-statement/"],
                ["PEP 343: la sentencia with", "https://peps.python.org/pep-0343/"],
            ],
            "ejercicios": [
                {
                    "id": "py-it-1",
                    "titulo": "Ventana deslizante",
                    "enunciado": r"""
Escribe la clase `Ventanas(datos, tamano, paso=1)` que sea **iterable** y produzca tuplas de `tamano` elementos consecutivos, avanzando `paso` posiciones cada vez. Solo ventanas completas.

- Debe poder recorrerse **varias veces**.
- `datos` es una secuencia (lista/tupla).

```
list(Ventanas([1, 2, 3, 4, 5], 3))          -> [(1, 2, 3), (2, 3, 4), (3, 4, 5)]
list(Ventanas([1, 2, 3, 4, 5, 6], 2, 2))    -> [(1, 2), (3, 4), (5, 6)]
```
""",
                    "inicial": "class Ventanas:\n    def __init__(self, datos, tamano, paso=1):\n        pass\n",
                    "pruebas": [
                        ["Paso 1", "r = list(Ventanas([1, 2, 3, 4, 5], 3))\nassert r == [(1, 2, 3), (2, 3, 4), (3, 4, 5)], f'obtuve {r}'"],
                        ["Paso 2", "assert list(Ventanas([1, 2, 3, 4, 5, 6], 2, 2)) == [(1, 2), (3, 4), (5, 6)]"],
                        ["Se puede recorrer dos veces", "v = Ventanas([1, 2, 3], 2)\nassert list(v) == list(v) == [(1, 2), (2, 3)]"],
                        ["Tamaño mayor que los datos", "assert list(Ventanas([1, 2], 5)) == []"],
                        ["Paso que no encaja", "assert list(Ventanas([1, 2, 3, 4, 5], 2, 3)) == [(1, 2), (4, 5)]"],
                    ],
                    "pistas": [
                        "Si `__iter__` es un generador (tiene `yield`), cada llamada a `iter()` crea un recorrido nuevo.",
                        "`range(inicio, fin, paso)` puede darte las posiciones de inicio de cada ventana. Calcula bien el `fin`.",
                    ],
                },
                {
                    "id": "py-it-2",
                    "titulo": "Context manager de transacción",
                    "enunciado": r"""
Simula una transacción sobre un dict. Escribe la clase `Transaccion(datos)`:

- Al entrar (`with Transaccion(d) as t:`), `t` es una **copia** de `d` sobre la que trabajas.
- Si el bloque termina sin errores, los cambios de `t` se aplican a `d` (commit): `d` debe quedar igual a `t` (mismo objeto `d`, modificado).
- Si hay una excepción, `d` queda intacto (rollback) y la excepción **se propaga**.
- Además, la clase cuenta en el atributo de clase `Transaccion.commits` cuántas transacciones exitosas hubo.
""",
                    "inicial": "class Transaccion:\n    commits = 0\n\n    def __init__(self, datos):\n        pass\n",
                    "pruebas": [
                        ["Commit aplica cambios", "Transaccion.commits = 0\nd = {'a': 1}\nwith Transaccion(d) as t:\n    t['b'] = 2\n    t['a'] = 10\nassert d == {'a': 10, 'b': 2}, f'd={d}'\nassert Transaccion.commits == 1"],
                        ["Rollback si hay error", "d = {'a': 1}\ntry:\n    with Transaccion(d) as t:\n        t['a'] = 99\n        raise RuntimeError('fallo')\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError('la excepción debía propagarse')\nassert d == {'a': 1}, f'd={d}'"],
                        ["Commit modifica el mismo objeto", "d = {'x': 0}\nalias = d\nwith Transaccion(d) as t:\n    del t['x']\nassert alias is d and alias == {}, f'alias={alias}'"],
                        ["Contador solo cuenta éxitos", "Transaccion.commits = 0\ntry:\n    with Transaccion({}):\n        raise ValueError\nexcept ValueError:\n    pass\nwith Transaccion({}):\n    pass\nassert Transaccion.commits == 1"],
                    ],
                    "pistas": [
                        "`__exit__` recibe `(tipo, valor, traza)`; si `tipo` es `None`, no hubo error.",
                        "Para modificar el dict original *en el lugar*: vacíalo y actualízalo con el contenido de la copia (`clear` y `update`).",
                        "Si `__exit__` devuelve algo falso (o nada), la excepción se propaga sola.",
                    ],
                },
            ],
        },
        # ------------------------------------------------------------------
        {
            "id": "py-profesional",
            "titulo": "Código profesional: typing, logging y pruebas",
            "nivel": "avanzado",
            "repos": ["ETL_Class", "datalife", "Healthcare-Data-Warehouse-ETL-Pipeline"],
            "concepto": r"""
## Type hints
```python
from typing import Iterable

def promedio(valores: Iterable[float], *, redondeo: int | None = None) -> float: ...
```
- No cambian la ejecución; los revisa una herramienta como **mypy** o tu IDE.
- `list[int]`, `dict[str, float]`, `X | None` (3.10+), `Callable[[int], str]`, `TypedDict`, `Protocol`.

## Logging (no `print`)
En tus ETL usaste `logging`. Lo básico:
```python
logger = logging.getLogger(__name__)
logger.info("cargadas %d filas", n)     # formato perezoso con %
```
- Niveles: DEBUG < INFO < WARNING < ERROR < CRITICAL.
- Se configura **una vez** en el punto de entrada (`basicConfig` o handlers), nunca dentro de las librerías.
- Un `Handler` decide a dónde va (consola, archivo, `StringIO`); un `Formatter` decide el formato.

## Pruebas con pytest
- Funciones `test_*` con `assert` simples.
- `pytest.raises(ValueError)` para errores esperados; `@pytest.mark.parametrize` para muchos casos.
- Una buena prueba **falla** cuando el código está mal. Eso es lo que vas a practicar: escribir pruebas que detecten errores (*mutation testing*).
""",
            "ejemplo": r"""
import io
import logging

buffer = io.StringIO()
logger = logging.getLogger("demo.etl")
logger.setLevel(logging.DEBUG)
handler = logging.StreamHandler(buffer)
handler.setFormatter(logging.Formatter("%(levelname)s | %(name)s | %(message)s"))
logger.addHandler(handler)

logger.debug("conectando…")
logger.info("leídas %d filas de %s", 1200, "pacientes.csv")
logger.warning("hay %d nulos", 3)
print(buffer.getvalue())

def area(base: float, altura: float) -> float:
    '''Área de un triángulo.'''
    return base * altura / 2

print(area.__annotations__)
""",
            "recursos": [
                ["typing (docs)", "https://docs.python.org/es/3/library/typing.html"],
                ["Logging HOWTO (docs oficiales)", "https://docs.python.org/es/3/howto/logging.html"],
                ["pytest: Get started", "https://docs.pytest.org/en/stable/getting-started.html"],
                ["mypy: cheat sheet de type hints", "https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html"],
                ["PEP 8: guía de estilo", "https://peps.python.org/pep-0008/"],
                ["The Hitchhiker's Guide to Python: Testing", "https://docs.python-guide.org/writing/tests/"],
            ],
            "ejercicios": [
                {
                    "id": "py-pro-1",
                    "titulo": "Escribe pruebas que atrapen errores",
                    "enunciado": r"""
La función `normalizar_telefono(texto)` (ya definida en la preparación, no la ves) debe:
- quitar espacios, guiones y paréntesis,
- quitar el prefijo `+57` o `57` si el resultado tiene 12 dígitos empezando por 57,
- devolver los 10 dígitos de un celular colombiano (empieza por `3`),
- lanzar `ValueError` si el resultado no tiene 10 dígitos o no empieza por `3`.

Escribe **funciones de prueba** `test_...` (al menos 4) usando `assert` que verifiquen ese comportamiento. Las vamos a correr contra la versión correcta (todas deben pasar) y contra **5 versiones con errores** (cada una debe ser detectada por al menos una de tus pruebas).

Para probar que algo lanza `ValueError` sin pytest, usa `try/except` o define tu propia ayuda.
""",
                    "preparacion": "import re as _re\n\ndef _correcta(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.isdigit() or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m1(texto):\n    d = _re.sub(r'[\\s\\-]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m2(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if texto.strip().startswith('+57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m3(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    return d\n\ndef _m4(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10:\n        raise ValueError(texto)\n    return d\n\ndef _m5(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return int(d)\n\nnormalizar_telefono = _correcta\n\ndef _correr_tests(ns, impl):\n    ns['normalizar_telefono'] = impl\n    fallos = []\n    for nombre, f in list(ns.items()):\n        if nombre.startswith('test_') and callable(f):\n            f.__globals__['normalizar_telefono'] = impl\n            try:\n                f()\n            except Exception as e:\n                fallos.append(nombre)\n    ns['normalizar_telefono'] = _correcta\n    for nombre, f in list(ns.items()):\n        if nombre.startswith('test_') and callable(f):\n            f.__globals__['normalizar_telefono'] = _correcta\n    return fallos\n",
                    "inicial": "# normalizar_telefono ya existe. Escribe tus pruebas:\n\ndef test_formato_con_espacios():\n    pass\n",
                    "pruebas": [
                        ["Escribiste al menos 4 pruebas", "n = [k for k in globals() if k.startswith('test_')]\nassert len(n) >= 4, f'solo hay {len(n)} funciones test_'"],
                        ["Todas pasan con la versión correcta", "f = _correr_tests(globals(), _correcta)\nassert not f, f'estas pruebas fallan con la versión CORRECTA: {f}'"],
                        ["Detecta error 1 (no quita paréntesis ni +)", "assert _correr_tests(globals(), _m1), 'ninguna prueba detectó el error 1'"],
                        ["Detecta error 2 (solo quita el prefijo si viene con +)", "assert _correr_tests(globals(), _m2), 'ninguna prueba detectó el error 2'"],
                        ["Detecta error 3 (nunca valida)", "assert _correr_tests(globals(), _m3), 'ninguna prueba detectó el error 3'"],
                        ["Detecta error 4 (no revisa que empiece por 3)", "assert _correr_tests(globals(), _m4), 'ninguna prueba detectó el error 4'"],
                        ["Detecta error 5 (devuelve int)", "assert _correr_tests(globals(), _m5), 'ninguna prueba detectó el error 5'"],
                    ],
                    "pistas": [
                        "Piensa en casos de **cada regla** del enunciado: formatos con símbolos, con prefijo, inválidos.",
                        "Un número como `3057123456` empieza por 3 pero también por… ¿qué pasa con el prefijo si no tiene 12 dígitos?",
                        "Verifica también el **tipo** del resultado, no solo el valor.",
                        "Para errores: `try: f(x)` / `except ValueError: pass` / `else: raise AssertionError(...)`.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "py-pro-2",
                    "titulo": "Logger configurado y funciones tipadas",
                    "enunciado": r"""
1. Escribe `crear_logger(nombre, destino)` que devuelva un `logging.Logger` con nivel `INFO`, que escriba en el stream `destino` (un `StringIO` en las pruebas) con el formato `NIVEL - nombre - mensaje` (por ejemplo `WARNING - etl - 3 nulos`). Si se llama dos veces con el mismo nombre **no debe duplicar** mensajes. No debe propagar al logger raíz.

2. Escribe `limpiar_montos(valores: list[str], logger: logging.Logger) -> list[float]` con **type hints** y docstring: convierte cada texto a float (acepta `"1.234,50"` estilo colombiano → `1234.5`); los que no se puedan convertir se omiten y se registra un `WARNING` con el texto `monto inválido: <valor>`.
""",
                    "inicial": "import logging\n\ndef crear_logger(nombre, destino):\n    pass\n\n\ndef limpiar_montos(valores, logger):\n    pass\n",
                    "pruebas": [
                        ["Formato del logger", "import io\nb = io.StringIO()\nlg = crear_logger('etl_a', b)\nlg.warning('3 nulos')\nassert b.getvalue() == 'WARNING - etl_a - 3 nulos\\n', repr(b.getvalue())"],
                        ["Nivel INFO (DEBUG no sale)", "import io\nb = io.StringIO()\nlg = crear_logger('etl_b', b)\nlg.debug('oculto'); lg.info('visible')\nassert 'oculto' not in b.getvalue() and 'visible' in b.getvalue()"],
                        ["No duplica handlers", "import io\nb = io.StringIO()\ncrear_logger('etl_c', b)\nlg = crear_logger('etl_c', b)\nlg.info('una vez')\nassert b.getvalue().count('una vez') == 1, repr(b.getvalue())"],
                        ["No propaga", "import io\nassert crear_logger('etl_d', io.StringIO()).propagate is False"],
                        ["limpiar_montos convierte", "import io\nlg = crear_logger('etl_e', io.StringIO())\nr = limpiar_montos(['1.234,50', '20', '3,5'], lg)\nassert r == [1234.5, 20.0, 3.5], f'obtuve {r}'"],
                        ["limpiar_montos registra inválidos", "import io\nb = io.StringIO()\nlg = crear_logger('etl_f', b)\nr = limpiar_montos(['10', 'abc'], lg)\nassert r == [10.0] and 'WARNING - etl_f - monto inválido: abc' in b.getvalue(), repr(b.getvalue())"],
                        ["Type hints y docstring", "a = limpiar_montos.__annotations__\nassert 'valores' in a and 'logger' in a and 'return' in a, f'anotaciones: {a}'\nassert limpiar_montos.__doc__, 'falta docstring'"],
                    ],
                    "pistas": [
                        "`logging.getLogger(nombre)` siempre devuelve el mismo objeto para el mismo nombre: revisa si ya tiene handlers antes de agregar otro.",
                        "El formato usa los atributos `%(levelname)s`, `%(name)s` y `%(message)s`.",
                        "Para el formato colombiano: primero quita los puntos de miles y luego cambia la coma decimal por punto.",
                    ],
                },
            ],
        },
    ],
}
