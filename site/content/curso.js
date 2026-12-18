/* Generado por tools/build.py desde contenido/. No editar a mano. */
window.CURSO.modulos = [
 {
  "id": "python",
  "titulo": "Python",
  "icono": "🐍",
  "lecciones": [
   {
    "id": "py-tipos",
    "titulo": "Variables, tipos y operadores",
    "nivel": "basico",
    "repos": [
     "Estadistica",
     "ETL_Class"
    ],
    "concepto": "\n## ¿Qué estás repasando?\nTodo en Python es un **objeto** con un **tipo**. Las variables son *nombres* que apuntan a objetos, no cajas que los contienen.\n\n| Tipo | Ejemplo | Mutable |\n|---|---|---|\n| `int` | `42` | no |\n| `float` | `3.14`, `1e-3` | no |\n| `bool` | `True`, `False` (son subclase de `int`) | no |\n| `str` | `\"hola\"` | no |\n| `NoneType` | `None` | no |\n\n## Operadores que más se olvidan\n- `/` siempre devuelve `float`; `//` es división entera (redondea hacia abajo); `%` es el residuo.\n- `**` es potencia. `divmod(a, b)` devuelve `(a // b, a % b)` de una vez.\n- `round(x, n)` redondea con *redondeo bancario* (`round(2.5) == 2`).\n- Comparaciones encadenadas: `0 <= x < 10` es válido y muy legible.\n- `is` compara **identidad** (mismo objeto); `==` compara **valor**. Usa `is` solo con `None`, `True`, `False`.\n\n## Conversión de tipos\n`int(\"42\")`, `float(\"3.5\")`, `str(10)`, `bool(0)`. Ojo: `int(\"3.5\")` lanza `ValueError`; `int(3.9)` trunca a `3`.\n\n## Floats: no compares con `==`\n`0.1 + 0.2 == 0.3` es `False` por la representación binaria. Para comparar usa `math.isclose`.\n\n## Errores comunes\n- Mezclar `str` y números: `\"Edad: \" + 5` falla. Usa f-strings: `f\"Edad: {edad}\"`.\n- Formatear decimales: `f\"{valor:.2f}\"`, miles: `f\"{n:,}\"`, porcentaje: `f\"{p:.1%}\"`.\n",
    "ejemplo": "\n# Ejecuta y cambia los valores para ver qué pasa\ndistancia_km = 42.195\ntiempo_min = 185\n\nritmo = tiempo_min / distancia_km          # float\nhoras, minutos = divmod(tiempo_min, 60)    # división entera y residuo a la vez\n\nprint(type(ritmo), type(horas))\nprint(f\"Ritmo: {ritmo:.2f} min/km\")\nprint(f\"Tiempo: {horas} h {minutos} min\")\nprint(\"¿Entre 3 y 4 horas?\", 180 <= tiempo_min < 240)\n\nimport math\nprint(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))\nprint(round(2.5), round(3.5), round(2.675, 2))   # ¡sorpresa!\n",
    "recursos": [
     [
      "Tutorial oficial: Python como calculadora",
      "https://docs.python.org/es/3/tutorial/introduction.html"
     ],
     [
      "Tipos integrados (docs oficiales)",
      "https://docs.python.org/es/3/library/stdtypes.html"
     ],
     [
      "Formato de cadenas: mini-lenguaje de format",
      "https://docs.python.org/es/3/library/string.html#format-specification-mini-language"
     ],
     [
      "Aritmética de punto flotante: problemas y limitaciones",
      "https://docs.python.org/es/3/tutorial/floatingpoint.html"
     ],
     [
      "Real Python: Python's f-strings",
      "https://realpython.com/python-f-strings/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-tipos-1",
      "titulo": "Segundos a h:m:s",
      "enunciado": "\nEscribe la función `segundos_a_hms(segundos)` que recibe un entero de segundos y devuelve una **cadena** con formato `HH:MM:SS` (siempre dos dígitos por parte).\n\n```\nsegundos_a_hms(3725)  -> \"01:02:05\"\nsegundos_a_hms(59)    -> \"00:00:59\"\nsegundos_a_hms(90061) -> \"25:01:01\"\n```\n",
      "inicial": "def segundos_a_hms(segundos):\n    # tu código aquí\n    pass\n",
      "pruebas": [
       [
        "3725 segundos",
        "r = segundos_a_hms(3725)\nassert r == '01:02:05', f'esperaba \"01:02:05\", obtuve {r!r}'"
       ],
       [
        "Menos de un minuto",
        "r = segundos_a_hms(59)\nassert r == '00:00:59', f'obtuve {r!r}'"
       ],
       [
        "Cero",
        "r = segundos_a_hms(0)\nassert r == '00:00:00', f'obtuve {r!r}'"
       ],
       [
        "Más de 24 horas",
        "r = segundos_a_hms(90061)\nassert r == '25:01:01', f'obtuve {r!r}'"
       ],
       [
        "Devuelve str",
        "assert isinstance(segundos_a_hms(10), str), 'debe devolver una cadena'"
       ]
      ],
      "pistas": [
       "Piensa en cuántos segundos tiene una hora y cuántos un minuto. Hay una función integrada que te da el cociente y el residuo a la vez.",
       "Para rellenar con ceros a la izquierda revisa el *format specification mini-language*: el ancho y el carácter de relleno.",
       "Puedes encadenar dos divisiones: primero separas las horas, luego del residuo separas minutos y segundos."
      ],
      "consejos": [
       "Compara tu versión con la del módulo `datetime.timedelta`: ¿qué devuelve `str(timedelta(seconds=3725))`?"
      ]
     },
     {
      "id": "py-tipos-2",
      "titulo": "Comparar floats con tolerancia",
      "enunciado": "\nEn un ETL a veces tienes que verificar que dos totales coinciden aunque vengan de cálculos distintos.\n\nEscribe `totales_coinciden(a, b, tolerancia=1e-9)` que devuelva `True` si `a` y `b` son \"iguales\" dentro de una **tolerancia relativa** dada, y `False` si no.\n\n```\ntotales_coinciden(0.1 + 0.2, 0.3)          -> True\ntotales_coinciden(100.0, 100.5)            -> False\ntotales_coinciden(100.0, 100.5, 0.01)      -> True\n```\n",
      "inicial": "def totales_coinciden(a, b, tolerancia=1e-9):\n    pass\n",
      "pruebas": [
       [
        "0.1 + 0.2 vs 0.3",
        "assert totales_coinciden(0.1 + 0.2, 0.3) is True"
       ],
       [
        "Diferentes",
        "assert totales_coinciden(100.0, 100.5) is False"
       ],
       [
        "Con tolerancia 1%",
        "assert totales_coinciden(100.0, 100.5, 0.01) is True"
       ],
       [
        "Números grandes",
        "assert totales_coinciden(1e12, 1e12 + 1) is True"
       ],
       [
        "Devuelve bool",
        "assert isinstance(totales_coinciden(1, 2), bool)"
       ]
      ],
      "pistas": [
       "No reinventes la rueda: el módulo `math` tiene una función pensada exactamente para esto.",
       "Lee en la documentación la diferencia entre `rel_tol` y `abs_tol`."
      ]
     }
    ]
   },
   {
    "id": "py-cadenas",
    "titulo": "Cadenas de texto",
    "nivel": "basico",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "ODS3_SUICIDIO_Y_CONSUMO"
    ],
    "concepto": "\n## Cadenas (`str`)\nSon **inmutables**: cada método devuelve una cadena nueva. En tus ETL (Healthcare, ODS3) las limpiaste muchísimo con `strip`, `lower` y `unicodedata`.\n\n## Métodos esenciales\n| Método | Para qué |\n|---|---|\n| `strip()`, `lstrip()`, `rstrip()` | quitar espacios (o caracteres dados) en los extremos |\n| `lower()`, `upper()`, `title()`, `casefold()` | mayúsculas/minúsculas (`casefold` es más agresivo para comparar) |\n| `split(sep)`, `\"sep\".join(lista)` | partir y unir |\n| `replace(a, b)` | reemplazar |\n| `startswith`, `endswith`, `in` | buscar |\n| `isdigit()`, `isalpha()`, `isspace()` | validar |\n\n## Slicing\n`s[inicio:fin:paso]` — `s[::-1]` invierte, `s[-3:]` toma los últimos 3.\n\n## Unicode y tildes\nUna letra con tilde puede representarse como un solo carácter (`á`) o como `a` + tilde combinante. `unicodedata.normalize(\"NFKD\", s)` separa las tildes y después puedes filtrar los caracteres combinantes (`unicodedata.combining(c)`).\n\n## Errores comunes\n- `split()` sin argumentos ya colapsa espacios múltiples; `split(\" \")` no.\n- Concatenar con `+` dentro de un bucle es lento: usa `join`.\n",
    "ejemplo": "\nimport unicodedata\n\ntexto = \"  Hola,   MUNDO  cruel  \"\nprint(repr(texto.strip()))\nprint(texto.split())            # colapsa espacios\nprint(texto.split(\" \")[:5])     # ¡no colapsa!\nprint(\"-\".join([\"a\", \"b\", \"c\"]))\nprint(\"python\"[::-1], \"python\"[-3:])\n\npalabra = \"canción\"\ndescompuesta = unicodedata.normalize(\"NFKD\", palabra)\nprint(len(palabra), len(descompuesta))          # 7 vs 8: la tilde quedó aparte\nfor c in descompuesta:\n    print(repr(c), unicodedata.name(c), unicodedata.combining(c))\n",
    "recursos": [
     [
      "Métodos de str (docs oficiales)",
      "https://docs.python.org/es/3/library/stdtypes.html#string-methods"
     ],
     [
      "unicodedata (docs oficiales)",
      "https://docs.python.org/es/3/library/unicodedata.html"
     ],
     [
      "Unicode HOWTO",
      "https://docs.python.org/es/3/howto/unicode.html"
     ],
     [
      "Real Python: Strings and Character Data",
      "https://realpython.com/python-strings/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-cadenas-1",
      "titulo": "Normalizar nombres",
      "enunciado": "\nLos nombres llegan sucios desde un formulario. Escribe `normalizar_nombre(nombre)` que:\n1. quite espacios al inicio y al final,\n2. colapse espacios múltiples internos en uno solo,\n3. deje cada palabra con la primera letra en mayúscula y el resto en minúscula.\n\n```\nnormalizar_nombre(\"  jUAN   camilo  HOYOS \") -> \"Juan Camilo Hoyos\"\nnormalizar_nombre(\"ana\")                     -> \"Ana\"\n```\n",
      "inicial": "def normalizar_nombre(nombre):\n    pass\n",
      "pruebas": [
       [
        "Espacios y mayúsculas mezcladas",
        "r = normalizar_nombre('  jUAN   camilo  HOYOS ')\nassert r == 'Juan Camilo Hoyos', f'obtuve {r!r}'"
       ],
       [
        "Una palabra",
        "r = normalizar_nombre('ana')\nassert r == 'Ana', f'obtuve {r!r}'"
       ],
       [
        "Tabs y saltos",
        "r = normalizar_nombre('\\tmaria\\n  lopez')\nassert r == 'Maria Lopez', f'obtuve {r!r}'"
       ],
       [
        "Cadena vacía",
        "r = normalizar_nombre('   ')\nassert r == '', f'obtuve {r!r}'"
       ]
      ],
      "pistas": [
       "Hay un método que parte por *cualquier* espacio en blanco y descarta los vacíos si no le pasas argumento.",
       "Después de partir, piensa cómo volver a unir las palabras con un solo espacio.",
       "Revisa qué hace `str.title()` y si te sirve o prefieres `capitalize()` palabra por palabra."
      ]
     },
     {
      "id": "py-cadenas-2",
      "titulo": "Quitar tildes (como en tu ETL)",
      "enunciado": "\nEscribe `quitar_tildes(texto)` que elimine tildes y diéresis pero conserve todo lo demás (la `ñ` se convierte en `n`).\n\n```\nquitar_tildes(\"Bogotá D.C.\")      -> \"Bogota D.C.\"\nquitar_tildes(\"Pingüino Ñandú\")   -> \"Pinguino Nandu\"\n```\n",
      "inicial": "import unicodedata\n\ndef quitar_tildes(texto):\n    pass\n",
      "pruebas": [
       [
        "Bogotá",
        "r = quitar_tildes('Bogotá D.C.')\nassert r == 'Bogota D.C.', f'obtuve {r!r}'"
       ],
       [
        "Diéresis y eñe",
        "r = quitar_tildes('Pingüino Ñandú')\nassert r == 'Pinguino Nandu', f'obtuve {r!r}'"
       ],
       [
        "Sin tildes no cambia",
        "r = quitar_tildes('Cali 2024!')\nassert r == 'Cali 2024!', f'obtuve {r!r}'"
       ],
       [
        "Todas las vocales",
        "r = quitar_tildes('áéíóú ÁÉÍÓÚ')\nassert r == 'aeiou AEIOU', f'obtuve {r!r}'"
       ]
      ],
      "pistas": [
       "Primero descompón el texto con la forma de normalización que separa letra y tilde.",
       "Luego quédate solo con los caracteres que **no** son combinantes. Mira la función `unicodedata.combining`.",
       "Une los caracteres que quedaron. Una expresión generadora dentro de `join` queda en una línea."
      ],
      "consejos": [
       "En pandas, lo mismo se hace vectorizado con `Series.str.normalize('NFKD')` y luego `.str.encode('ascii', 'ignore').str.decode('ascii')`. ¿Qué diferencia hay entre ambos enfoques con caracteres como `ß`?"
      ]
     },
     {
      "id": "py-cadenas-3",
      "titulo": "¿Es palíndromo?",
      "enunciado": "\nEscribe `es_palindromo(frase)` que devuelva `True` si la frase se lee igual al derecho y al revés, **ignorando** mayúsculas, espacios y signos de puntuación (solo cuentan letras y dígitos).\n\n```\nes_palindromo(\"Anita lava la tina\")  -> True\nes_palindromo(\"Yo hago yoga, ¡hoy!\") -> True\nes_palindromo(\"Python\")              -> False\n```\n",
      "inicial": "def es_palindromo(frase):\n    pass\n",
      "pruebas": [
       [
        "Anita lava la tina",
        "assert es_palindromo('Anita lava la tina') is True"
       ],
       [
        "Con puntuación",
        "assert es_palindromo('Yo hago yoga, ¡hoy!') is True"
       ],
       [
        "No palíndromo",
        "assert es_palindromo('Python') is False"
       ],
       [
        "Con números",
        "assert es_palindromo('12-321') is True"
       ]
      ],
      "pistas": [
       "Primero filtra la frase: hay un método de str que dice si un carácter es letra o dígito.",
       "Recuerda el slicing con paso negativo."
      ]
     }
    ]
   },
   {
    "id": "py-colecciones",
    "titulo": "Listas, tuplas, sets y diccionarios",
    "nivel": "basico",
    "repos": [
     "ETL_Class",
     "datalife"
    ],
    "concepto": "\n## Las cuatro colecciones\n| | Ordenada | Mutable | Duplicados | Uso típico |\n|---|---|---|---|---|\n| `list` | sí | sí | sí | secuencias que cambian |\n| `tuple` | sí | no | sí | registros fijos, claves de dict |\n| `set` | no | sí | no | pertenencia rápida, quitar duplicados |\n| `dict` | sí (por inserción) | sí | claves únicas | mapear clave → valor |\n\n## Complejidad (importa en datos)\n- `x in lista` es **O(n)**; `x in set` y `clave in dict` son **O(1)** en promedio.\n- `lista.append` es O(1); `lista.insert(0, x)` es O(n) (para eso existe `collections.deque`).\n\n## Diccionarios\n- `d.get(k, defecto)` evita `KeyError`.\n- `d.setdefault(k, [])` y `collections.defaultdict` sirven para agrupar.\n- `d.items()` recorre pares; desde 3.9 puedes unir con `d1 | d2`.\n\n## Desempaquetado\n`a, b = b, a` intercambia; `primero, *resto = lista`; `for clave, valor in d.items()`.\n\n## Copias\n`b = a` **no copia**: los dos nombres apuntan al mismo objeto. `a.copy()` o `list(a)` hace copia superficial; `copy.deepcopy` copia anidados.\n",
    "ejemplo": "\ninventario = {\"agua\": 120, \"arroz\": 40}\ninventario[\"mantas\"] = 15\nprint(inventario.get(\"aceite\", 0))\n\n# set: operaciones de conjuntos\nllegaron = {\"ana\", \"luis\", \"eva\"}\nregistrados = {\"ana\", \"eva\", \"sofia\"}\nprint(llegaron & registrados, llegaron - registrados, llegaron | registrados)\n\n# agrupar con setdefault\npersonas = [(\"Cali\", \"ana\"), (\"Palmira\", \"luis\"), (\"Cali\", \"eva\")]\npor_ciudad = {}\nfor ciudad, nombre in personas:\n    por_ciudad.setdefault(ciudad, []).append(nombre)\nprint(por_ciudad)\n\n# copia vs referencia\na = [1, 2, 3]\nb = a\nb.append(99)\nprint(a)   # ¡a también cambió!\n",
    "recursos": [
     [
      "Tutorial: estructuras de datos",
      "https://docs.python.org/es/3/tutorial/datastructures.html"
     ],
     [
      "Complejidad temporal de operaciones (Python Wiki)",
      "https://wiki.python.org/moin/TimeComplexity"
     ],
     [
      "Real Python: Dictionaries in Python",
      "https://realpython.com/python-dicts/"
     ],
     [
      "Real Python: Sets in Python",
      "https://realpython.com/python-sets/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-col-1",
      "titulo": "Frecuencia de palabras",
      "enunciado": "\nEscribe `frecuencias(texto)` que devuelva un **diccionario** `{palabra: veces}` contando palabras en minúscula. Las palabras están separadas por espacios; ignora los signos `.,;:!?` pegados a las palabras.\n\n```\nfrecuencias(\"El perro y el gato. ¡El fin!\")\n-> {\"el\": 3, \"perro\": 1, \"y\": 1, \"gato\": 1, \"¡el\": ...}  ✗  (cuidado con \"¡\")\n```\nConsidera también `¡` y `¿` como signos a ignorar. Resultado esperado: `{\"el\": 3, \"perro\": 1, \"y\": 1, \"gato\": 1, \"fin\": 1}`.\n\n*No uses `collections.Counter` todavía (lo verás en la lección de librería estándar).*\n",
      "inicial": "def frecuencias(texto):\n    pass\n",
      "pruebas": [
       [
        "Ejemplo del enunciado",
        "r = frecuencias('El perro y el gato. ¡El fin!')\nassert r == {'el': 3, 'perro': 1, 'y': 1, 'gato': 1, 'fin': 1}, f'obtuve {r}'"
       ],
       [
        "Texto vacío",
        "assert frecuencias('') == {}"
       ],
       [
        "Devuelve dict",
        "assert type(frecuencias('a b a')) is dict"
       ]
      ],
      "pistas": [
       "Parte el texto en palabras; a cada palabra quítale los signos de los extremos. `strip` acepta una cadena con los caracteres a quitar.",
       "Para contar sin `if clave in dict`, revisa qué hace el segundo argumento de `dict.get`, o investiga `collections.Counter`.",
       "Si una palabra queda vacía después de limpiar, no la cuentes."
      ]
     },
     {
      "id": "py-col-2",
      "titulo": "Quitar duplicados conservando el orden",
      "enunciado": "\nEscribe `unicos_en_orden(items)` que devuelva una **lista** sin duplicados, manteniendo el orden de la **primera aparición**.\n\n```\nunicos_en_orden([3, 1, 3, 2, 1]) -> [3, 1, 2]\nunicos_en_orden([\"b\", \"a\", \"b\"]) -> [\"b\", \"a\"]\n```\nDebe ser eficiente: con 100 000 elementos no debe tardar.\n",
      "inicial": "def unicos_en_orden(items):\n    pass\n",
      "pruebas": [
       [
        "Números",
        "r = unicos_en_orden([3, 1, 3, 2, 1])\nassert r == [3, 1, 2], f'obtuve {r}'"
       ],
       [
        "Cadenas",
        "assert unicos_en_orden(['b', 'a', 'b']) == ['b', 'a']"
       ],
       [
        "Vacía",
        "assert unicos_en_orden([]) == []"
       ],
       [
        "Rendimiento (100 000 elementos)",
        "import time\nt = time.time()\nr = unicos_en_orden(list(range(50000)) * 2)\nassert len(r) == 50000\nassert time.time() - t < 2, 'demasiado lento: ¿estás buscando en una lista?'"
       ]
      ],
      "pistas": [
       "Un `set` no conserva orden, pero sí sirve para saber *rápido* si ya viste un elemento.",
       "Desde Python 3.7 los diccionarios conservan el orden de inserción... y sus claves son únicas. Revisa `dict.fromkeys`."
      ]
     },
     {
      "id": "py-col-3",
      "titulo": "Agrupar registros",
      "enunciado": "\nTienes una lista de tuplas `(ciudad, persona)`. Escribe `agrupar(registros)` que devuelva un dict `{ciudad: [personas en orden de llegada]}`.\n\n```\nagrupar([(\"Cali\", \"ana\"), (\"Buga\", \"luis\"), (\"Cali\", \"eva\")])\n-> {\"Cali\": [\"ana\", \"eva\"], \"Buga\": [\"luis\"]}\n```\n",
      "inicial": "def agrupar(registros):\n    pass\n",
      "pruebas": [
       [
        "Ejemplo",
        "r = agrupar([('Cali', 'ana'), ('Buga', 'luis'), ('Cali', 'eva')])\nassert r == {'Cali': ['ana', 'eva'], 'Buga': ['luis']}, f'obtuve {r}'"
       ],
       [
        "Vacío",
        "assert agrupar([]) == {}"
       ],
       [
        "Devuelve listas",
        "r = agrupar([('x', 1)])\nassert isinstance(r['x'], list)"
       ]
      ],
      "pistas": [
       "Desempaqueta cada tupla directamente en el `for`.",
       "Recuerda `setdefault` o `collections.defaultdict(list)`."
      ]
     }
    ]
   },
   {
    "id": "py-control",
    "titulo": "Condicionales y bucles",
    "nivel": "basico",
    "repos": [
     "lluvia-valle-kan",
     "Estadistica"
    ],
    "concepto": "\n## Condicionales\n```python\nif condicion:\n    ...\nelif otra:\n    ...\nelse:\n    ...\n```\n- Valores \"falsos\": `0`, `0.0`, `\"\"`, `[]`, `{}`, `set()`, `None`, `False`. Todo lo demás es verdadero.\n- Expresión condicional: `x = a if cond else b`.\n- `match`/`case` (3.10+) para comparar contra patrones estructurales.\n\n## Bucles\n- `for x in iterable:` recorre cualquier iterable. `range(inicio, fin, paso)`.\n- `enumerate(it, start=1)` da índice y valor; `zip(a, b)` recorre en paralelo (`strict=True` en 3.10+ falla si difieren en largo).\n- `while cond:` cuando no sabes cuántas vueltas habrá.\n- `break` sale del bucle; `continue` salta a la siguiente vuelta.\n- `for ... else:` el `else` se ejecuta si **no** hubo `break` (útil para búsquedas).\n\n## Funciones integradas que evitan bucles\n`sum`, `min`, `max`, `any`, `all`, `sorted`, `reversed`, `len`. Muchas aceptan `key=`.\n",
    "ejemplo": "\ntemperaturas = [22.5, 31.0, 18.2, 35.4, 27.9]\n\nfor i, t in enumerate(temperaturas, start=1):\n    estado = \"calor\" if t >= 30 else \"templado\" if t >= 20 else \"frío\"\n    print(f\"día {i}: {t}°C -> {estado}\")\n\nprint(\"¿algún día > 35?\", any(t > 35 for t in temperaturas))\nprint(\"¿todos > 15?\", all(t > 15 for t in temperaturas))\n\n# for-else: buscar el primer día bajo 20°C\nfor dia, t in enumerate(temperaturas):\n    if t < 20:\n        print(\"primer día frío:\", dia)\n        break\nelse:\n    print(\"no hubo días fríos\")\n",
    "recursos": [
     [
      "Tutorial: más herramientas de control de flujo",
      "https://docs.python.org/es/3/tutorial/controlflow.html"
     ],
     [
      "Funciones integradas (any, all, zip, enumerate…)",
      "https://docs.python.org/es/3/library/functions.html"
     ],
     [
      "PEP 636: tutorial de match/case",
      "https://peps.python.org/pep-0636/"
     ],
     [
      "Real Python: Python for loops",
      "https://realpython.com/python-for-loop/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-ctrl-1",
      "titulo": "Clasificar lluvia diaria",
      "enunciado": "\nComo en tu proyecto de lluvia del Valle, clasifica lecturas diarias (mm). Escribe `clasificar_lluvia(lecturas)` que devuelva un dict con el **conteo** por categoría:\n\n| Categoría | Regla |\n|---|---|\n| `\"seco\"` | exactamente 0 |\n| `\"ligera\"` | mayor que 0 y menor que 10 |\n| `\"moderada\"` | desde 10 y menor que 30 |\n| `\"fuerte\"` | 30 o más |\n\nLas lecturas negativas o `None` son errores del sensor: cuéntalas en `\"invalida\"`. El dict siempre debe tener las 5 claves.\n",
      "inicial": "def clasificar_lluvia(lecturas):\n    pass\n",
      "pruebas": [
       [
        "Caso mixto",
        "r = clasificar_lluvia([0, 5.2, 12, 30, 45.1, 0, None, -3])\nassert r == {'seco': 2, 'ligera': 1, 'moderada': 1, 'fuerte': 2, 'invalida': 2}, f'obtuve {r}'"
       ],
       [
        "Lista vacía: todas en cero",
        "assert clasificar_lluvia([]) == {'seco': 0, 'ligera': 0, 'moderada': 0, 'fuerte': 0, 'invalida': 0}"
       ],
       [
        "Límite 10 es moderada",
        "assert clasificar_lluvia([10])['moderada'] == 1"
       ],
       [
        "Límite 30 es fuerte",
        "assert clasificar_lluvia([30])['fuerte'] == 1"
       ]
      ],
      "pistas": [
       "Inicializa el dict con todas las claves en 0 antes del bucle (`dict.fromkeys` ayuda).",
       "El orden de las condiciones importa: revisa primero los inválidos (`None` antes de comparar con números).",
       "Las comparaciones encadenadas como `0 < x < 10` hacen el código más legible."
      ]
     },
     {
      "id": "py-ctrl-2",
      "titulo": "Primos hasta n",
      "enunciado": "\nEscribe `primos_hasta(n)` que devuelva la lista de números primos `<= n`, en orden.\n\n```\nprimos_hasta(20) -> [2, 3, 5, 7, 11, 13, 17, 19]\nprimos_hasta(1)  -> []\n```\nDebe resolver `n = 100_000` en menos de 2 segundos.\n",
      "inicial": "def primos_hasta(n):\n    pass\n",
      "pruebas": [
       [
        "Hasta 20",
        "r = primos_hasta(20)\nassert r == [2, 3, 5, 7, 11, 13, 17, 19], f'obtuve {r}'"
       ],
       [
        "n = 1",
        "assert primos_hasta(1) == []"
       ],
       [
        "n = 2",
        "assert primos_hasta(2) == [2]"
       ],
       [
        "Rendimiento n = 100 000",
        "import time\nt = time.time()\nr = primos_hasta(100000)\nassert len(r) == 9592, f'esperaba 9592 primos, obtuve {len(r)}'\nassert time.time() - t < 2, 'demasiado lento'"
       ]
      ],
      "pistas": [
       "Para saber si k es primo basta con probar divisores hasta la raíz cuadrada de k.",
       "Hay un algoritmo clásico que marca múltiplos en vez de probar divisores: la **Criba de Eratóstenes**.",
       "En la criba, empieza a tachar los múltiplos de p desde p*p."
      ]
     }
    ]
   },
   {
    "id": "py-funciones",
    "titulo": "Funciones",
    "nivel": "basico",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Music-Analytics-ETL-Platform"
    ],
    "concepto": "\n## Anatomía\n```python\ndef nombre(posicional, con_defecto=10, *args, solo_clave, **kwargs):\n    '''Docstring: qué hace, qué recibe, qué devuelve.'''\n    return resultado\n```\n- Sin `return` explícito la función devuelve `None`.\n- Devolver varios valores = devolver una **tupla**: `return minimo, maximo`.\n- `*args` recoge posicionales extra (tupla); `**kwargs` recoge nombrados extra (dict).\n- Lo que va después de `*` es **solo por clave** (obliga a escribir `f(x, modo=\"r\")`).\n- Lo que va antes de `/` es **solo posicional** (3.8+).\n\n## Ámbito (LEGB)\nPython busca nombres en: **L**ocal → **E**nclosing (funciones externas) → **G**lobal → **B**uilt-in.\n\n## La trampa del argumento por defecto mutable\nLos valores por defecto se evalúan **una sola vez**, al definir la función. `def f(x, acumulado=[])` comparte la misma lista entre llamadas. Usa `None` y créala adentro.\n\n## Funciones puras\nPara ETL y ML: una función que solo depende de sus argumentos y no modifica nada externo es fácil de probar y de paralelizar. Tus pipelines `extract → transform → load` siguen esa idea.\n",
    "ejemplo": "\ndef describir_albergue(nombre, capacidad, *servicios, ciudad=\"Cali\", **extra):\n    print(f\"{nombre} ({ciudad}) cap={capacidad}\")\n    print(\"  servicios:\", servicios)\n    print(\"  extra:\", extra)\n\ndescribir_albergue(\"Coliseo\", 300, \"agua\", \"baños\", ciudad=\"Jamundí\", responsable=\"Eva\")\n\ndef rango(valores):\n    return min(valores), max(valores)      # tupla\n\nbajo, alto = rango([4, 9, 1])\nprint(bajo, alto)\n\n# La trampa del defecto mutable\ndef mala(x, lista=[]):\n    lista.append(x)\n    return lista\n\nprint(mala(1), mala(2))   # ¡[1, 2] [1, 2]!\n",
    "recursos": [
     [
      "Tutorial: definir funciones",
      "https://docs.python.org/es/3/tutorial/controlflow.html#defining-functions"
     ],
     [
      "Tutorial: más sobre definición de funciones (args, kwargs, / y *)",
      "https://docs.python.org/es/3/tutorial/controlflow.html#more-on-defining-functions"
     ],
     [
      "PEP 257: convenciones de docstrings",
      "https://peps.python.org/pep-0257/"
     ],
     [
      "Real Python: Defining Your Own Python Function",
      "https://realpython.com/defining-your-own-python-function/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-fn-1",
      "titulo": "Resumen estadístico",
      "enunciado": "\nEscribe `resumen(valores)` que reciba una lista de números y devuelva un **dict** con `minimo`, `maximo`, `media` y `mediana`.\n\n- Si la lista está vacía, lanza `ValueError` con un mensaje claro.\n- La mediana de una cantidad par de elementos es el promedio de los dos centrales.\n- **No uses** el módulo `statistics` ni NumPy: la idea es que practiques funciones.\n\n```\nresumen([3, 1, 4, 1, 5]) -> {\"minimo\": 1, \"maximo\": 5, \"media\": 2.8, \"mediana\": 3}\n```\n",
      "inicial": "def resumen(valores):\n    pass\n",
      "pruebas": [
       [
        "Cantidad impar",
        "r = resumen([3, 1, 4, 1, 5])\nassert r == {'minimo': 1, 'maximo': 5, 'media': 2.8, 'mediana': 3}, f'obtuve {r}'"
       ],
       [
        "Cantidad par",
        "r = resumen([4, 1, 3, 2])\nassert r['mediana'] == 2.5, f'mediana esperada 2.5, obtuve {r[\"mediana\"]}'"
       ],
       [
        "No modifica la lista original",
        "datos = [3, 1, 2]\nresumen(datos)\nassert datos == [3, 1, 2], 'tu función ordenó/modificó la lista original'"
       ],
       [
        "Lista vacía lanza ValueError",
        "try:\n    resumen([])\n    raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ]
      ],
      "pistas": [
       "`sorted()` devuelve una lista nueva; `list.sort()` modifica la original. Una prueba revisa eso.",
       "Con `len(lista) // 2` encuentras el centro; usa `%` para saber si es par.",
       "Para lanzar un error: `raise TipoDeError('mensaje')`."
      ]
     },
     {
      "id": "py-fn-2",
      "titulo": "Argumentos flexibles",
      "enunciado": "\nEscribe `precio_final(precio, *descuentos, impuesto=0.19)`:\n- aplica cada descuento (en porcentaje, ej. `10` = 10 %) **en cadena**, uno tras otro,\n- luego suma el impuesto (por defecto 19 %),\n- devuelve el resultado redondeado a 2 decimales.\n- `impuesto` debe ser **solo por clave**.\n\n```\nprecio_final(100)               -> 119.0\nprecio_final(100, 10)           -> 107.1      # 100 * 0.9 * 1.19\nprecio_final(100, 10, 50)       -> 53.55      # 100 * 0.9 * 0.5 * 1.19\nprecio_final(100, impuesto=0)   -> 100.0\n```\n",
      "inicial": "def precio_final(precio):\n    pass\n",
      "pruebas": [
       [
        "Sin descuentos",
        "assert precio_final(100) == 119.0"
       ],
       [
        "Un descuento",
        "r = precio_final(100, 10)\nassert r == 107.1, f'obtuve {r}'"
       ],
       [
        "Dos descuentos en cadena",
        "r = precio_final(100, 10, 50)\nassert r == 53.55, f'obtuve {r}'"
       ],
       [
        "Impuesto 0",
        "assert precio_final(100, impuesto=0) == 100.0"
       ],
       [
        "impuesto es solo por clave",
        "import inspect\np = inspect.signature(precio_final).parameters['impuesto']\nassert p.kind == p.KEYWORD_ONLY, 'impuesto debe ir después de *descuentos'"
       ]
      ],
      "pistas": [
       "`*descuentos` recibe una tupla con todos los descuentos extra (puede estar vacía).",
       "Todo parámetro que pongas después de `*descuentos` queda como solo por clave automáticamente."
      ]
     }
    ]
   },
   {
    "id": "py-comprensiones",
    "titulo": "Comprensiones y generadores",
    "nivel": "intermedio",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "SistemaRAGMultimodal"
    ],
    "concepto": "\n## Comprensiones\nUna forma declarativa de construir colecciones:\n```python\n[expresion for x in iterable if condicion]       # lista\n{clave: valor for x in iterable}                 # dict\n{expresion for x in iterable}                    # set\n(expresion for x in iterable)                    # generador (perezoso)\n```\n- Puedes anidar `for`: se leen en el mismo orden que bucles anidados.\n- Si la comprensión no cabe en una línea legible, usa un bucle normal.\n- La expresión condicional va **antes** del `for`: `[x if x > 0 else 0 for x in xs]`; el filtro va **después**.\n\n## Generadores\nUna función con `yield` devuelve un **generador**: produce valores uno por uno, bajo demanda, sin guardar todo en memoria. Ideal para leer archivos grandes o procesar por **lotes** (como los batches de tu RAG o PENGWIN).\n\n- `next(gen)` pide el siguiente valor; al agotarse lanza `StopIteration`.\n- Un generador se recorre **una sola vez**.\n- `sum(x * x for x in datos)` no crea una lista intermedia.\n- `itertools.islice` toma una porción de cualquier iterable.\n",
    "ejemplo": "\nnotas = {\"ana\": 4.5, \"luis\": 2.8, \"eva\": 3.9, \"sofia\": 2.1}\n\naprobados = [n for n, nota in notas.items() if nota >= 3.0]\nredondeadas = {n: round(nota) for n, nota in notas.items()}\nprint(aprobados, redondeadas)\n\ndef cuenta_regresiva(n):\n    print(\"  (inicio)\")\n    while n > 0:\n        yield n\n        n -= 1\n    print(\"  (fin)\")\n\ngen = cuenta_regresiva(3)\nprint(gen)                 # todavía no se ejecutó nada\nprint(next(gen))\nprint(list(gen))           # consume lo que queda\nprint(list(gen))           # ¡vacío! ya se agotó\n\nimport sys\nprint(sys.getsizeof([x for x in range(100000)]), \"bytes (lista)\")\nprint(sys.getsizeof((x for x in range(100000))), \"bytes (generador)\")\n",
    "recursos": [
     [
      "Tutorial: comprensiones de listas",
      "https://docs.python.org/es/3/tutorial/datastructures.html#list-comprehensions"
     ],
     [
      "Tutorial: generadores",
      "https://docs.python.org/es/3/tutorial/classes.html#generators"
     ],
     [
      "PEP 289: expresiones generadoras",
      "https://peps.python.org/pep-0289/"
     ],
     [
      "Real Python: How to Use Generators and yield",
      "https://realpython.com/introduction-to-python-generators/"
     ],
     [
      "itertools (docs)",
      "https://docs.python.org/es/3/library/itertools.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-comp-1",
      "titulo": "Una línea por transformación",
      "enunciado": "\nImplementa estas tres funciones. Cada una se puede resolver con **una sola comprensión**.\n\n1. `cuadrados_pares(nums)` → lista con el cuadrado de los números pares.\n2. `indexar(registros)` → recibe una lista de dicts con clave `\"id\"` y devuelve `{id: registro}`.\n3. `palabras_largas(texto, n)` → **set** de palabras (en minúscula) con más de `n` letras.\n\n```\ncuadrados_pares([1, 2, 3, 4])                        -> [4, 16]\nindexar([{\"id\": 7, \"n\": \"a\"}])                       -> {7: {\"id\": 7, \"n\": \"a\"}}\npalabras_largas(\"Datos y más DATOS grandes\", 4)      -> {\"datos\", \"grandes\"}\n```\n",
      "inicial": "def cuadrados_pares(nums):\n    pass\n\n\ndef indexar(registros):\n    pass\n\n\ndef palabras_largas(texto, n):\n    pass\n",
      "pruebas": [
       [
        "cuadrados_pares",
        "assert cuadrados_pares([1, 2, 3, 4]) == [4, 16]"
       ],
       [
        "cuadrados_pares con negativos",
        "assert cuadrados_pares([-2, 0, 5]) == [4, 0]"
       ],
       [
        "indexar",
        "r = indexar([{'id': 7, 'n': 'a'}, {'id': 9, 'n': 'b'}])\nassert r == {7: {'id': 7, 'n': 'a'}, 9: {'id': 9, 'n': 'b'}}, f'obtuve {r}'"
       ],
       [
        "palabras_largas",
        "r = palabras_largas('Datos y más DATOS grandes', 4)\nassert r == {'datos', 'grandes'}, f'obtuve {r}'"
       ],
       [
        "palabras_largas devuelve set",
        "assert isinstance(palabras_largas('a b', 0), set)"
       ]
      ],
      "pistas": [
       "Estructura: `[expresión for elemento in iterable if condición]`.",
       "Para el dict: `{clave: valor for ...}`; para el set, llaves sin `:`."
      ]
     },
     {
      "id": "py-comp-2",
      "titulo": "Generador de lotes",
      "enunciado": "\nAl cargar datos a una base o generar embeddings se procesa por **lotes**. Escribe el generador `en_lotes(iterable, tamano)` que entregue listas de `tamano` elementos (el último puede ser más corto).\n\n- Debe funcionar con **cualquier iterable**, incluso con otro generador o con uno infinito (no puedes usar `len` ni slicing sobre la entrada).\n- Si `tamano < 1`, lanza `ValueError`.\n\n```\nlist(en_lotes(range(7), 3)) -> [[0, 1, 2], [3, 4, 5], [6]]\n```\n",
      "inicial": "def en_lotes(iterable, tamano):\n    pass\n",
      "pruebas": [
       [
        "range(7) en lotes de 3",
        "r = list(en_lotes(range(7), 3))\nassert r == [[0, 1, 2], [3, 4, 5], [6]], f'obtuve {r}'"
       ],
       [
        "Es un generador",
        "import types\nassert isinstance(en_lotes([1], 1), types.GeneratorType), 'usa yield'"
       ],
       [
        "Funciona con iterable infinito",
        "import itertools\ng = en_lotes(itertools.count(), 2)\nassert next(g) == [0, 1] and next(g) == [2, 3]"
       ],
       [
        "Lista vacía",
        "assert list(en_lotes([], 3)) == []"
       ],
       [
        "tamano inválido",
        "try:\n    list(en_lotes([1, 2], 0))\n    raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ]
      ],
      "pistas": [
       "Convierte la entrada en un iterador con `iter()` para poder ir consumiéndola por partes.",
       "`itertools.islice(iterador, n)` toma hasta n elementos de un iterador.",
       "El bucle termina cuando el lote que tomaste viene vacío. (Python 3.12 tiene `itertools.batched`, pero aquí la idea es que lo construyas.)",
       "Ojo con la validación: en un generador, el código no corre hasta el primer `next()`. Las pruebas usan `list(...)`, así que está bien."
      ]
     }
    ]
   },
   {
    "id": "py-errores",
    "titulo": "Excepciones y archivos",
    "nivel": "intermedio",
    "repos": [
     "ETL_Class",
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "datalife"
    ],
    "concepto": "\n## try / except / else / finally\n```python\ntry:\n    valor = int(texto)\nexcept ValueError as e:      # solo lo que esperas\n    ...\nelse:                        # corre si NO hubo excepción\n    ...\nfinally:                     # corre siempre (limpieza)\n    ...\n```\n- Captura **excepciones específicas**. `except:` a secas atrapa hasta `KeyboardInterrupt`.\n- `raise NuevoError(\"msg\") from e` encadena la causa original (muy útil para depurar ETL).\n- Crea tus propias excepciones heredando de `Exception`: `class RegistroInvalido(Exception): pass`.\n- EAFP (\"es más fácil pedir perdón que permiso\") es el estilo idiomático en Python.\n\n## Archivos\n```python\nwith open(ruta, \"r\", encoding=\"utf-8\") as f:\n    for linea in f:          # lee línea por línea, sin cargar todo\n        ...\n```\n- `with` cierra el archivo aunque haya error.\n- Modos: `\"r\"`, `\"w\"` (sobrescribe), `\"a\"` (agrega), `\"rb\"`/`\"wb\"` binario.\n- **Siempre** especifica `encoding=\"utf-8\"` (en Windows el defecto puede ser otro).\n- `pathlib.Path` es la forma moderna de manejar rutas: `Path(\"datos\") / \"archivo.csv\"`.\n- Para CSV usa el módulo `csv` (maneja comillas y comas internas) y para JSON el módulo `json`.\n",
    "ejemplo": "\nimport json\nfrom pathlib import Path\n\nclass LecturaInvalida(Exception):\n    '''Error de dominio: una lectura de sensor que no se puede usar.'''\n\ndef parsear_mm(texto):\n    try:\n        mm = float(texto)\n    except ValueError as e:\n        raise LecturaInvalida(f\"no es número: {texto!r}\") from e\n    if mm < 0:\n        raise LecturaInvalida(f\"negativa: {mm}\")\n    return mm\n\nfor t in [\"12.5\", \"abc\", \"-1\"]:\n    try:\n        print(parsear_mm(t))\n    except LecturaInvalida as e:\n        print(\"descartada ->\", e)\n\nruta = Path(\"/tmp/ejemplo.json\")\nruta.write_text(json.dumps({\"estacion\": \"Buga\", \"mm\": [1, 2]}), encoding=\"utf-8\")\nwith ruta.open(encoding=\"utf-8\") as f:\n    print(json.load(f))\n",
    "recursos": [
     [
      "Tutorial: errores y excepciones",
      "https://docs.python.org/es/3/tutorial/errors.html"
     ],
     [
      "Jerarquía de excepciones integradas",
      "https://docs.python.org/es/3/library/exceptions.html#exception-hierarchy"
     ],
     [
      "Tutorial: leer y escribir archivos",
      "https://docs.python.org/es/3/tutorial/inputoutput.html#reading-and-writing-files"
     ],
     [
      "pathlib (docs)",
      "https://docs.python.org/es/3/library/pathlib.html"
     ],
     [
      "csv (docs)",
      "https://docs.python.org/es/3/library/csv.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-err-1",
      "titulo": "Separar registros válidos e inválidos",
      "enunciado": "\nRecibes líneas de texto con formato `nombre,edad`. Escribe `parsear_registros(lineas)` que devuelva una tupla `(validos, errores)`:\n\n- `validos`: lista de dicts `{\"nombre\": str, \"edad\": int}` (nombre sin espacios extra).\n- `errores`: lista de tuplas `(numero_de_linea, linea_original)` empezando en 1.\n\nUna línea es inválida si no tiene exactamente 2 campos, si la edad no es entero, si la edad está fuera de `[0, 120]` o si el nombre queda vacío.\n\n```\nparsear_registros([\"ana,30\", \"luis,abc\", \"eva\", \" sofia , 41\"])\n-> ([{\"nombre\": \"ana\", \"edad\": 30}, {\"nombre\": \"sofia\", \"edad\": 41}],\n    [(2, \"luis,abc\"), (3, \"eva\")])\n```\n",
      "inicial": "def parsear_registros(lineas):\n    validos, errores = [], []\n    # tu código aquí\n    return validos, errores\n",
      "pruebas": [
       [
        "Ejemplo del enunciado",
        "v, e = parsear_registros(['ana,30', 'luis,abc', 'eva', ' sofia , 41'])\nassert v == [{'nombre': 'ana', 'edad': 30}, {'nombre': 'sofia', 'edad': 41}], f'validos: {v}'\nassert e == [(2, 'luis,abc'), (3, 'eva')], f'errores: {e}'"
       ],
       [
        "Edad fuera de rango",
        "v, e = parsear_registros(['x,150', 'y,-1', 'z,0'])\nassert [r['nombre'] for r in v] == ['z'] and len(e) == 2, f'{v} {e}'"
       ],
       [
        "Nombre vacío",
        "v, e = parsear_registros([' ,20'])\nassert v == [] and e == [(1, ' ,20')]"
       ],
       [
        "Demasiados campos",
        "v, e = parsear_registros(['a,1,2'])\nassert e == [(1, 'a,1,2')]"
       ]
      ],
      "pistas": [
       "`enumerate(lineas, start=1)` te da el número de línea.",
       "Intenta convertir con `int()` dentro de un `try` y captura solo `ValueError`.",
       "Puedes lanzar tú mismo un `ValueError` para los casos de rango o nombre vacío, y así manejar todos los inválidos en un solo `except`."
      ]
     },
     {
      "id": "py-err-2",
      "titulo": "Resumen de un archivo CSV",
      "enunciado": "\nYa existe el archivo `/tmp/ventas.csv` (lo crea la preparación) con encabezado `fecha,producto,cantidad,precio`. Algunas filas tienen la cantidad vacía.\n\nEscribe `total_por_producto(ruta)` que lea el archivo y devuelva un dict `{producto: total_vendido}` donde total = cantidad × precio, **omitiendo** las filas con cantidad vacía. Redondea cada total a 2 decimales.\n\n*Usa el módulo `csv` y `with`.*\n",
      "preparacion": "from pathlib import Path\nPath('/tmp/ventas.csv').write_text('fecha,producto,cantidad,precio\\n2024-01-01,agua,10,2.5\\n2024-01-01,arroz,,3.1\\n2024-01-02,agua,4,2.5\\n2024-01-02,\"manta, doble\",2,40.0\\n2024-01-03,arroz,3,3.1\\n', encoding='utf-8')\n",
      "inicial": "import csv\n\ndef total_por_producto(ruta):\n    pass\n",
      "pruebas": [
       [
        "Totales correctos",
        "r = total_por_producto('/tmp/ventas.csv')\nassert r == {'agua': 35.0, 'manta, doble': 80.0, 'arroz': 9.3}, f'obtuve {r}'"
       ],
       [
        "Maneja comas dentro de comillas",
        "r = total_por_producto('/tmp/ventas.csv')\nassert 'manta, doble' in r, 'parece que partiste por coma a mano: usa csv'"
       ]
      ],
      "pistas": [
       "`csv.DictReader` te da cada fila como dict usando el encabezado.",
       "Una cadena vacía es falsa: puedes saltar la fila con `continue`.",
       "Para acumular por producto, revisa el segundo argumento de `dict.get` (valor por defecto). Redondea solo al final."
      ]
     }
    ]
   },
   {
    "id": "py-poo",
    "titulo": "Programación orientada a objetos",
    "nivel": "intermedio",
    "repos": [
     "datalife",
     "SistemaRAGMultimodal",
     "PENGWIN_PelvicFracSeg"
    ],
    "concepto": "\n## Clases\n```python\nclass Albergue:\n    tipo = \"temporal\"                 # atributo de clase (compartido)\n\n    def __init__(self, nombre, capacidad):\n        self.nombre = nombre          # atributos de instancia\n        self._personas = []           # \"_\" = uso interno por convención\n\n    @property\n    def ocupacion(self):              # se usa como atributo: a.ocupacion\n        return len(self._personas)\n\n    def __repr__(self):               # cómo se muestra al depurar\n        return f\"Albergue({self.nombre!r})\"\n```\n\n## Métodos especiales (dunder)\n`__len__`, `__contains__`, `__iter__`, `__eq__`, `__lt__`, `__str__`, `__repr__`… hacen que tus objetos se comporten como tipos nativos.\n\n## Herencia y polimorfismo\nUna subclase sobrescribe métodos; `super().__init__(...)` llama al padre. En PyTorch heredas de `nn.Module`; en sklearn de `BaseEstimator`. Es exactamente esto.\n\n## `@dataclass`\nGenera `__init__`, `__repr__` y `__eq__` automáticamente. Con `frozen=True` es inmutable, con `order=True` comparable. `field(default_factory=list)` para defaults mutables.\n\n## `@classmethod` y `@staticmethod`\n- `@classmethod` recibe la clase (`cls`): ideal para constructores alternativos (`Lectura.desde_csv(linea)`).\n- `@staticmethod` no recibe ni instancia ni clase.\n",
    "ejemplo": "\nfrom dataclasses import dataclass, field\n\n@dataclass(order=True)\nclass Tarea:\n    prioridad: int\n    nombre: str = field(compare=False)\n    etiquetas: list = field(default_factory=list, compare=False)\n\n    @classmethod\n    def desde_texto(cls, texto):\n        p, n = texto.split(\":\")\n        return cls(int(p), n.strip())\n\ntareas = [Tarea(3, \"limpiar\"), Tarea.desde_texto(\"1: extraer\"), Tarea(2, \"cargar\")]\nprint(sorted(tareas))\n\nclass Figura:\n    def area(self):\n        raise NotImplementedError\n\nclass Cuadrado(Figura):\n    def __init__(self, lado):\n        self.lado = lado\n    def area(self):\n        return self.lado ** 2\n    def __repr__(self):\n        return f\"Cuadrado({self.lado})\"\n\nprint([f.area() for f in [Cuadrado(2), Cuadrado(3)]])\n",
    "recursos": [
     [
      "Tutorial: clases",
      "https://docs.python.org/es/3/tutorial/classes.html"
     ],
     [
      "dataclasses (docs)",
      "https://docs.python.org/es/3/library/dataclasses.html"
     ],
     [
      "Modelo de datos: métodos especiales",
      "https://docs.python.org/es/3/reference/datamodel.html#special-method-names"
     ],
     [
      "Real Python: Object-Oriented Programming in Python",
      "https://realpython.com/python3-object-oriented-programming/"
     ],
     [
      "Real Python: Python's property()",
      "https://realpython.com/python-property/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-poo-1",
      "titulo": "Clase Albergue (como DataLife)",
      "enunciado": "\nCrea la clase `Albergue`:\n\n- `Albergue(nombre, capacidad)`.\n- `registrar(persona)`: agrega una persona (str). Si está lleno lanza `ValueError`; si la persona ya está registrada, lanza `ValueError` también.\n- `retirar(persona)`: la quita; si no está, lanza `KeyError`.\n- Propiedad `disponibles` (solo lectura): cupos libres.\n- `len(albergue)` devuelve cuántas personas hay y `\"ana\" in albergue` funciona.\n- `repr(albergue)` devuelve `Albergue('Coliseo', 2/300)` (nombre, ocupación/capacidad).\n",
      "inicial": "class Albergue:\n    def __init__(self, nombre, capacidad):\n        pass\n",
      "pruebas": [
       [
        "Registrar y contar",
        "a = Albergue('Coliseo', 300)\na.registrar('ana'); a.registrar('luis')\nassert len(a) == 2 and a.disponibles == 298"
       ],
       [
        "Operador in",
        "a = Albergue('X', 5)\na.registrar('eva')\nassert 'eva' in a and 'zoe' not in a"
       ],
       [
        "Lleno lanza ValueError",
        "a = Albergue('X', 1)\na.registrar('a')\ntry:\n    a.registrar('b'); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ],
       [
        "Duplicado lanza ValueError",
        "a = Albergue('X', 5)\na.registrar('a')\ntry:\n    a.registrar('a'); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ],
       [
        "Retirar",
        "a = Albergue('X', 5)\na.registrar('a'); a.retirar('a')\nassert len(a) == 0\ntry:\n    a.retirar('a'); raise AssertionError('debía lanzar KeyError')\nexcept KeyError:\n    pass"
       ],
       [
        "disponibles es solo lectura",
        "a = Albergue('X', 5)\ntry:\n    a.disponibles = 10; raise AssertionError('disponibles no debe poder asignarse')\nexcept AttributeError:\n    pass"
       ],
       [
        "repr",
        "a = Albergue('Coliseo', 300)\na.registrar('ana'); a.registrar('luis')\nassert repr(a) == \"Albergue('Coliseo', 2/300)\", f'obtuve {a!r}'"
       ]
      ],
      "pistas": [
       "Para guardar personas sin duplicados y buscar rápido, ¿qué colección conviene?",
       "`@property` sin *setter* hace que asignar lance `AttributeError` automáticamente.",
       "Los métodos especiales que necesitas son `__len__`, `__contains__` y `__repr__`. En el repr, `!r` pone las comillas."
      ]
     },
     {
      "id": "py-poo-2",
      "titulo": "Herencia: pasos de un pipeline",
      "enunciado": "\nDiseña una mini-jerarquía de pasos de transformación:\n\n- Clase base `Paso` con método `aplicar(self, datos)` que lanza `NotImplementedError`, y `__call__` que llama a `aplicar` (así un paso se usa como función).\n- `Filtrar(condicion)`: `aplicar` devuelve la lista de elementos que cumplen `condicion(x)`.\n- `Mapear(funcion)`: devuelve la lista con `funcion(x)` aplicada a cada elemento.\n- `Pipeline(*pasos)`: también es un `Paso`; su `aplicar` pasa los datos por cada paso en orden.\n\n```\np = Pipeline(Filtrar(lambda x: x > 0), Mapear(lambda x: x * 10))\np([-1, 2, 3]) -> [20, 30]\n```\n",
      "inicial": "class Paso:\n    pass\n\n\nclass Filtrar(Paso):\n    pass\n\n\nclass Mapear(Paso):\n    pass\n\n\nclass Pipeline(Paso):\n    pass\n",
      "pruebas": [
       [
        "Pipeline completo",
        "p = Pipeline(Filtrar(lambda x: x > 0), Mapear(lambda x: x * 10))\nr = p([-1, 2, 3])\nassert r == [20, 30], f'obtuve {r}'"
       ],
       [
        "Herencia correcta",
        "assert issubclass(Filtrar, Paso) and issubclass(Mapear, Paso) and issubclass(Pipeline, Paso)"
       ],
       [
        "Paso base no implementado",
        "try:\n    Paso().aplicar([1]); raise AssertionError('debía lanzar NotImplementedError')\nexcept NotImplementedError:\n    pass"
       ],
       [
        "Pipelines anidados",
        "interno = Pipeline(Mapear(str.upper))\np = Pipeline(Filtrar(lambda s: len(s) > 1), interno)\nassert p(['a', 'bc', 'de']) == ['BC', 'DE']"
       ],
       [
        "Devuelve listas",
        "assert isinstance(Mapear(abs)([-1]), list)"
       ]
      ],
      "pistas": [
       "`__call__` se define una vez en la clase base y todas las subclases lo heredan.",
       "Cada subclase guarda en `__init__` lo que necesita (la condición, la función o los pasos).",
       "En `Pipeline.aplicar`, el resultado de un paso es la entrada del siguiente."
      ],
      "consejos": [
       "Este patrón es el mismo de `sklearn.pipeline.Pipeline` y `torch.nn.Sequential`. Abre su código fuente en GitHub y busca dónde recorren los pasos."
      ]
     }
    ]
   },
   {
    "id": "py-stdlib",
    "titulo": "Librería estándar: collections, itertools, datetime",
    "nivel": "intermedio",
    "repos": [
     "Music-Analytics-ETL-Platform",
     "datalife",
     "PENGWIN_PelvicFracSeg"
    ],
    "concepto": "\n## `collections`\n- `Counter(iterable)` cuenta; `.most_common(k)` da el top-k.\n- `defaultdict(list)` crea la lista vacía al primer acceso.\n- `deque` cola con `append`/`popleft` O(1); `deque(maxlen=n)` es una ventana deslizante.\n- `namedtuple` tupla con nombres de campos.\n\n## `itertools`\n`chain`, `groupby` (¡requiere datos **ordenados** por la clave!), `islice`, `product`, `combinations`, `accumulate`, `pairwise` (3.10+).\n\n## `datetime`\n- `date`, `datetime`, `timedelta`. Parsear: `datetime.strptime(\"2024-03-01\", \"%Y-%m-%d\")`; formatear: `.strftime(...)` o `.isoformat()`.\n- `date.weekday()` → lunes = 0 … domingo = 6.\n- Zonas horarias: `zoneinfo.ZoneInfo(\"America/Bogota\")` (lo usaste en DataLife).\n- Restar fechas da un `timedelta`; `.days` da los días.\n\n## `functools`\n`lru_cache`/`cache` (memoización), `partial`, `reduce`, `wraps` (lo verás en decoradores).\n",
    "ejemplo": "\nfrom collections import Counter, defaultdict, deque\nfrom datetime import date, datetime, timedelta\nfrom itertools import groupby, accumulate\n\ngeneros = [\"rock\", \"pop\", \"rock\", \"jazz\", \"pop\", \"rock\"]\nprint(Counter(generos).most_common(2))\n\nventas = [(\"2024-01\", 10), (\"2024-01\", 5), (\"2024-02\", 7)]\nfor mes, grupo in groupby(ventas, key=lambda v: v[0]):\n    print(mes, sum(c for _, c in grupo))\n\nprint(list(accumulate([1, 2, 3, 4])))     # suma acumulada\n\nhoy = date(2024, 3, 15)\nprint(hoy.weekday(), hoy + timedelta(days=30), (date(2024, 12, 25) - hoy).days)\nprint(datetime.strptime(\"15/03/2024 08:30\", \"%d/%m/%Y %H:%M\").isoformat())\n\nultimas = deque(maxlen=3)\nfor x in range(6):\n    ultimas.append(x)\nprint(ultimas)\n",
    "recursos": [
     [
      "collections (docs)",
      "https://docs.python.org/es/3/library/collections.html"
     ],
     [
      "itertools (docs) y sus recetas",
      "https://docs.python.org/es/3/library/itertools.html#itertools-recipes"
     ],
     [
      "datetime: códigos de formato strftime/strptime",
      "https://docs.python.org/es/3/library/datetime.html#strftime-and-strptime-format-codes"
     ],
     [
      "zoneinfo (docs)",
      "https://docs.python.org/es/3/library/zoneinfo.html"
     ],
     [
      "Python Module of the Week (PyMOTW-3)",
      "https://pymotw.com/3/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-std-1",
      "titulo": "Top artistas",
      "enunciado": "\nRecibes una lista de reproducciones (nombres de artista, con mayúsculas inconsistentes y espacios). Escribe `top_artistas(reproducciones, k)` que devuelva una lista de tuplas `(artista_normalizado, veces)` con los `k` más escuchados. Normaliza a minúsculas y sin espacios en los extremos. En empates, gana el que apareció primero.\n\n```\ntop_artistas([\" Shakira\", \"karol g\", \"SHAKIRA\", \"Bad Bunny\", \"Karol G \"], 2)\n-> [(\"shakira\", 2), (\"karol g\", 2)]\n```\n",
      "inicial": "from collections import Counter\n\ndef top_artistas(reproducciones, k):\n    pass\n",
      "pruebas": [
       [
        "Ejemplo",
        "r = top_artistas([' Shakira', 'karol g', 'SHAKIRA', 'Bad Bunny', 'Karol G '], 2)\nassert r == [('shakira', 2), ('karol g', 2)], f'obtuve {r}'"
       ],
       [
        "k mayor que el total",
        "r = top_artistas(['a', 'b'], 5)\nassert r == [('a', 1), ('b', 1)], f'obtuve {r}'"
       ],
       [
        "Vacía",
        "assert top_artistas([], 3) == []"
       ]
      ],
      "pistas": [
       "Normaliza con una expresión generadora y pásala directo al `Counter`.",
       "`most_common` respeta el orden de inserción en los empates."
      ]
     },
     {
      "id": "py-std-2",
      "titulo": "Días hábiles",
      "enunciado": "\nEscribe `dias_habiles(inicio, fin, festivos=())` que reciba fechas en texto `\"YYYY-MM-DD\"` y devuelva cuántos días de **lunes a viernes** hay entre `inicio` y `fin`, **ambos incluidos**, sin contar los `festivos` (también en texto).\n\n```\ndias_habiles(\"2024-03-01\", \"2024-03-10\")                 -> 6\ndias_habiles(\"2024-03-18\", \"2024-03-22\", [\"2024-03-25\"]) -> 5\ndias_habiles(\"2024-03-18\", \"2024-03-22\", [\"2024-03-19\"]) -> 4\n```\n",
      "inicial": "from datetime import date, timedelta\n\ndef dias_habiles(inicio, fin, festivos=()):\n    pass\n",
      "pruebas": [
       [
        "Del 1 al 10 de marzo 2024",
        "r = dias_habiles('2024-03-01', '2024-03-10')\nassert r == 6, f'obtuve {r}'"
       ],
       [
        "Festivo fuera del rango",
        "assert dias_habiles('2024-03-18', '2024-03-22', ['2024-03-25']) == 5"
       ],
       [
        "Festivo dentro del rango",
        "assert dias_habiles('2024-03-18', '2024-03-22', ['2024-03-19']) == 4"
       ],
       [
        "Un sábado solo",
        "assert dias_habiles('2024-03-02', '2024-03-02') == 0"
       ],
       [
        "Rango de un año",
        "r = dias_habiles('2024-01-01', '2024-12-31')\nassert r == 262, f'obtuve {r}'"
       ]
      ],
      "pistas": [
       "`date.fromisoformat` convierte el texto a fecha.",
       "Convierte los festivos a un `set` de fechas para buscar en O(1).",
       "Recorre con un `timedelta(days=i)` desde el inicio. `weekday()` < 5 significa lunes a viernes."
      ]
     }
    ]
   },
   {
    "id": "py-funcional",
    "titulo": "Funciones de orden superior y decoradores",
    "nivel": "avanzado",
    "repos": [
     "SistemaRAGMultimodal",
     "datalife"
    ],
    "concepto": "\n## Las funciones son objetos\nSe pueden pasar como argumento, devolver y guardar en variables. `sorted(datos, key=funcion)`, `map`, `filter` y `functools.reduce` reciben funciones.\n\n## Closures\nUna función interna que **recuerda** variables de la función externa aunque esta ya haya terminado. Usa `nonlocal` para modificarlas.\n\n## Decoradores\nUn decorador es una función que recibe una función y devuelve otra:\n```python\n@mi_decorador\ndef f(...): ...\n# equivale a: f = mi_decorador(f)\n```\n- Usa `functools.wraps` para conservar el nombre y docstring de la función original.\n- **Decorador con parámetros** = una función que *devuelve* un decorador: `@reintentar(3)` → tres niveles de funciones.\n- Casos reales: `tenacity.retry` (lo usaste en tu RAG), `@app.route` en Flask (DataLife), `@functools.lru_cache`, `@torch.no_grad()`.\n\n## `lambda`\nFunciones anónimas de una expresión. Úsalas para `key=` cortos; si necesitas nombre, usa `def`.\n",
    "ejemplo": "\nimport functools, time\n\ndef medir(func):\n    @functools.wraps(func)\n    def envoltura(*args, **kwargs):\n        t0 = time.perf_counter()\n        resultado = func(*args, **kwargs)\n        print(f\"{func.__name__} tardó {time.perf_counter() - t0:.4f}s\")\n        return resultado\n    return envoltura\n\n@medir\ndef suma_cuadrados(n):\n    '''Suma de cuadrados hasta n.'''\n    return sum(i * i for i in range(n))\n\nprint(suma_cuadrados(100000), suma_cuadrados.__name__, suma_cuadrados.__doc__)\n\ndef crear_contador():\n    total = 0\n    def incrementar():\n        nonlocal total\n        total += 1\n        return total\n    return incrementar\n\nc = crear_contador()\nprint(c(), c(), c())\nprint(sorted([\"ana\", \"Luis\", \"eva\"], key=str.lower))\n",
    "recursos": [
     [
      "Glosario: decorador",
      "https://docs.python.org/es/3/glossary.html#term-decorator"
     ],
     [
      "functools (wraps, lru_cache, partial)",
      "https://docs.python.org/es/3/library/functools.html"
     ],
     [
      "PEP 318: decoradores",
      "https://peps.python.org/pep-0318/"
     ],
     [
      "Real Python: Primer on Python Decorators",
      "https://realpython.com/primer-on-python-decorators/"
     ],
     [
      "tenacity (la librería de reintentos de tu RAG)",
      "https://tenacity.readthedocs.io/en/latest/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-fun-1",
      "titulo": "Decorador de reintentos",
      "enunciado": "\nLas APIs fallan. Escribe el decorador **con parámetros** `reintentar(veces, excepciones=(Exception,))`:\n\n- Llama a la función; si lanza una de las `excepciones`, la vuelve a intentar hasta completar `veces` intentos **en total**.\n- Si el último intento también falla, relanza la excepción original.\n- Excepciones que no están en la tupla se propagan de inmediato.\n- Debe conservar `__name__` y `__doc__` de la función decorada.\n- Agrega a la función decorada un atributo `intentos` con el número de intentos usados en la **última** llamada.\n",
      "inicial": "import functools\n\ndef reintentar(veces, excepciones=(Exception,)):\n    pass\n",
      "pruebas": [
       [
        "Éxito al tercer intento",
        "estado = {'n': 0}\n@reintentar(3)\ndef inestable():\n    estado['n'] += 1\n    if estado['n'] < 3:\n        raise ConnectionError('falló')\n    return 'ok'\nassert inestable() == 'ok' and estado['n'] == 3\nassert inestable.intentos == 3, f'intentos={getattr(inestable, \"intentos\", None)}'"
       ],
       [
        "Se rinde y relanza",
        "@reintentar(2)\ndef siempre_falla():\n    raise TimeoutError('x')\ntry:\n    siempre_falla(); raise AssertionError('debía relanzar TimeoutError')\nexcept TimeoutError:\n    pass\nassert siempre_falla.intentos == 2"
       ],
       [
        "Excepción no listada se propaga sin reintentar",
        "c = {'n': 0}\n@reintentar(5, excepciones=(ConnectionError,))\ndef f():\n    c['n'] += 1\n    raise KeyError('k')\ntry:\n    f()\nexcept KeyError:\n    pass\nassert c['n'] == 1, f'se llamó {c[\"n\"]} veces'"
       ],
       [
        "Conserva nombre y docstring",
        "@reintentar(2)\ndef descargar():\n    '''Descarga algo.'''\n    return 1\nassert descargar.__name__ == 'descargar' and descargar.__doc__ == 'Descarga algo.'"
       ],
       [
        "Pasa argumentos",
        "@reintentar(1)\ndef suma(a, b=0):\n    return a + b\nassert suma(2, b=3) == 5"
       ]
      ],
      "pistas": [
       "Son tres niveles: `reintentar(veces)` devuelve un `decorador(func)` que devuelve una `envoltura(*args, **kwargs)`.",
       "Un `for` sobre los intentos con `try/except excepciones` dentro. Cuando funcione, `return` de inmediato.",
       "Para relanzar en el último intento: dentro del `except`, si ya no quedan intentos, un `raise` sin argumentos relanza la excepción actual.",
       "El atributo `intentos` se puede asignar a la envoltura misma: las funciones aceptan atributos."
      ]
     },
     {
      "id": "py-fun-2",
      "titulo": "Memoización a mano",
      "enunciado": "\nEscribe el decorador `memoizar(func)` que guarde en caché los resultados según los argumentos posicionales (asume que son *hashables*). Además:\n\n- Expón el caché como atributo `func_decorada.cache` (un dict).\n- Expón un método `func_decorada.limpiar()` que vacíe el caché.\n\nLuego úsalo en `fib(n)` (Fibonacci recursivo, `fib(0)=0`, `fib(1)=1`) para que `fib(200)` sea instantáneo.\n\n*No uses `functools.lru_cache` (la idea es entender cómo funciona por dentro).*\n",
      "inicial": "import functools\n\ndef memoizar(func):\n    pass\n\n\n@memoizar\ndef fib(n):\n    pass\n",
      "pruebas": [
       [
        "fib(10)",
        "assert fib(10) == 55"
       ],
       [
        "fib(200) rápido",
        "import time\nt = time.time()\nr = fib(200)\nassert r == 280571172992510140037611932413038677189525, 'valor incorrecto'\nassert time.time() - t < 1"
       ],
       [
        "Caché visible",
        "fib.limpiar()\nfib(5)\nassert set(fib.cache) >= {(0,), (1,), (5,)}, f'claves: {list(fib.cache)[:6]}'"
       ],
       [
        "limpiar vacía el caché",
        "fib(3); fib.limpiar()\nassert len(fib.cache) == 0"
       ],
       [
        "No usa lru_cache",
        "assert not hasattr(fib, 'cache_info'), 'implementa el caché a mano'"
       ]
      ],
      "pistas": [
       "La clave del caché puede ser la tupla `args` completa.",
       "Dentro de `fib`, las llamadas recursivas también pasan por el decorador porque el nombre `fib` ya apunta a la versión decorada.",
       "Para `limpiar`, define una función interna que llame a `cache.clear()` y asígnala como atributo."
      ]
     }
    ]
   },
   {
    "id": "py-iteradores",
    "titulo": "Protocolo de iteración y context managers",
    "nivel": "avanzado",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "Real-Time-Happiness-Prediction-Pipeline"
    ],
    "concepto": "\n## Protocolo de iteración\n- Un **iterable** tiene `__iter__()` que devuelve un **iterador**.\n- Un **iterador** tiene `__next__()` que devuelve el siguiente valor o lanza `StopIteration`.\n- Si `__iter__` es un generador (usa `yield`), Python se encarga del resto. Así funcionan los `Dataset`/`DataLoader` de PyTorch por dentro.\n- `yield from otro_iterable` delega en otro generador.\n\n## Pipelines de generadores\nEncadenar generadores (`leer → filtrar → transformar`) procesa flujos de datos sin cargarlos en memoria: la base del streaming (tu proyecto de Kafka).\n\n## Context managers\nObjetos usables con `with`. Implementan:\n- `__enter__(self)`: se ejecuta al entrar; lo que devuelve se asigna a la variable del `as`.\n- `__exit__(self, tipo, valor, traza)`: se ejecuta **siempre** al salir. Si devuelve `True` la excepción se suprime.\n\nAtajo: `@contextlib.contextmanager` con un generador que hace `yield` una vez (lo de antes del `yield` es el enter; lo de después, en un `finally`, el exit).\n\nCasos reales: `open`, conexiones a BD, `torch.no_grad()`, `torch.autocast`, transacciones de SQLAlchemy.\n",
    "ejemplo": "\nimport contextlib, time\n\nclass Cuenta:\n    '''Iterable que se puede recorrer varias veces.'''\n    def __init__(self, n):\n        self.n = n\n    def __iter__(self):\n        for i in range(self.n):\n            yield i\n\nc = Cuenta(3)\nprint(list(c), list(c))      # se recorre dos veces sin problema\n\ndef numeros():\n    yield from range(3)\n    yield from \"ab\"\nprint(list(numeros()))\n\n@contextlib.contextmanager\ndef etapa(nombre):\n    print(f\"[{nombre}] inicio\")\n    t0 = time.perf_counter()\n    try:\n        yield nombre.upper()\n    finally:\n        print(f\"[{nombre}] fin en {time.perf_counter() - t0:.3f}s\")\n\nwith etapa(\"extract\") as e:\n    print(\"dentro de\", e)\n",
    "recursos": [
     [
      "Tipos de iteradores (docs)",
      "https://docs.python.org/es/3/library/stdtypes.html#iterator-types"
     ],
     [
      "contextlib (docs)",
      "https://docs.python.org/es/3/library/contextlib.html"
     ],
     [
      "Generator Tricks for Systems Programmers (David Beazley)",
      "https://www.dabeaz.com/generators/"
     ],
     [
      "Real Python: Context Managers and the with Statement",
      "https://realpython.com/python-with-statement/"
     ],
     [
      "PEP 343: la sentencia with",
      "https://peps.python.org/pep-0343/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-it-1",
      "titulo": "Ventana deslizante",
      "enunciado": "\nEscribe la clase `Ventanas(datos, tamano, paso=1)` que sea **iterable** y produzca tuplas de `tamano` elementos consecutivos, avanzando `paso` posiciones cada vez. Solo ventanas completas.\n\n- Debe poder recorrerse **varias veces**.\n- `datos` es una secuencia (lista/tupla).\n\n```\nlist(Ventanas([1, 2, 3, 4, 5], 3))          -> [(1, 2, 3), (2, 3, 4), (3, 4, 5)]\nlist(Ventanas([1, 2, 3, 4, 5, 6], 2, 2))    -> [(1, 2), (3, 4), (5, 6)]\n```\n",
      "inicial": "class Ventanas:\n    def __init__(self, datos, tamano, paso=1):\n        pass\n",
      "pruebas": [
       [
        "Paso 1",
        "r = list(Ventanas([1, 2, 3, 4, 5], 3))\nassert r == [(1, 2, 3), (2, 3, 4), (3, 4, 5)], f'obtuve {r}'"
       ],
       [
        "Paso 2",
        "assert list(Ventanas([1, 2, 3, 4, 5, 6], 2, 2)) == [(1, 2), (3, 4), (5, 6)]"
       ],
       [
        "Se puede recorrer dos veces",
        "v = Ventanas([1, 2, 3], 2)\nassert list(v) == list(v) == [(1, 2), (2, 3)]"
       ],
       [
        "Tamaño mayor que los datos",
        "assert list(Ventanas([1, 2], 5)) == []"
       ],
       [
        "Paso que no encaja",
        "assert list(Ventanas([1, 2, 3, 4, 5], 2, 3)) == [(1, 2), (4, 5)]"
       ]
      ],
      "pistas": [
       "Si `__iter__` es un generador (tiene `yield`), cada llamada a `iter()` crea un recorrido nuevo.",
       "`range(inicio, fin, paso)` puede darte las posiciones de inicio de cada ventana. Calcula bien el `fin`."
      ]
     },
     {
      "id": "py-it-2",
      "titulo": "Context manager de transacción",
      "enunciado": "\nSimula una transacción sobre un dict. Escribe la clase `Transaccion(datos)`:\n\n- Al entrar (`with Transaccion(d) as t:`), `t` es una **copia** de `d` sobre la que trabajas.\n- Si el bloque termina sin errores, los cambios de `t` se aplican a `d` (commit): `d` debe quedar igual a `t` (mismo objeto `d`, modificado).\n- Si hay una excepción, `d` queda intacto (rollback) y la excepción **se propaga**.\n- Además, la clase cuenta en el atributo de clase `Transaccion.commits` cuántas transacciones exitosas hubo.\n",
      "inicial": "class Transaccion:\n    commits = 0\n\n    def __init__(self, datos):\n        pass\n",
      "pruebas": [
       [
        "Commit aplica cambios",
        "Transaccion.commits = 0\nd = {'a': 1}\nwith Transaccion(d) as t:\n    t['b'] = 2\n    t['a'] = 10\nassert d == {'a': 10, 'b': 2}, f'd={d}'\nassert Transaccion.commits == 1"
       ],
       [
        "Rollback si hay error",
        "d = {'a': 1}\ntry:\n    with Transaccion(d) as t:\n        t['a'] = 99\n        raise RuntimeError('fallo')\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError('la excepción debía propagarse')\nassert d == {'a': 1}, f'd={d}'"
       ],
       [
        "Commit modifica el mismo objeto",
        "d = {'x': 0}\nalias = d\nwith Transaccion(d) as t:\n    del t['x']\nassert alias is d and alias == {}, f'alias={alias}'"
       ],
       [
        "Contador solo cuenta éxitos",
        "Transaccion.commits = 0\ntry:\n    with Transaccion({}):\n        raise ValueError\nexcept ValueError:\n    pass\nwith Transaccion({}):\n    pass\nassert Transaccion.commits == 1"
       ]
      ],
      "pistas": [
       "`__exit__` recibe `(tipo, valor, traza)`; si `tipo` es `None`, no hubo error.",
       "Para modificar el dict original *en el lugar*: vacíalo y actualízalo con el contenido de la copia (`clear` y `update`).",
       "Si `__exit__` devuelve algo falso (o nada), la excepción se propaga sola."
      ]
     }
    ]
   },
   {
    "id": "py-profesional",
    "titulo": "Código profesional: typing, logging y pruebas",
    "nivel": "avanzado",
    "repos": [
     "ETL_Class",
     "datalife",
     "Healthcare-Data-Warehouse-ETL-Pipeline"
    ],
    "concepto": "\n## Type hints\n```python\nfrom typing import Iterable\n\ndef promedio(valores: Iterable[float], *, redondeo: int | None = None) -> float: ...\n```\n- No cambian la ejecución; los revisa una herramienta como **mypy** o tu IDE.\n- `list[int]`, `dict[str, float]`, `X | None` (3.10+), `Callable[[int], str]`, `TypedDict`, `Protocol`.\n\n## Logging (no `print`)\nEn tus ETL usaste `logging`. Lo básico:\n```python\nlogger = logging.getLogger(__name__)\nlogger.info(\"cargadas %d filas\", n)     # formato perezoso con %\n```\n- Niveles: DEBUG < INFO < WARNING < ERROR < CRITICAL.\n- Se configura **una vez** en el punto de entrada (`basicConfig` o handlers), nunca dentro de las librerías.\n- Un `Handler` decide a dónde va (consola, archivo, `StringIO`); un `Formatter` decide el formato.\n\n## Pruebas con pytest\n- Funciones `test_*` con `assert` simples.\n- `pytest.raises(ValueError)` para errores esperados; `@pytest.mark.parametrize` para muchos casos.\n- Una buena prueba **falla** cuando el código está mal. Eso es lo que vas a practicar: escribir pruebas que detecten errores (*mutation testing*).\n",
    "ejemplo": "\nimport io\nimport logging\n\nbuffer = io.StringIO()\nlogger = logging.getLogger(\"demo.etl\")\nlogger.setLevel(logging.DEBUG)\nhandler = logging.StreamHandler(buffer)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(name)s | %(message)s\"))\nlogger.addHandler(handler)\n\nlogger.debug(\"conectando…\")\nlogger.info(\"leídas %d filas de %s\", 1200, \"pacientes.csv\")\nlogger.warning(\"hay %d nulos\", 3)\nprint(buffer.getvalue())\n\ndef area(base: float, altura: float) -> float:\n    '''Área de un triángulo.'''\n    return base * altura / 2\n\nprint(area.__annotations__)\n",
    "recursos": [
     [
      "typing (docs)",
      "https://docs.python.org/es/3/library/typing.html"
     ],
     [
      "Logging HOWTO (docs oficiales)",
      "https://docs.python.org/es/3/howto/logging.html"
     ],
     [
      "pytest: Get started",
      "https://docs.pytest.org/en/stable/getting-started.html"
     ],
     [
      "mypy: cheat sheet de type hints",
      "https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html"
     ],
     [
      "PEP 8: guía de estilo",
      "https://peps.python.org/pep-0008/"
     ],
     [
      "The Hitchhiker's Guide to Python: Testing",
      "https://docs.python-guide.org/writing/tests/"
     ]
    ],
    "ejercicios": [
     {
      "id": "py-pro-1",
      "titulo": "Escribe pruebas que atrapen errores",
      "enunciado": "\nLa función `normalizar_telefono(texto)` (ya definida en la preparación, no la ves) debe:\n- quitar espacios, guiones y paréntesis,\n- quitar el prefijo `+57` o `57` si el resultado tiene 12 dígitos empezando por 57,\n- devolver los 10 dígitos de un celular colombiano (empieza por `3`),\n- lanzar `ValueError` si el resultado no tiene 10 dígitos o no empieza por `3`.\n\nEscribe **funciones de prueba** `test_...` (al menos 4) usando `assert` que verifiquen ese comportamiento. Las vamos a correr contra la versión correcta (todas deben pasar) y contra **5 versiones con errores** (cada una debe ser detectada por al menos una de tus pruebas).\n\nPara probar que algo lanza `ValueError` sin pytest, usa `try/except` o define tu propia ayuda.\n",
      "preparacion": "import re as _re\n\ndef _correcta(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.isdigit() or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m1(texto):\n    d = _re.sub(r'[\\s\\-]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m2(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if texto.strip().startswith('+57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return d\n\ndef _m3(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    return d\n\ndef _m4(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10:\n        raise ValueError(texto)\n    return d\n\ndef _m5(texto):\n    d = _re.sub(r'[\\s\\-()+]', '', texto)\n    if len(d) == 12 and d.startswith('57'):\n        d = d[2:]\n    if len(d) != 10 or not d.startswith('3'):\n        raise ValueError(texto)\n    return int(d)\n\nnormalizar_telefono = _correcta\n\ndef _correr_tests(ns, impl):\n    ns['normalizar_telefono'] = impl\n    fallos = []\n    for nombre, f in list(ns.items()):\n        if nombre.startswith('test_') and callable(f):\n            f.__globals__['normalizar_telefono'] = impl\n            try:\n                f()\n            except Exception as e:\n                fallos.append(nombre)\n    ns['normalizar_telefono'] = _correcta\n    for nombre, f in list(ns.items()):\n        if nombre.startswith('test_') and callable(f):\n            f.__globals__['normalizar_telefono'] = _correcta\n    return fallos\n",
      "inicial": "# normalizar_telefono ya existe. Escribe tus pruebas:\n\ndef test_formato_con_espacios():\n    pass\n",
      "pruebas": [
       [
        "Escribiste al menos 4 pruebas",
        "n = [k for k in globals() if k.startswith('test_')]\nassert len(n) >= 4, f'solo hay {len(n)} funciones test_'"
       ],
       [
        "Todas pasan con la versión correcta",
        "f = _correr_tests(globals(), _correcta)\nassert not f, f'estas pruebas fallan con la versión CORRECTA: {f}'"
       ],
       [
        "Detecta error 1 (no quita paréntesis ni +)",
        "assert _correr_tests(globals(), _m1), 'ninguna prueba detectó el error 1'"
       ],
       [
        "Detecta error 2 (solo quita el prefijo si viene con +)",
        "assert _correr_tests(globals(), _m2), 'ninguna prueba detectó el error 2'"
       ],
       [
        "Detecta error 3 (nunca valida)",
        "assert _correr_tests(globals(), _m3), 'ninguna prueba detectó el error 3'"
       ],
       [
        "Detecta error 4 (no revisa que empiece por 3)",
        "assert _correr_tests(globals(), _m4), 'ninguna prueba detectó el error 4'"
       ],
       [
        "Detecta error 5 (devuelve int)",
        "assert _correr_tests(globals(), _m5), 'ninguna prueba detectó el error 5'"
       ]
      ],
      "pistas": [
       "Piensa en casos de **cada regla** del enunciado: formatos con símbolos, con prefijo, inválidos.",
       "Un número como `3057123456` empieza por 3 pero también por… ¿qué pasa con el prefijo si no tiene 12 dígitos?",
       "Verifica también el **tipo** del resultado, no solo el valor.",
       "Para errores: `try: f(x)` / `except ValueError: pass` / `else: raise AssertionError(...)`."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "py-pro-2",
      "titulo": "Logger configurado y funciones tipadas",
      "enunciado": "\n1. Escribe `crear_logger(nombre, destino)` que devuelva un `logging.Logger` con nivel `INFO`, que escriba en el stream `destino` (un `StringIO` en las pruebas) con el formato `NIVEL - nombre - mensaje` (por ejemplo `WARNING - etl - 3 nulos`). Si se llama dos veces con el mismo nombre **no debe duplicar** mensajes. No debe propagar al logger raíz.\n\n2. Escribe `limpiar_montos(valores: list[str], logger: logging.Logger) -> list[float]` con **type hints** y docstring: convierte cada texto a float (acepta `\"1.234,50\"` estilo colombiano → `1234.5`); los que no se puedan convertir se omiten y se registra un `WARNING` con el texto `monto inválido: <valor>`.\n",
      "inicial": "import logging\n\ndef crear_logger(nombre, destino):\n    pass\n\n\ndef limpiar_montos(valores, logger):\n    pass\n",
      "pruebas": [
       [
        "Formato del logger",
        "import io\nb = io.StringIO()\nlg = crear_logger('etl_a', b)\nlg.warning('3 nulos')\nassert b.getvalue() == 'WARNING - etl_a - 3 nulos\\n', repr(b.getvalue())"
       ],
       [
        "Nivel INFO (DEBUG no sale)",
        "import io\nb = io.StringIO()\nlg = crear_logger('etl_b', b)\nlg.debug('oculto'); lg.info('visible')\nassert 'oculto' not in b.getvalue() and 'visible' in b.getvalue()"
       ],
       [
        "No duplica handlers",
        "import io\nb = io.StringIO()\ncrear_logger('etl_c', b)\nlg = crear_logger('etl_c', b)\nlg.info('una vez')\nassert b.getvalue().count('una vez') == 1, repr(b.getvalue())"
       ],
       [
        "No propaga",
        "import io\nassert crear_logger('etl_d', io.StringIO()).propagate is False"
       ],
       [
        "limpiar_montos convierte",
        "import io\nlg = crear_logger('etl_e', io.StringIO())\nr = limpiar_montos(['1.234,50', '20', '3,5'], lg)\nassert r == [1234.5, 20.0, 3.5], f'obtuve {r}'"
       ],
       [
        "limpiar_montos registra inválidos",
        "import io\nb = io.StringIO()\nlg = crear_logger('etl_f', b)\nr = limpiar_montos(['10', 'abc'], lg)\nassert r == [10.0] and 'WARNING - etl_f - monto inválido: abc' in b.getvalue(), repr(b.getvalue())"
       ],
       [
        "Type hints y docstring",
        "a = limpiar_montos.__annotations__\nassert 'valores' in a and 'logger' in a and 'return' in a, f'anotaciones: {a}'\nassert limpiar_montos.__doc__, 'falta docstring'"
       ]
      ],
      "pistas": [
       "`logging.getLogger(nombre)` siempre devuelve el mismo objeto para el mismo nombre: revisa si ya tiene handlers antes de agregar otro.",
       "El formato usa los atributos `%(levelname)s`, `%(name)s` y `%(message)s`.",
       "Para el formato colombiano: primero quita los puntos de miles y luego cambia la coma decimal por punto."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "numpy",
  "titulo": "NumPy",
  "icono": "🔢",
  "lecciones": [
   {
    "id": "np-arrays",
    "titulo": "Arrays: creación, forma, indexación y máscaras",
    "nivel": "basico",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "PENGWIN_PelvicFracSeg",
     "lluvia-valle-kan"
    ],
    "concepto": "\n## ¿Por qué NumPy?\nUn `ndarray` guarda datos **homogéneos** en un bloque contiguo de memoria. Las operaciones corren en C, sin el costo del intérprete por elemento. Pandas, scikit-learn y PyTorch están construidos sobre esta idea.\n\n## Atributos clave\n`a.shape` (forma), `a.ndim` (número de ejes), `a.dtype` (tipo), `a.size` (elementos).\n\n## Crear arrays\n`np.array(lista)`, `np.zeros((3, 4))`, `np.ones`, `np.full`, `np.arange(0, 10, 2)`, `np.linspace(0, 1, 5)`, `np.eye(n)`, `rng = np.random.default_rng(42)`.\n\n## Indexación\n- `a[i, j]` (no `a[i][j]`), slicing por eje: `a[1:, ::2]`.\n- Un **slice es una vista**: modificarlo modifica el original. Usa `.copy()` si necesitas independencia.\n- **Indexación booleana** (máscaras): `a[a > 0]` devuelve una copia con los elementos que cumplen. Combina con `&`, `|`, `~` y **paréntesis**: `a[(a > 0) & (a < 10)]`.\n- **Fancy indexing**: `a[[0, 2, 4]]` toma posiciones arbitrarias.\n\n## Cambiar forma\n`reshape(filas, -1)` (el `-1` se calcula solo), `ravel()`, `a.T`, `np.newaxis` / `None` para agregar ejes, `np.concatenate`, `np.stack`, `np.vstack`.\n",
    "ejemplo": "\nimport numpy as np\n\nnotas = np.array([[4.5, 3.2, 2.8],\n                  [3.9, 4.1, 4.7],\n                  [2.0, 3.5, 3.0]])\nprint(notas.shape, notas.ndim, notas.dtype)\n\nprint(notas[1, 2], notas[:, 0], notas[-1])   # elemento, columna, última fila\nvista = notas[:2, :2]\nvista[0, 0] = 0          # ¡modifica notas!\nprint(notas[0])\n\nmascara = notas >= 3.0\nprint(mascara)\nprint(\"aprobadas:\", notas[mascara])\nprint(\"cuántas por estudiante:\", mascara.sum(axis=1))\n\nv = np.arange(12)\nprint(v.reshape(3, -1))\nprint(v[[0, 5, 11]])\n",
    "recursos": [
     [
      "NumPy: the absolute basics for beginners",
      "https://numpy.org/doc/stable/user/absolute_beginners.html"
     ],
     [
      "Indexing on ndarrays (guía oficial)",
      "https://numpy.org/doc/stable/user/basics.indexing.html"
     ],
     [
      "Copies and views",
      "https://numpy.org/doc/stable/user/basics.copies.html"
     ],
     [
      "Paper: Array programming with NumPy (Nature, 2020)",
      "https://www.nature.com/articles/s41586-020-2649-2"
     ],
     [
      "From Python to NumPy (Nicolas Rougier, libro libre)",
      "https://www.labri.fr/perso/nrougier/from-python-to-numpy/"
     ]
    ],
    "ejercicios": [
     {
      "id": "np-arr-1",
      "titulo": "Tablero con borde",
      "enunciado": "\nEscribe `tablero(n)` que devuelva un array `n × n` de enteros con **1 en todo el borde** y **0 en el interior**. Sin bucles.\n\n```\ntablero(4) ->\n[[1 1 1 1]\n [1 0 0 1]\n [1 0 0 1]\n [1 1 1 1]]\n```\n",
      "inicial": "import numpy as np\n\ndef tablero(n):\n    pass\n",
      "pruebas": [
       [
        "n = 4",
        "r = tablero(4)\nesperado = np.array([[1,1,1,1],[1,0,0,1],[1,0,0,1],[1,1,1,1]])\nassert isinstance(r, np.ndarray), 'debe devolver un ndarray'\nassert np.array_equal(r, esperado), f'obtuve\\n{r}'"
       ],
       [
        "n = 2 (todo borde)",
        "assert np.array_equal(tablero(2), np.ones((2, 2)))"
       ],
       [
        "dtype entero",
        "assert np.issubdtype(tablero(3).dtype, np.integer), f'dtype={tablero(3).dtype}'"
       ],
       [
        "Forma correcta",
        "assert tablero(7).shape == (7, 7) and tablero(7).sum() == 24"
       ]
      ],
      "pistas": [
       "Empieza con un array lleno de unos (o de ceros) y modifica una región con slicing.",
       "El interior son las filas y columnas de la segunda a la penúltima: `1:-1`."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-arr-2",
      "titulo": "Limpiar lecturas con máscaras",
      "enunciado": "\nRecibes un array de lecturas de un sensor. Los valores negativos y los mayores a `500` son errores.\n\nEscribe `limpiar(lecturas)` que devuelva una tupla `(limpio, n_invalidas)`:\n- `limpio`: **nuevo** array `float` igual al original pero con los inválidos reemplazados por `np.nan`,\n- `n_invalidas`: cuántos había.\n\nNo modifiques el array de entrada y no uses bucles.\n",
      "inicial": "import numpy as np\n\ndef limpiar(lecturas):\n    pass\n",
      "pruebas": [
       [
        "Reemplaza inválidos",
        "r, n = limpiar(np.array([10, -1, 600, 0, 500]))\nassert n == 2, f'n={n}'\nnp.testing.assert_array_equal(r, [10, np.nan, np.nan, 0, 500])"
       ],
       [
        "Devuelve float",
        "r, _ = limpiar(np.array([1, 2]))\nassert r.dtype.kind == 'f', f'dtype={r.dtype}'"
       ],
       [
        "No modifica la entrada",
        "a = np.array([5.0, -3.0])\nlimpiar(a)\nassert a[1] == -3.0, 'modificaste el array original'"
       ],
       [
        "n es int",
        "_, n = limpiar(np.array([-1, -2]))\nassert int(n) == n == 2"
       ]
      ],
      "pistas": [
       "Crea una máscara booleana combinando dos condiciones con `|` (y paréntesis).",
       "`astype(float)` crea una copia nueva, y además permite guardar `nan`.",
       "Sumar una máscara booleana cuenta los `True`."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-arr-3",
      "titulo": "De días a semanas",
      "enunciado": "\n`diario` es un array 1D con la lluvia de `7 × k` días consecutivos que empiezan un lunes.\n\nEscribe `resumen_semanal(diario)` que devuelva `(total_por_semana, dia_mas_lluvioso)`:\n- `total_por_semana`: array de `k` elementos con la suma de cada semana,\n- `dia_mas_lluvioso`: índice (0 = lunes … 6 = domingo) del día de la semana con mayor **promedio** a lo largo de todas las semanas (como `int` de Python).\n",
      "inicial": "import numpy as np\n\ndef resumen_semanal(diario):\n    pass\n",
      "pruebas": [
       [
        "Dos semanas",
        "d = np.array([1,0,0,5,0,0,2,  3,0,0,1,0,0,2])\ntot, dia = resumen_semanal(d)\nnp.testing.assert_array_equal(tot, [8, 6])\nassert dia == 3, f'dia={dia}'"
       ],
       [
        "dia es int de Python",
        "_, dia = resumen_semanal(np.arange(14))\nassert type(dia) is int, f'tipo {type(dia)}'"
       ],
       [
        "Domingo más lluvioso",
        "_, dia = resumen_semanal(np.tile([0,0,0,0,0,0,9], 4))\nassert dia == 6"
       ]
      ],
      "pistas": [
       "Cambia la forma a `(semanas, 7)`: cada fila es una semana y cada columna un día.",
       "Las agregaciones aceptan `axis=`: ¿sobre qué eje sumas para obtener totales por semana y sobre cuál promedias para los días?",
       "`argmax` te da la posición del máximo. Conviértelo con `int()`."
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   },
   {
    "id": "np-vectorizacion",
    "titulo": "Vectorización, broadcasting y agregaciones",
    "nivel": "basico",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "Logistics-Delivery-Prediction-Platform"
    ],
    "concepto": "\n## Vectorizar = pensar en arrays completos\nEn vez de `for x in a: ...` escribes la operación sobre todo el array: `a * 2 + 1`, `np.sqrt(a)`, `np.exp(a)`. Las funciones elemento a elemento se llaman **ufuncs**.\n\n## Agregaciones y el parámetro `axis`\n`sum`, `mean`, `std`, `min`, `max`, `argmin`, `argmax`, `cumsum`, `percentile`.\n- `axis=0` colapsa las **filas** (resultado: una cifra por columna).\n- `axis=1` colapsa las **columnas** (una cifra por fila).\n- `keepdims=True` conserva el eje con tamaño 1: muy útil para broadcasting.\n- Versiones que ignoran NaN: `np.nanmean`, `np.nansum`…\n\n## Broadcasting\nNumPy alinea las formas **desde la derecha**; dos dimensiones son compatibles si son iguales o una es 1. Ejemplos:\n- `(5, 3) - (3,)` → resta un vector a cada fila.\n- `(5, 1) * (1, 4)` → produce `(5, 4)`.\n- `(n, 1, d) - (1, m, d)` → `(n, m, d)`: todas las parejas de puntos. ¡Así se calculan distancias sin bucles!\n\n## Elegir valores\n`np.where(cond, a, b)`, `np.select([c1, c2], [v1, v2], default)`, `np.clip(a, lo, hi)`.\n",
    "ejemplo": "\nimport numpy as np\n\nprecios = np.array([[10.0, 12.0, 9.0],\n                    [20.0, 18.0, 25.0]])\niva = np.array([0.19, 0.05, 0.0])          # uno por producto (columna)\n\nprint(precios * (1 + iva))                  # broadcasting (2,3) * (3,)\nprint(precios.mean(axis=0), precios.mean(axis=1))\nprint(precios.max(axis=1, keepdims=True).shape)\n\n# tabla de multiplicar con broadcasting\nfilas = np.arange(1, 4)[:, None]    # (3, 1)\ncols = np.arange(1, 5)[None, :]     # (1, 4)\nprint(filas * cols)\n\ntemps = np.array([12, 25, 31, 18])\nprint(np.where(temps > 20, \"calor\", \"fresco\"))\nprint(np.select([temps < 15, temps < 28], [\"frío\", \"templado\"], \"caliente\"))\n",
    "recursos": [
     [
      "Broadcasting (guía oficial)",
      "https://numpy.org/doc/stable/user/basics.broadcasting.html"
     ],
     [
      "Universal functions (ufunc)",
      "https://numpy.org/doc/stable/reference/ufuncs.html"
     ],
     [
      "Python Data Science Handbook: Computation on Arrays — Broadcasting",
      "https://jakevdp.github.io/PythonDataScienceHandbook/02.05-computation-on-arrays-broadcasting.html"
     ],
     [
      "100 NumPy exercises (repo)",
      "https://github.com/rougier/numpy-100"
     ]
    ],
    "ejercicios": [
     {
      "id": "np-vec-1",
      "titulo": "Estandarizar columnas (z-score)",
      "enunciado": "\nEscribe `estandarizar(X)` que reciba una matriz `(n, d)` y devuelva una nueva donde **cada columna** tenga media 0 y desviación estándar 1 (desviación poblacional, `ddof=0`).\n\nSi una columna tiene desviación 0 (constante), esa columna debe quedar en **ceros** (no `nan`). Sin bucles.\n\n*Es lo que hace `StandardScaler` de scikit-learn, que usaste en Logistics.*\n",
      "inicial": "import numpy as np\n\ndef estandarizar(X):\n    pass\n",
      "pruebas": [
       [
        "Media 0 y std 1",
        "rng = np.random.default_rng(0)\nX = rng.normal(5, 3, size=(100, 4))\nZ = estandarizar(X)\nassert np.allclose(Z.mean(axis=0), 0), Z.mean(axis=0)\nassert np.allclose(Z.std(axis=0), 1), Z.std(axis=0)"
       ],
       [
        "Columna constante -> ceros",
        "X = np.array([[1.0, 7.0], [3.0, 7.0], [5.0, 7.0]])\nZ = estandarizar(X)\nassert not np.isnan(Z).any(), 'hay nan'\nassert np.allclose(Z[:, 1], 0)"
       ],
       [
        "Valores concretos",
        "Z = estandarizar(np.array([[1.0], [3.0]]))\nassert np.allclose(Z.ravel(), [-1, 1]), Z.ravel()"
       ],
       [
        "No modifica la entrada",
        "X = np.array([[1.0], [3.0]])\nestandarizar(X)\nassert X[0, 0] == 1.0"
       ]
      ],
      "pistas": [
       "Calcula la media y la desviación por columna (¿qué `axis`?). El broadcasting resta la media a cada fila automáticamente.",
       "Para evitar dividir entre 0: `np.where` puede reemplazar las desviaciones 0 por 1 (el numerador ya será 0)."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-vec-2",
      "titulo": "Matriz de distancias sin bucles",
      "enunciado": "\nEscribe `distancias(A, B)` que reciba `A` de forma `(n, d)` y `B` de forma `(m, d)` y devuelva la matriz `(n, m)` de **distancias euclidianas** entre cada punto de `A` y cada punto de `B`.\n\nProhibido usar bucles y `scipy`. Debe calcular 1000 × 1000 puntos en menos de 2 s.\n\n*Esto es el corazón de KNN, de K-means y de la búsqueda de vecinos en tu sistema RAG.*\n",
      "inicial": "import numpy as np\n\ndef distancias(A, B):\n    pass\n",
      "pruebas": [
       [
        "Caso pequeño",
        "A = np.array([[0, 0], [3, 4]])\nB = np.array([[0, 0], [6, 8], [3, 0]])\nD = distancias(A, B)\nassert D.shape == (2, 3), f'forma {D.shape}'\nassert np.allclose(D, [[0, 10, 3], [5, 5, 4]]), D"
       ],
       [
        "Coincide con cálculo directo",
        "rng = np.random.default_rng(1)\nA, B = rng.random((5, 3)), rng.random((4, 3))\nesperado = np.array([[np.linalg.norm(a - b) for b in B] for a in A])\nassert np.allclose(distancias(A, B), esperado)"
       ],
       [
        "Rendimiento 1000 x 1000",
        "import time\nrng = np.random.default_rng(2)\nA, B = rng.random((1000, 8)), rng.random((1000, 8))\nt = time.time(); D = distancias(A, B)\nassert D.shape == (1000, 1000) and time.time() - t < 2"
       ]
      ],
      "pistas": [
       "Agrega ejes con `None` para que las formas sean `(n, 1, d)` y `(1, m, d)`.",
       "Resta, eleva al cuadrado, suma sobre el último eje y saca raíz. O busca `np.linalg.norm` con `axis`.",
       "Reto extra: hay una versión que no crea el array `(n, m, d)` usando la identidad ‖a−b‖² = ‖a‖² + ‖b‖² − 2a·b."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-vec-3",
      "titulo": "One-hot encoding",
      "enunciado": "\nEscribe `one_hot(etiquetas, n_clases=None)` que reciba un array 1D de enteros `0..k-1` y devuelva una matriz `(n, n_clases)` de enteros con un 1 en la columna de su clase. Si `n_clases` es `None`, usa `max + 1`. Sin bucles.\n\n```\none_hot(np.array([2, 0, 1])) ->\n[[0 0 1]\n [1 0 0]\n [0 1 0]]\n```\n",
      "inicial": "import numpy as np\n\ndef one_hot(etiquetas, n_clases=None):\n    pass\n",
      "pruebas": [
       [
        "Ejemplo",
        "r = one_hot(np.array([2, 0, 1]))\nassert np.array_equal(r, [[0,0,1],[1,0,0],[0,1,0]]), r"
       ],
       [
        "n_clases explícito",
        "assert one_hot(np.array([0, 1]), 4).shape == (2, 4)"
       ],
       [
        "Suma por fila = 1",
        "r = one_hot(np.random.default_rng(0).integers(0, 5, 50))\nassert (r.sum(axis=1) == 1).all()"
       ]
      ],
      "pistas": [
       "Una forma: crear una matriz de ceros y usar fancy indexing con dos arrays de índices (filas y columnas).",
       "Otra forma: indexar las filas de `np.eye(n_clases)` con las etiquetas."
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   },
   {
    "id": "np-algebra",
    "titulo": "Álgebra lineal y aleatoriedad reproducible",
    "nivel": "intermedio",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "Estadistica",
     "lluvia-valle-kan"
    ],
    "concepto": "\n## Producto matricial\n`A @ B` (o `np.matmul`). `*` es elemento a elemento. `np.dot` para vectores.\n\n## `np.linalg`\n- `solve(A, b)` resuelve `Ax = b` (mejor que invertir: más estable y rápido).\n- `inv`, `det`, `norm`, `eig`, `svd`.\n- `lstsq(X, y)` resuelve **mínimos cuadrados**: la base de la regresión lineal. Para ajustar `y ≈ m·x + b` armas la **matriz de diseño** `X = [x, 1]`.\n\n## Aleatoriedad moderna\n```python\nrng = np.random.default_rng(42)       # generador con semilla\nrng.normal(0, 1, size=1000)\nrng.integers(0, 10, size=5)\nrng.choice(arr, size=3, replace=False)\nrng.permutation(n)\n```\nLa API vieja (`np.random.seed`, `np.random.rand`) usa un estado **global**; la nueva es reproducible y segura para paralelismo. En tus notebooks de PyTorch usaste `torch.manual_seed`: es la misma idea.\n\n## Monte Carlo\nEstimar una cantidad simulando muchos experimentos aleatorios y promediando. Vectorizado, simular un millón de casos toma milisegundos.\n",
    "ejemplo": "\nimport numpy as np\n\nA = np.array([[3.0, 1.0], [1.0, 2.0]])\nb = np.array([9.0, 8.0])\nx = np.linalg.solve(A, b)\nprint(x, A @ x)\n\nrng = np.random.default_rng(7)\nprint(rng.integers(1, 7, size=10))                 # 10 dados\nprint(rng.choice([\"a\", \"b\", \"c\"], size=2, replace=False))\n\n# Monte Carlo: probabilidad de que la suma de 2 dados sea 7\ndados = rng.integers(1, 7, size=(200_000, 2))\nprint((dados.sum(axis=1) == 7).mean(), 1 / 6)\n\n# mismas semillas -> mismos números\nprint(np.random.default_rng(1).random(3), np.random.default_rng(1).random(3))\n",
    "recursos": [
     [
      "numpy.linalg (referencia)",
      "https://numpy.org/doc/stable/reference/routines.linalg.html"
     ],
     [
      "Random Generator (API moderna)",
      "https://numpy.org/doc/stable/reference/random/generator.html"
     ],
     [
      "NEP 19: por qué cambió la API aleatoria",
      "https://numpy.org/neps/nep-0019-rng-policy.html"
     ],
     [
      "3Blue1Brown: Essence of linear algebra (video)",
      "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"
     ],
     [
      "Mathematics for Machine Learning (libro libre)",
      "https://mml-book.github.io/"
     ]
    ],
    "ejercicios": [
     {
      "id": "np-alg-1",
      "titulo": "Regresión lineal con mínimos cuadrados",
      "enunciado": "\nEscribe `ajustar_recta(x, y)` que devuelva `(pendiente, intercepto)` de la recta de mínimos cuadrados `y ≈ pendiente·x + intercepto`, como `float`.\n\nLuego escribe `r2(x, y, pendiente, intercepto)` que devuelva el coeficiente de determinación R².\n\nNo uses `np.polyfit` ni scikit-learn: arma la matriz de diseño y usa `np.linalg`.\n",
      "inicial": "import numpy as np\n\ndef ajustar_recta(x, y):\n    pass\n\n\ndef r2(x, y, pendiente, intercepto):\n    pass\n",
      "pruebas": [
       [
        "Recta exacta",
        "m, b = ajustar_recta(np.array([0, 1, 2, 3]), np.array([1, 3, 5, 7]))\nassert np.isclose(m, 2) and np.isclose(b, 1), (m, b)"
       ],
       [
        "Datos con ruido",
        "rng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 200)\ny = 3.5 * x - 2 + rng.normal(0, 0.5, 200)\nm, b = ajustar_recta(x, y)\nassert abs(m - 3.5) < 0.05 and abs(b + 2) < 0.2, (m, b)"
       ],
       [
        "R² perfecto = 1",
        "x = np.arange(5.0)\nassert np.isclose(r2(x, 2 * x + 1, 2, 1), 1.0)"
       ],
       [
        "R² con ruido",
        "rng = np.random.default_rng(3)\nx = np.arange(50.0); y = x + rng.normal(0, 5, 50)\nm, b = ajustar_recta(x, y)\nesperado = 1 - ((y - (m*x+b))**2).sum() / ((y - y.mean())**2).sum()\nassert np.isclose(r2(x, y, m, b), esperado)"
       ]
      ],
      "pistas": [
       "La matriz de diseño tiene una columna con `x` y otra columna de unos. Mira `np.column_stack` o `np.vstack(...).T`.",
       "`np.linalg.lstsq(X, y, rcond=None)` devuelve una tupla: la solución es el primer elemento.",
       "R² = 1 − (suma de residuos al cuadrado) / (suma de (y − media)²)."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-alg-2",
      "titulo": "Monte Carlo reproducible",
      "enunciado": "\nEscribe `estimar_pi(n, semilla)` que estime π lanzando `n` puntos uniformes en el cuadrado `[0,1]×[0,1]` y contando cuántos caen dentro del cuarto de círculo de radio 1. Usa `np.random.default_rng(semilla)` y **genera todos los puntos de una vez** con `rng.random((n, 2))`.\n\nDebe ser reproducible: misma semilla → mismo resultado.\n",
      "inicial": "import numpy as np\n\ndef estimar_pi(n, semilla):\n    pass\n",
      "pruebas": [
       [
        "Precisión con 1 millón de puntos",
        "r = estimar_pi(1_000_000, 0)\nassert abs(r - np.pi) < 0.01, r"
       ],
       [
        "Reproducible",
        "assert estimar_pi(1000, 5) == estimar_pi(1000, 5)"
       ],
       [
        "Valor exacto con la semilla 42",
        "rng = np.random.default_rng(42)\np = rng.random((10000, 2))\nesperado = 4 * ((p ** 2).sum(axis=1) <= 1).mean()\nassert np.isclose(estimar_pi(10000, 42), esperado), 'usa rng.random((n, 2)) con default_rng(semilla)'"
       ],
       [
        "Rápido",
        "import time\nt = time.time(); estimar_pi(2_000_000, 1)\nassert time.time() - t < 2"
       ]
      ],
      "pistas": [
       "Un punto (x, y) está dentro si x² + y² ≤ 1.",
       "La proporción de puntos dentro aproxima el área del cuarto de círculo (π/4)."
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   },
   {
    "id": "np-avanzado",
    "titulo": "NumPy avanzado: IoU y NMS vectorizados",
    "nivel": "avanzado",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "Taller_3_RPN_H-brido_Multi_Objeto"
    ],
    "concepto": "\n## De tu detección de objetos a NumPy puro\nEn PENGWIN y en el taller de RPN implementaste detección con un **NMS propio**. Aquí vas a reconstruir esas piezas vectorizadas.\n\n## IoU (Intersection over Union)\nCajas en formato `[x1, y1, x2, y2]`.\n- Intersección: esquina superior izquierda = **máximo** de las `x1, y1`; inferior derecha = **mínimo** de las `x2, y2`. Ancho y alto = `max(0, x2 − x1)`.\n- IoU = intersección / (área A + área B − intersección).\n- Con broadcasting `(n, 1)` vs `(1, m)` obtienes la matriz `(n, m)` de IoU en una sola expresión.\n\n## NMS (Non-Maximum Suppression)\n1. Ordena las cajas por puntaje descendente (`argsort()[::-1]`).\n2. Toma la mejor, guárdala, y descarta todas las que tengan IoU > umbral con ella.\n3. Repite con las restantes.\n\nEl bucle externo es inevitable (cada paso depende del anterior), pero el cálculo de IoU dentro debe ser vectorizado.\n\n## Otras herramientas avanzadas\n- `np.einsum(\"ij,jk->ik\", A, B)`: notación de Einstein (lo usaste en PENGWIN).\n- `np.lib.stride_tricks.sliding_window_view(a, k)`: ventanas sin copiar memoria.\n- `np.argpartition` para top-k sin ordenar todo.\n",
    "ejemplo": "\nimport numpy as np\nfrom numpy.lib.stride_tricks import sliding_window_view\n\na = np.arange(10)\nventanas = sliding_window_view(a, 3)\nprint(ventanas)               # (8, 3) sin copiar datos\nprint(ventanas.mean(axis=1))  # media móvil\n\nA = np.arange(6).reshape(2, 3)\nB = np.arange(12).reshape(3, 4)\nprint(np.allclose(np.einsum(\"ij,jk->ik\", A, B), A @ B))\nprint(np.einsum(\"ii->\", np.eye(4)))       # traza\n\npuntajes = np.array([0.1, 0.9, 0.4, 0.75, 0.3])\ntop2 = np.argpartition(puntajes, -2)[-2:]\nprint(top2, np.sort(puntajes)[-2:])\n\n# área de cajas [x1, y1, x2, y2]\ncajas = np.array([[0, 0, 2, 2], [1, 1, 4, 3]])\nprint((cajas[:, 2] - cajas[:, 0]) * (cajas[:, 3] - cajas[:, 1]))\n",
    "recursos": [
     [
      "torchvision.ops.nms (para comparar con tu versión)",
      "https://pytorch.org/vision/stable/generated/torchvision.ops.nms.html"
     ],
     [
      "Paper: Faster R-CNN (RPN + NMS)",
      "https://arxiv.org/abs/1506.01497"
     ],
     [
      "numpy.einsum (referencia)",
      "https://numpy.org/doc/stable/reference/generated/numpy.einsum.html"
     ],
     [
      "sliding_window_view (referencia)",
      "https://numpy.org/doc/stable/reference/generated/numpy.lib.stride_tricks.sliding_window_view.html"
     ],
     [
      "Intersection over Union explicado (PyImageSearch)",
      "https://pyimagesearch.com/2016/11/07/intersection-over-union-iou-for-object-detection/"
     ]
    ],
    "ejercicios": [
     {
      "id": "np-adv-1",
      "titulo": "Matriz de IoU",
      "enunciado": "\nEscribe `iou(A, B)` que reciba cajas `A` de forma `(n, 4)` y `B` de forma `(m, 4)` en formato `[x1, y1, x2, y2]` y devuelva la matriz `(n, m)` de IoU. Sin bucles.\n",
      "inicial": "import numpy as np\n\ndef iou(A, B):\n    pass\n",
      "pruebas": [
       [
        "Caja consigo misma = 1",
        "A = np.array([[0, 0, 10, 10]])\nassert np.allclose(iou(A, A), [[1.0]])"
       ],
       [
        "Sin intersección = 0",
        "assert np.allclose(iou(np.array([[0,0,1,1]]), np.array([[2,2,3,3]])), 0)"
       ],
       [
        "Caso conocido",
        "r = iou(np.array([[0, 0, 2, 2]]), np.array([[1, 1, 3, 3], [0, 0, 2, 1]]))\nassert np.allclose(r, [[1/7, 0.5]]), r"
       ],
       [
        "Forma (n, m)",
        "rng = np.random.default_rng(0)\np = rng.random((5, 2)) * 10\nA = np.hstack([p, p + 3])\nassert iou(A, A[:3]).shape == (5, 3)"
       ],
       [
        "Simétrica",
        "rng = np.random.default_rng(1)\np = rng.random((6, 2)) * 10\nA = np.hstack([p, p + rng.random((6, 2)) * 5 + 0.1])\nM = iou(A, A)\nassert np.allclose(M, M.T) and np.allclose(np.diag(M), 1)"
       ]
      ],
      "pistas": [
       "Separa columnas: `A[:, 0]` es x1 de todas las cajas. Con `A[:, None, 0]` obtienes forma `(n, 1)`.",
       "`np.maximum` y `np.minimum` son elemento a elemento (no confundir con `max`/`min`, que agregan).",
       "Si las cajas no se tocan, el ancho o alto de la intersección sale negativo. Busca una función de NumPy que recorte valores a un mínimo."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "np-adv-2",
      "titulo": "Non-Maximum Suppression",
      "enunciado": "\nEscribe `nms(cajas, puntajes, umbral=0.5)` que devuelva la **lista de índices** (enteros de Python) de las cajas que se conservan, ordenados por puntaje descendente.\n\nPuedes reutilizar tu idea de IoU (copia tu función `iou` aquí). El único bucle permitido es el `while` externo.\n",
      "inicial": "import numpy as np\n\ndef nms(cajas, puntajes, umbral=0.5):\n    pass\n",
      "pruebas": [
       [
        "Caso clásico",
        "c = np.array([[0,0,10,10],[1,1,11,11],[20,20,30,30],[0,0,9,9]], float)\np = np.array([0.9, 0.8, 0.7, 0.6])\nr = nms(c, p, 0.5)\nassert r == [0, 2], f'obtuve {r}'"
       ],
       [
        "Umbral alto conserva más",
        "c = np.array([[0,0,10,10],[1,1,11,11]], float)\nassert nms(c, np.array([0.5, 0.9]), 0.9) == [1, 0]"
       ],
       [
        "Devuelve ints de Python",
        "r = nms(np.array([[0,0,1,1]], float), np.array([1.0]))\nassert r == [0] and type(r[0]) is int"
       ],
       [
        "60 cajas aleatorias, umbral 0.3",
        "rng = np.random.default_rng(4)\np0 = rng.random((60, 2)) * 50\nc = np.hstack([p0, p0 + rng.random((60, 2)) * 20 + 1])\ns = rng.random(60)\nassert nms(c, s, 0.3) == [8, 54, 31, 57, 25, 1, 49, 46, 30, 13, 29, 33, 51, 40, 35, 5, 50, 23, 53, 37, 32, 48, 56, 17, 10, 34, 11, 47, 12, 55, 27, 9, 22, 44, 58, 45, 4, 28, 20, 14]"
       ]
      ],
      "pistas": [
       "Necesitas recorrer los índices de mayor a menor puntaje. Revisa `np.argsort` y cómo invertir un array con slicing.",
       "En cada vuelta: el primero de `orden` se conserva; calcula su IoU con el resto de una sola vez y filtra con una máscara.",
       "Detente cuando `orden` quede vacío."
      ],
      "consejos": [
       "Compara tu resultado con `torchvision.ops.nms` en el notebook de PyTorch: debería coincidir exactamente."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "pandas",
  "titulo": "Pandas",
  "icono": "🐼",
  "lecciones": [
   {
    "id": "pd-basico",
    "titulo": "Series, DataFrames y selección",
    "nivel": "basico",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Recruitment-Analytics-Data-Warehouse",
     "Logistics-Delivery-Prediction-Platform"
    ],
    "concepto": "\n## Estructuras\n- `Series`: array 1D con **índice** (etiquetas).\n- `DataFrame`: tabla de columnas (cada una es una Series) que comparten índice.\n\n## Selección (lo que más se confunde)\n| Sintaxis | Selecciona por |\n|---|---|\n| `df[\"col\"]`, `df[[\"a\", \"b\"]]` | columnas |\n| `df.loc[filas, columnas]` | **etiquetas** (incluye el final del rango) |\n| `df.iloc[filas, columnas]` | **posiciones** (excluye el final) |\n| `df[mascara]` | filas que cumplen una condición |\n\nCondiciones combinadas con `&`, `|`, `~` y **paréntesis**: `df[(df.edad > 60) & (df.imc >= 30)]`. También `df.query(\"edad > 60 and imc >= 30\")` y `isin([...])`, `between(a, b)`.\n\n## Crear y transformar columnas\n- `df[\"total\"] = df.cantidad * df.precio` (vectorizado).\n- `df.assign(total=lambda d: d.cantidad * d.precio)` devuelve un DataFrame **nuevo** (ideal para encadenar).\n- `pd.cut(serie, bins, labels)` discretiza en rangos; `np.where` para dos opciones.\n\n## Ordenar e inspeccionar\n`head`, `info`, `describe`, `shape`, `dtypes`, `value_counts`, `sort_values([\"a\", \"b\"], ascending=[True, False])`, `reset_index(drop=True)`, `nlargest`.\n\n## Pandas 3.0 (lo que corre aquí)\n**Copy-on-Write** está activo: modificar un subconjunto nunca cambia el original y desaparece el famoso `SettingWithCopyWarning`. Las columnas de texto usan el tipo `str` por defecto.\n",
    "ejemplo": "\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"ciudad\": [\"Cali\", \"Buga\", \"Palmira\", \"Tuluá\"],\n    \"poblacion\": [2_280_000, 128_000, 312_000, 220_000],\n    \"altitud\": [1018, 969, 1001, 973],\n})\nprint(df.dtypes, \"\\n\")\nprint(df.loc[1:2, [\"ciudad\", \"altitud\"]])     # etiquetas, incluye 2\nprint(df.iloc[1:2, 0:2])                       # posiciones, excluye 2\nprint(df[(df.poblacion > 200_000) & (df.altitud < 1010)])\nprint(df.query(\"altitud > 1000\"))\n\ndf2 = df.assign(miles=lambda d: d.poblacion / 1000)\ndf2[\"tamano\"] = pd.cut(df2.poblacion, bins=[0, 200_000, 1_000_000, float(\"inf\")], labels=[\"pequeña\", \"mediana\", \"grande\"])\nprint(df2.sort_values(\"poblacion\", ascending=False))\n",
    "recursos": [
     [
      "10 minutes to pandas (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/10min.html"
     ],
     [
      "Indexing and selecting data",
      "https://pandas.pydata.org/docs/user_guide/indexing.html"
     ],
     [
      "Copy-on-Write en pandas",
      "https://pandas.pydata.org/docs/user_guide/copy_on_write.html"
     ],
     [
      "Kaggle Learn: Pandas (curso corto)",
      "https://www.kaggle.com/learn/pandas"
     ],
     [
      "Python for Data Analysis, 3ª ed. (Wes McKinney, libro libre)",
      "https://wesmckinney.com/book/"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-bas-1",
      "titulo": "Pacientes en riesgo",
      "enunciado": "\nTienes el DataFrame `pacientes` (ya cargado) con columnas `id, nombre, edad, imc, diabetes`.\n\nEscribe `pacientes_riesgo(df)` que devuelva un **nuevo** DataFrame con los pacientes de **60 años o más** y **IMC ≥ 30**, solo con las columnas `id, edad, imc`, ordenado por `imc` de mayor a menor y con el índice reiniciado (0, 1, 2…).\n\nPrueba tu función con `print(pacientes_riesgo(pacientes))`.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\npacientes = pd.DataFrame({\n    \"id\": [1, 2, 3, 4, 5, 6],\n    \"nombre\": [\"Ana\", \"Luis\", \"Eva\", \"Sofía\", \"Juan\", \"Marta\"],\n    \"edad\": [67, 45, 72, 30, 61, 80],\n    \"imc\": [31.2, 24.0, 29.9, 33.1, 35.4, 30.0],\n    \"diabetes\": [1, 0, 1, 0, 1, 1],\n})\n",
      "inicial": "def pacientes_riesgo(df):\n    pass\n\n\nprint(pacientes_riesgo(pacientes))\n",
      "pruebas": [
       [
        "Filas y orden correctos",
        "r = pacientes_riesgo(pacientes)\nassert r['id'].tolist() == [5, 1, 6], f'ids: {r[\"id\"].tolist()}'"
       ],
       [
        "Solo las columnas pedidas",
        "r = pacientes_riesgo(pacientes)\nassert list(r.columns) == ['id', 'edad', 'imc'], list(r.columns)"
       ],
       [
        "Índice reiniciado",
        "assert pacientes_riesgo(pacientes).index.tolist() == [0, 1, 2]"
       ],
       [
        "No modifica el original",
        "pacientes_riesgo(pacientes)\nassert pacientes.shape == (6, 5)"
       ]
      ],
      "pistas": [
       "Construye una máscara con dos condiciones unidas con `&`. Cada condición entre paréntesis.",
       "Después de filtrar: selecciona columnas con doble corchete, ordena con `sort_values` y reinicia con `reset_index`.",
       "Puedes encadenar todo en una sola expresión con paréntesis alrededor."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-bas-2",
      "titulo": "Columnas derivadas",
      "enunciado": "\nCon el DataFrame `ventas` (ya cargado: `fecha, region, producto, cantidad, precio`), escribe `enriquecer(df)` que devuelva un **nuevo** DataFrame con dos columnas extra:\n\n- `total` = cantidad × precio\n- `segmento`: `\"bajo\"` si total < 10, `\"medio\"` si 10 ≤ total < 20, `\"alto\"` si total ≥ 20.\n\nSin bucles ni `apply`.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nventas = pd.DataFrame({\n    \"fecha\": pd.to_datetime([\"2024-01-05\", \"2024-01-20\", \"2024-02-03\", \"2024-02-15\", \"2024-02-28\", \"2024-03-01\", \"2024-03-09\", \"2024-03-30\"]),\n    \"region\": [\"Norte\", \"Sur\", \"Norte\", \"Norte\", \"Sur\", \"Centro\", \"Sur\", \"Centro\"],\n    \"producto\": [\"agua\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"arroz\"],\n    \"cantidad\": [10, 5, 3, 8, 6, 4, 7, 2],\n    \"precio\": [2.5, 2.5, 3.0, 2.5, 3.0, 2.6, 3.1, 3.0],\n})\n",
      "inicial": "def enriquecer(df):\n    pass\n\n\nprint(enriquecer(ventas))\n",
      "pruebas": [
       [
        "Columna total",
        "r = enriquecer(ventas)\nassert np.allclose(r['total'], [25.0, 12.5, 9.0, 20.0, 18.0, 10.4, 21.7, 6.0]), r['total'].tolist()"
       ],
       [
        "Columna segmento",
        "r = enriquecer(ventas)\nassert [str(x) for x in r['segmento']] == ['alto', 'medio', 'bajo', 'alto', 'medio', 'medio', 'alto', 'bajo'], r['segmento'].tolist()"
       ],
       [
        "No modifica el original",
        "enriquecer(ventas)\nassert 'total' not in ventas.columns"
       ]
      ],
      "pistas": [
       "`assign` crea columnas y devuelve un DataFrame nuevo.",
       "Para los segmentos mira `pd.cut` con `right=False` (intervalos cerrados a la izquierda), o `np.select`."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "pd-limpieza",
    "titulo": "Limpieza: nulos, tipos, duplicados y texto",
    "nivel": "basico",
    "repos": [
     "Data-Quality-ETL-Pipeline",
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "ODS3_SUICIDIO_Y_CONSUMO"
    ],
    "concepto": "\n## Nulos\n- Detectar: `isna()`, `notna()`, `df.isna().sum()`, `df.isna().mean()` (proporción).\n- Eliminar: `dropna(subset=[...], how=\"any\"/\"all\", thresh=n)`.\n- Imputar: `fillna(valor)`, `fillna(df.median(numeric_only=True))`, `ffill()`, `bfill()`, `interpolate()`.\n\n## Tipos\n- `astype(\"int64\")`, `astype(\"category\")`, `astype(\"string\")`.\n- `pd.to_numeric(s, errors=\"coerce\")` convierte y deja `NaN` lo que no se puede (en tus ETL lo usaste muchísimo).\n- `pd.to_datetime(s, format=\"%Y-%m-%d\", errors=\"coerce\")`.\n- Enteros con nulos: `\"Int64\"` (con mayúscula) es el entero *nullable*.\n\n## Duplicados\n`duplicated(subset, keep=\"first\"/\"last\"/False)`, `drop_duplicates(...)`.\n\n## Texto vectorizado: el accesor `.str`\n`.str.strip()`, `.str.lower()`, `.str.replace(patron, rep, regex=True)`, `.str.contains`, `.str.extract(r\"(\\d+)\")`, `.str.split(expand=True)`, `.str.normalize(\"NFKD\")`.\n\n## Valores fuera de dominio\n`clip(lower, upper)`, `between`, `where(cond, otro)`, `mask(cond, otro)`, `replace({...})`.\n",
    "ejemplo": "\nimport pandas as pd\nimport numpy as np\n\ncrudo = pd.DataFrame({\n    \"codigo\": [\"A1\", \"A2\", \"A2\", \"A3\", None],\n    \"ciudad\": [\"  CALI\", \"buga \", \"buga \", \"Palmira\", \"cali\"],\n    \"valor\": [\"10\", \"x\", \"x\", \"7.5\", \"3\"],\n})\nprint(crudo.isna().sum(), \"\\n\")\nlimpio = (crudo\n    .dropna(subset=[\"codigo\"])\n    .drop_duplicates()\n    .assign(ciudad=lambda d: d.ciudad.str.strip().str.title(),\n            valor=lambda d: pd.to_numeric(d.valor, errors=\"coerce\")))\nprint(limpio)\nprint(limpio.valor.fillna(limpio.valor.median()))\nprint(pd.Series([\"Tel: 300-123\", \"sin dato\"]).str.extract(r\"(\\d{3})-(\\d{3})\"))\n",
    "recursos": [
     [
      "Working with missing data",
      "https://pandas.pydata.org/docs/user_guide/missing_data.html"
     ],
     [
      "Working with text data (.str)",
      "https://pandas.pydata.org/docs/user_guide/text.html"
     ],
     [
      "Paper: Tidy Data (Hadley Wickham, JSS 2014)",
      "https://www.jstatsoft.org/article/view/v059i10"
     ],
     [
      "Kaggle Learn: Data Cleaning",
      "https://www.kaggle.com/learn/data-cleaning"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-lim-1",
      "titulo": "Limpiar un extracto sucio",
      "enunciado": "\nEl DataFrame `crudo` (ya cargado) viene de un CSV con problemas. Escribe `limpiar(df)` que devuelva un DataFrame nuevo aplicando, en este orden:\n\n1. `nombre`: sin espacios en los extremos y en formato título (`\"ana maría\"` → `\"Ana María\"`).\n2. `edad`: numérica; lo que no se pueda convertir queda nulo.\n3. Eliminar filas **duplicadas por `id`**, conservando la **última** aparición.\n4. Rellenar las edades nulas con la **mediana** de las edades (calculada después de quitar duplicados) y dejar la columna como entero (`int64`).\n5. Índice reiniciado.\n\nEjecuta primero `print(crudo)` para ver los datos.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\ncrudo = pd.DataFrame({\n    'id': [1, 2, 2, 3, 4, 5],\n    'nombre': ['  ana maría', 'LUIS ', 'luis', 'eva', ' sofía', 'juan  '],\n    'edad': ['34', 'cuarenta', '41', None, '29', 'n/a'],\n})\n",
      "inicial": "def limpiar(df):\n    pass\n\n\nprint(crudo)\n",
      "pruebas": [
       [
        "Nombres limpios",
        "r = limpiar(crudo)\nassert r['nombre'].tolist() == ['Ana María', 'Luis', 'Eva', 'Sofía', 'Juan'], r['nombre'].tolist()"
       ],
       [
        "Duplicado: se conserva el último",
        "r = limpiar(crudo)\nassert r['id'].tolist() == [1, 2, 3, 4, 5] and r.loc[1, 'edad'] == 41, r"
       ],
       [
        "Edades imputadas con la mediana",
        "r = limpiar(crudo)\nassert r['edad'].tolist() == [34, 41, 34, 29, 34], r['edad'].tolist()"
       ],
       [
        "Tipo entero",
        "assert limpiar(crudo)['edad'].dtype == 'int64', limpiar(crudo)['edad'].dtype"
       ],
       [
        "No modifica el original",
        "limpiar(crudo)\nassert crudo.shape == (6, 3) and crudo.loc[0, 'nombre'] == '  ana maría'"
       ]
      ],
      "pistas": [
       "Encadena `.assign(...)` para transformar columnas con `.str` y `pd.to_numeric(..., errors='coerce')`.",
       "`drop_duplicates` tiene los parámetros `subset` y `keep`.",
       "La mediana debe calcularse sobre el DataFrame ya sin duplicados: un `lambda d:` dentro de `assign` recibe el DataFrame en ese punto de la cadena."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-lim-2",
      "titulo": "Reporte de calidad",
      "enunciado": "\nEscribe `reporte_calidad(df)` que devuelva un DataFrame con **una fila por columna** de `df` (el índice es el nombre de la columna) y estas columnas:\n\n- `nulos`: cantidad de nulos,\n- `pct_nulos`: porcentaje de nulos redondeado a 1 decimal (0–100),\n- `unicos`: cantidad de valores distintos (sin contar nulos),\n- `tipo`: el dtype como texto (`str(dtype)`).\n\nOrdenado por `pct_nulos` descendente (en empate, conserva el orden original de las columnas).\n",
      "preparacion": "import pandas as pd\nimport numpy as np\ndatos = pd.DataFrame({\n    'a': [1, 2, None, 4],\n    'b': ['x', None, None, 'x'],\n    'c': [1.5, 1.5, 1.5, 1.5],\n    'd': [None, None, None, 1],\n})\n",
      "inicial": "def reporte_calidad(df):\n    pass\n\n\nprint(reporte_calidad(datos))\n",
      "pruebas": [
       [
        "Orden por % de nulos",
        "r = reporte_calidad(datos)\nassert r.index.tolist() == ['d', 'b', 'a', 'c'], r.index.tolist()"
       ],
       [
        "Conteos",
        "r = reporte_calidad(datos)\nassert r.loc['d', 'nulos'] == 3 and r.loc['b', 'pct_nulos'] == 50.0 and r.loc['c', 'unicos'] == 1, r"
       ],
       [
        "Columnas del reporte",
        "assert list(reporte_calidad(datos).columns) == ['nulos', 'pct_nulos', 'unicos', 'tipo']"
       ],
       [
        "Tipo como texto",
        "r = reporte_calidad(datos)\nassert r.loc['c', 'tipo'] == 'float64', r.loc['c', 'tipo']"
       ]
      ],
      "pistas": [
       "`df.isna().sum()`, `df.isna().mean()` y `df.nunique()` devuelven Series indexadas por columna.",
       "Puedes construir el reporte con `pd.DataFrame({...})` a partir de esas Series.",
       "`df.dtypes.astype(str)` convierte los tipos a texto. Para orden estable: `sort_values(..., kind='stable')`."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "pd-groupby",
    "titulo": "Agrupar: groupby, agg y transform",
    "nivel": "intermedio",
    "repos": [
     "Music-Analytics-ETL-Platform",
     "Recruitment-Analytics-Data-Warehouse",
     "Logistics-Delivery-Prediction-Platform"
    ],
    "concepto": "\n## Split → Apply → Combine\n`df.groupby(claves)` **divide** en grupos, **aplica** una función a cada uno y **combina** los resultados.\n\n## Tres verbos distintos\n| Método | Devuelve | Ejemplo |\n|---|---|---|\n| `agg` | una fila por grupo | total de ventas por región |\n| `transform` | misma forma que el original | % de cada venta dentro de su región |\n| `filter` | filas de los grupos que cumplen | regiones con más de 3 ventas |\n\n## Agregación con nombre (*named aggregation*)\n```python\ndf.groupby(\"region\").agg(\n    total=(\"monto\", \"sum\"),\n    ventas=(\"monto\", \"size\"),\n    ticket_medio=(\"monto\", \"mean\"),\n)\n```\nProduce nombres de columnas limpios, sin MultiIndex.\n\n## Detalles útiles\n- `as_index=False` o `.reset_index()` para tener las claves como columnas.\n- `observed=True` con categóricas (evita grupos vacíos).\n- `size()` cuenta filas; `count()` cuenta no-nulos.\n- Top-N por grupo: ordenar y luego `groupby(...).head(n)`, o `nlargest`.\n- `cumsum`, `rank`, `shift`, `diff` también funcionan por grupo.\n",
    "ejemplo": "\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"artista\": [\"A\", \"A\", \"B\", \"B\", \"B\", \"C\"],\n    \"genero\": [\"pop\", \"pop\", \"rock\", \"rock\", \"rock\", \"pop\"],\n    \"streams\": [100, 300, 50, 70, 80, 500],\n})\nprint(df.groupby(\"genero\").agg(total=(\"streams\", \"sum\"), canciones=(\"streams\", \"size\"), media=(\"streams\", \"mean\")))\ndf[\"pct_genero\"] = df.streams / df.groupby(\"genero\").streams.transform(\"sum\")\ndf[\"rank_en_genero\"] = df.groupby(\"genero\").streams.rank(ascending=False)\nprint(df)\nprint(df.groupby(\"artista\").filter(lambda g: len(g) >= 2))\n",
    "recursos": [
     [
      "Group by: split-apply-combine (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/groupby.html"
     ],
     [
      "Paper: The Split-Apply-Combine Strategy (Wickham, JSS 2011)",
      "https://www.jstatsoft.org/article/view/v040i01"
     ],
     [
      "Real Python: pandas GroupBy",
      "https://realpython.com/pandas-groupby/"
     ],
     [
      "Kaggle Learn: Grouping and Sorting",
      "https://www.kaggle.com/code/residentmario/grouping-and-sorting"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-grp-1",
      "titulo": "Resumen por región",
      "enunciado": "\nCon `ventas` (ya cargado), escribe `resumen_region(df)` que devuelva un DataFrame con **una fila por región** (la región como **columna**, no índice) y columnas:\n\n`region, unidades` (suma de cantidad), `ingresos` (suma de cantidad × precio, redondeado a 2), `n_ventas` (número de filas), `producto_top` (el producto con más **unidades** en esa región).\n\nOrdenado por `ingresos` descendente.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nventas = pd.DataFrame({\n    \"fecha\": pd.to_datetime([\"2024-01-05\", \"2024-01-20\", \"2024-02-03\", \"2024-02-15\", \"2024-02-28\", \"2024-03-01\", \"2024-03-09\", \"2024-03-30\"]),\n    \"region\": [\"Norte\", \"Sur\", \"Norte\", \"Norte\", \"Sur\", \"Centro\", \"Sur\", \"Centro\"],\n    \"producto\": [\"agua\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"arroz\"],\n    \"cantidad\": [10, 5, 3, 8, 6, 4, 7, 2],\n    \"precio\": [2.5, 2.5, 3.0, 2.5, 3.0, 2.6, 3.1, 3.0],\n})\n",
      "inicial": "def resumen_region(df):\n    pass\n\n\nprint(resumen_region(ventas))\n",
      "pruebas": [
       [
        "Orden y regiones",
        "r = resumen_region(ventas)\nassert r['region'].tolist() == ['Norte', 'Sur', 'Centro'], r['region'].tolist()"
       ],
       [
        "Unidades e ingresos",
        "r = resumen_region(ventas).set_index('region')\nassert r.loc['Norte', 'unidades'] == 21 and r.loc['Sur', 'ingresos'] == 52.2, r"
       ],
       [
        "n_ventas",
        "r = resumen_region(ventas).set_index('region')\nassert r['n_ventas'].to_dict() == {'Norte': 3, 'Sur': 3, 'Centro': 2}"
       ],
       [
        "producto_top",
        "r = resumen_region(ventas).set_index('region')\nassert r['producto_top'].to_dict() == {'Norte': 'agua', 'Sur': 'arroz', 'Centro': 'agua'}, r['producto_top'].to_dict()"
       ],
       [
        "Columnas",
        "assert list(resumen_region(ventas).columns) == ['region', 'unidades', 'ingresos', 'n_ventas', 'producto_top']"
       ]
      ],
      "pistas": [
       "Crea primero la columna de ingresos con `assign` y luego agrupa con *named aggregation*.",
       "Para `producto_top` necesitas otro agrupamiento: unidades por (región, producto) y luego, por región, el producto con el máximo (`idxmax` es útil).",
       "Une ambos resultados (por ejemplo con `join` o `map`) y termina con `sort_values` y `reset_index`."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-grp-2",
      "titulo": "Participación y ranking dentro del grupo",
      "enunciado": "\nEscribe `participacion(df)` que devuelva una **copia** de `ventas` con dos columnas nuevas:\n\n- `pct_region`: porcentaje (0–100, redondeado a 1 decimal) que representa la **cantidad** de esa venta sobre el total de cantidad de su región.\n- `es_mayor`: `True` si es la venta con mayor cantidad de su región.\n\nSin bucles ni `apply`: usa `transform`.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nventas = pd.DataFrame({\n    \"fecha\": pd.to_datetime([\"2024-01-05\", \"2024-01-20\", \"2024-02-03\", \"2024-02-15\", \"2024-02-28\", \"2024-03-01\", \"2024-03-09\", \"2024-03-30\"]),\n    \"region\": [\"Norte\", \"Sur\", \"Norte\", \"Norte\", \"Sur\", \"Centro\", \"Sur\", \"Centro\"],\n    \"producto\": [\"agua\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"arroz\"],\n    \"cantidad\": [10, 5, 3, 8, 6, 4, 7, 2],\n    \"precio\": [2.5, 2.5, 3.0, 2.5, 3.0, 2.6, 3.1, 3.0],\n})\n",
      "inicial": "def participacion(df):\n    pass\n\n\nprint(participacion(ventas))\n",
      "pruebas": [
       [
        "pct_region",
        "r = participacion(ventas)\nassert r['pct_region'].tolist() == [47.6, 27.8, 14.3, 38.1, 33.3, 66.7, 38.9, 33.3], r['pct_region'].tolist()"
       ],
       [
        "es_mayor",
        "r = participacion(ventas)\nassert r['es_mayor'].tolist() == [True, False, False, False, False, True, True, False], r['es_mayor'].tolist()"
       ],
       [
        "Misma cantidad de filas",
        "assert len(participacion(ventas)) == len(ventas)"
       ]
      ],
      "pistas": [
       "`agg` devuelve una fila por grupo; necesitas un valor por fila original. Investiga la diferencia entre `agg` y `transform` en la [guía de groupby](https://pandas.pydata.org/docs/user_guide/groupby.html#transformation).",
       "Para `es_mayor`, piensa qué estadístico del grupo necesitas comparar contra cada fila, con la misma técnica de la pista anterior."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "pd-merge",
    "titulo": "Combinar y remodelar: merge, concat, pivot y melt",
    "nivel": "intermedio",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Recruitment-Analytics-Data-Warehouse",
     "Music-Analytics-ETL-Platform"
    ],
    "concepto": "\n## `merge` (joins)\n```python\npd.merge(hechos, dim_producto, on=\"producto_id\", how=\"left\", validate=\"many_to_one\", indicator=True)\n```\n- `how`: `inner`, `left`, `right`, `outer`, `cross`.\n- `left_on`/`right_on` si las columnas se llaman distinto; `suffixes` para columnas repetidas.\n- **`validate`** detecta duplicados inesperados en las dimensiones (un clásico bug de data warehouse que multiplica filas).\n- `indicator=True` agrega `_merge` para saber qué filas no encontraron pareja.\n\n## `concat`\nApilar DataFrames: `pd.concat([df1, df2], ignore_index=True)` (filas) o `axis=1` (columnas).\n\n## Remodelar\n- **Ancho → largo**: `melt(id_vars, value_vars, var_name, value_name)`.\n- **Largo → ancho**: `pivot(index, columns, values)` (sin duplicados) o `pivot_table(..., aggfunc=\"sum\", fill_value=0)` (agrega duplicados).\n- `stack`/`unstack` mueven niveles entre índice y columnas.\n- `pd.crosstab` para tablas de frecuencia.\n\nEn tus data warehouses (Healthcare, Recruitment) construiste **esquemas estrella**: una tabla de hechos con claves foráneas a dimensiones. Eso en pandas es una cadena de `merge`.\n",
    "ejemplo": "\nimport pandas as pd\n\nhechos = pd.DataFrame({\"cliente_id\": [1, 2, 1, 4], \"monto\": [100, 50, 30, 80]})\ndim_cliente = pd.DataFrame({\"cliente_id\": [1, 2, 3], \"segmento\": [\"oro\", \"plata\", \"oro\"]})\n\nm = hechos.merge(dim_cliente, on=\"cliente_id\", how=\"left\", validate=\"many_to_one\", indicator=True)\nprint(m)\nprint(\"sin dimensión:\", m.loc[m._merge == \"left_only\", \"cliente_id\"].tolist())\n\nancho = pd.DataFrame({\"estacion\": [\"Buga\", \"Cali\"], \"ene\": [80, 60], \"feb\": [95, 70]})\nlargo = ancho.melt(id_vars=\"estacion\", var_name=\"mes\", value_name=\"mm\")\nprint(largo)\nprint(largo.pivot(index=\"estacion\", columns=\"mes\", values=\"mm\"))\n",
    "recursos": [
     [
      "Merge, join, concatenate and compare (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/merging.html"
     ],
     [
      "Reshaping and pivot tables (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/reshaping.html"
     ],
     [
      "Kimball Group: Dimensional Modeling Techniques",
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"
     ],
     [
      "Visual guide to SQL joins (para relacionar con merge)",
      "https://blog.codinghorror.com/a-visual-explanation-of-sql-joins/"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-mrg-1",
      "titulo": "Armar la tabla de hechos",
      "enunciado": "\nTienes `hechos` (ventas con `producto_id`, `tienda_id`, `cantidad`), `dim_producto` (`producto_id`, `nombre`, `precio`) y `dim_tienda` (`tienda_id`, `ciudad`).\n\nEscribe `construir(hechos, dim_producto, dim_tienda)` que devuelva una tupla `(tabla, huerfanos)`:\n- `tabla`: los hechos **que sí tienen producto y tienda**, con columnas `producto_id, tienda_id, cantidad, nombre, precio, ciudad, total` (total = cantidad × precio), en el orden original de `hechos` y con índice reiniciado.\n- `huerfanos`: lista de los `producto_id` (en orden, puede repetir) de los hechos cuyo producto **no existe** en `dim_producto`.\n\nAdemás, si `dim_producto` tuviera `producto_id` duplicados, tu función debe **fallar** (lanzar un error) en lugar de duplicar filas en silencio.\n",
      "preparacion": "import pandas as pd\nhechos = pd.DataFrame({'producto_id': [10, 20, 99, 10, 30], 'tienda_id': [1, 2, 1, 3, 2], 'cantidad': [3, 1, 5, 2, 4]})\ndim_producto = pd.DataFrame({'producto_id': [10, 20, 30], 'nombre': ['agua', 'arroz', 'manta'], 'precio': [2.5, 3.0, 40.0]})\ndim_tienda = pd.DataFrame({'tienda_id': [1, 2], 'ciudad': ['Cali', 'Buga']})\n",
      "inicial": "import pandas as pd\n\ndef construir(hechos, dim_producto, dim_tienda):\n    pass\n\n\ntabla, huerfanos = construir(hechos, dim_producto, dim_tienda)\nprint(tabla, huerfanos)\n",
      "pruebas": [
       [
        "Filas válidas",
        "t, h = construir(hechos, dim_producto, dim_tienda)\nassert t['producto_id'].tolist() == [10, 20, 30] and t['tienda_id'].tolist() == [1, 2, 2], t"
       ],
       [
        "Columnas y total",
        "t, h = construir(hechos, dim_producto, dim_tienda)\nassert list(t.columns) == ['producto_id', 'tienda_id', 'cantidad', 'nombre', 'precio', 'ciudad', 'total'], list(t.columns)\nassert t['total'].tolist() == [7.5, 3.0, 160.0]"
       ],
       [
        "Huérfanos",
        "t, h = construir(hechos, dim_producto, dim_tienda)\nassert list(h) == [99], h"
       ],
       [
        "Índice reiniciado",
        "t, _ = construir(hechos, dim_producto, dim_tienda)\nassert t.index.tolist() == [0, 1, 2]"
       ],
       [
        "Falla con dimensión duplicada",
        "dup = pd.concat([dim_producto, dim_producto.iloc[[0]]])\ntry:\n    construir(hechos, dup, dim_tienda)\n    raise AssertionError('debía fallar: la dimensión tiene claves duplicadas')\nexcept AssertionError:\n    raise\nexcept Exception:\n    pass"
       ]
      ],
      "pistas": [
       "Revisa los parámetros `how`, `indicator` y `validate` de [DataFrame.merge](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html): uno conserva filas, otro marca su origen y otro protege contra duplicados.",
       "La columna que agrega `indicator` dice de qué tabla vino cada fila. ¿Qué valor tienen las que no encontraron pareja?",
       "Para quedarte solo con los que tienen ambas dimensiones, un `inner` join en el segundo merge filtra solo."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-mrg-2",
      "titulo": "Pivot y melt",
      "enunciado": "\n1. `tabla_mensual(df)`: con `ventas`, devuelve una tabla con **meses** (`\"2024-01\"`, …) como índice, **regiones** como columnas (en orden alfabético) y la suma de `cantidad` como valores, con `0` donde no hubo ventas. Los valores deben ser enteros.\n\n2. `a_largo(tabla)`: recibe una tabla con ese formato y la convierte de nuevo a formato largo con columnas `mes, region, cantidad`, **sin** las filas con cantidad 0, ordenada por `mes` y `region`, con índice reiniciado.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nventas = pd.DataFrame({\n    \"fecha\": pd.to_datetime([\"2024-01-05\", \"2024-01-20\", \"2024-02-03\", \"2024-02-15\", \"2024-02-28\", \"2024-03-01\", \"2024-03-09\", \"2024-03-30\"]),\n    \"region\": [\"Norte\", \"Sur\", \"Norte\", \"Norte\", \"Sur\", \"Centro\", \"Sur\", \"Centro\"],\n    \"producto\": [\"agua\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"agua\", \"arroz\", \"arroz\"],\n    \"cantidad\": [10, 5, 3, 8, 6, 4, 7, 2],\n    \"precio\": [2.5, 2.5, 3.0, 2.5, 3.0, 2.6, 3.1, 3.0],\n})\n",
      "inicial": "def tabla_mensual(df):\n    pass\n\n\ndef a_largo(tabla):\n    pass\n\n\nt = tabla_mensual(ventas)\nprint(t)\nprint(a_largo(t))\n",
      "pruebas": [
       [
        "Forma de la tabla",
        "t = tabla_mensual(ventas)\nassert t.index.tolist() == ['2024-01', '2024-02', '2024-03'], t.index.tolist()\nassert t.columns.tolist() == ['Centro', 'Norte', 'Sur'], t.columns.tolist()"
       ],
       [
        "Valores",
        "t = tabla_mensual(ventas)\nassert t.values.tolist() == [[0, 10, 5], [0, 11, 6], [6, 0, 7]], t.values.tolist()"
       ],
       [
        "a_largo",
        "l = a_largo(tabla_mensual(ventas))\nassert list(l.columns) == ['mes', 'region', 'cantidad'], list(l.columns)\nassert len(l) == 6 and l.iloc[0].tolist() == ['2024-01', 'Norte', 10], l"
       ]
      ],
      "pistas": [
       "Para obtener el mes como texto, revisa el accesor `.dt` (formatear fechas o convertirlas a periodos).",
       "Investiga `pivot_table`: qué parámetros definen la función de agregación y el valor para celdas vacías. Las pruebas solo miran los valores, no los nombres de los ejes.",
       "Para volver a largo: `reset_index` + `melt`, luego filtra, ordena y reinicia el índice."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "pd-fechas",
    "titulo": "Fechas y series de tiempo",
    "nivel": "intermedio",
    "repos": [
     "lluvia-valle-kan",
     "Logistics-Delivery-Prediction-Platform",
     "Proyecto-3"
    ],
    "concepto": "\n## Convertir\n`pd.to_datetime(serie, format=..., errors=\"coerce\")`. Con el formato explícito es más rápido y evita ambigüedades día/mes.\n\n## El accesor `.dt`\n`.dt.year`, `.dt.month`, `.dt.day`, `.dt.hour`, `.dt.dayofweek` (lunes = 0), `.dt.day_name()`, `.dt.to_period(\"M\")`, `.dt.strftime(...)`, `.dt.total_seconds()` (en diferencias). En Logistics creaste justo estas features.\n\n## Índice de tiempo\nCon un `DatetimeIndex` (`set_index(\"fecha\")`) se habilitan:\n- `resample(\"ME\")` (fin de mes), `\"W\"`, `\"D\"`, `\"h\"`: agrupar por periodos → `.sum()`, `.mean()`.\n- `asfreq(\"D\")` para insertar fechas faltantes.\n- Selección por texto: `df.loc[\"2024-03\"]`.\n\n## Ventanas\n- `rolling(7).mean()` (media móvil de 7 observaciones), `rolling(\"7D\")` (7 días calendario), `min_periods`.\n- `expanding()` acumulado, `ewm(span=...)` exponencial.\n- `shift(1)` desfasa (lags para modelos), `diff()`, `pct_change()`.\n\n## Huecos\n`interpolate(method=\"time\")`, `ffill(limit=...)`.\n",
    "ejemplo": "\nimport pandas as pd\nimport numpy as np\n\nfechas = pd.date_range(\"2024-01-01\", periods=60, freq=\"D\")\nrng = np.random.default_rng(0)\nserie = pd.Series(rng.gamma(1.5, 4, 60).round(1), index=fechas, name=\"mm\")\n\nprint(serie.resample(\"ME\").agg([\"sum\", \"mean\", \"max\"]))\nprint(serie.rolling(7).mean().tail(3))\nprint(serie.loc[\"2024-02-10\":\"2024-02-12\"])\n\ndf = pd.DataFrame({\"inicio\": pd.to_datetime([\"2024-03-01 08:15\", \"2024-03-02 17:40\"]),\n                   \"fin\": pd.to_datetime([\"2024-03-01 09:00\", \"2024-03-02 19:10\"])})\ndf[\"duracion_min\"] = (df.fin - df.inicio).dt.total_seconds() / 60\ndf[\"hora\"] = df.inicio.dt.hour\ndf[\"dia\"] = df.inicio.dt.day_name()\nprint(df)\n",
    "recursos": [
     [
      "Time series / date functionality (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/timeseries.html"
     ],
     [
      "Windowing operations (rolling, expanding, ewm)",
      "https://pandas.pydata.org/docs/user_guide/window.html"
     ],
     [
      "Offset aliases (frecuencias)",
      "https://pandas.pydata.org/docs/user_guide/timeseries.html#offset-aliases"
     ],
     [
      "Forecasting: Principles and Practice (Hyndman, libro libre)",
      "https://otexts.com/fpp3/"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-fec-1",
      "titulo": "Lluvia mensual y anomalías",
      "enunciado": "\n`lluvia` es un DataFrame con columnas `fecha` (texto `\"DD/MM/YYYY\"`) y `mm` para una estación. Puede haber días faltantes.\n\n1. `mensual(df)`: devuelve una **Series** con el total de lluvia por mes, con índice de fechas de **fin de mes**.\n2. `anomalias(df, ventana=7, k=2)`: devuelve una lista de fechas (texto `\"YYYY-MM-DD\"`) de los días cuya lluvia supera la **media móvil** de los `ventana` días **anteriores** (sin incluir el día actual) en más de `k` desviaciones estándar móviles de esos mismos días. Usa ventana por número de observaciones.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\n_f = pd.date_range('2024-01-01', '2024-03-31', freq='D')\n_mm = np.tile([0.0, 2.0, 1.0, 3.0, 0.0, 1.5, 2.5], 13)[:len(_f)]\n_mm[20] = 40.0\n_mm[70] = 35.0\nlluvia = pd.DataFrame({'fecha': _f.strftime('%d/%m/%Y'), 'mm': _mm}).drop(index=[5, 40]).reset_index(drop=True)\n",
      "inicial": "import pandas as pd\n\ndef mensual(df):\n    pass\n\n\ndef anomalias(df, ventana=7, k=2):\n    pass\n\n\nprint(mensual(lluvia))\nprint(anomalias(lluvia))\n",
      "pruebas": [
       [
        "Totales mensuales",
        "m = mensual(lluvia)\nassert [round(v, 1) for v in m.tolist()] == [79.0, 41.5, 79.0], m.tolist()"
       ],
       [
        "Índice fin de mes",
        "m = mensual(lluvia)\nassert [d.strftime('%Y-%m-%d') for d in m.index] == ['2024-01-31', '2024-02-29', '2024-03-31'], m.index"
       ],
       [
        "Anomalías detectadas",
        "r = anomalias(lluvia)\nassert r == ['2024-01-21', '2024-03-11'], r"
       ],
       [
        "No usa el día actual en la ventana",
        "r = anomalias(lluvia, ventana=3, k=1)\nassert '2024-01-21' in r"
       ]
      ],
      "pistas": [
       "Las fechas vienen como texto día/mes/año. Revisa el parámetro `format` de `pd.to_datetime` y luego usa la fecha como índice.",
       "Con un índice de fechas, investiga `resample` y los [alias de frecuencia](https://pandas.pydata.org/docs/user_guide/timeseries.html#offset-aliases) (en pandas 3 el de fin de mes cambió).",
       "Para que la ventana no incluya el día actual, combina `rolling` con un desplazamiento de la serie (busca `shift`)."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-fec-2",
      "titulo": "Features de tiempo para un modelo",
      "enunciado": "\nComo en tu proyecto de Logistics, escribe `features_tiempo(df)` que reciba un DataFrame con `pedido` (datetime) y `entrega` (datetime) y devuelva una **copia** con estas columnas nuevas:\n\n- `minutos`: duración de la entrega en minutos (float),\n- `hora`: hora del pedido (0–23),\n- `dia_semana`: 0 = lunes … 6 = domingo,\n- `fin_de_semana`: `True` si es sábado o domingo,\n- `franja`: `\"madrugada\"` (0–5), `\"mañana\"` (6–11), `\"tarde\"` (12–17), `\"noche\"` (18–23) según la hora del pedido,\n- `retraso_vs_media_dia`: minutos menos la media de minutos de los pedidos del **mismo día de la semana**.\n",
      "preparacion": "import pandas as pd\npedidos = pd.DataFrame({\n    'pedido': pd.to_datetime(['2024-03-01 08:10', '2024-03-02 13:00', '2024-03-08 19:30', '2024-03-03 02:15', '2024-03-08 10:00']),\n    'entrega': pd.to_datetime(['2024-03-01 08:55', '2024-03-02 14:30', '2024-03-08 20:00', '2024-03-03 03:15', '2024-03-08 11:00']),\n})\n",
      "inicial": "import pandas as pd\n\ndef features_tiempo(df):\n    pass\n\n\nprint(features_tiempo(pedidos))\n",
      "pruebas": [
       [
        "minutos, hora y día",
        "r = features_tiempo(pedidos)\nassert r['minutos'].tolist() == [45.0, 90.0, 30.0, 60.0, 60.0], r['minutos'].tolist()\nassert r['hora'].tolist() == [8, 13, 19, 2, 10] and r['dia_semana'].tolist() == [4, 5, 4, 6, 4]"
       ],
       [
        "fin_de_semana",
        "assert features_tiempo(pedidos)['fin_de_semana'].tolist() == [False, True, False, True, False]"
       ],
       [
        "franja",
        "r = features_tiempo(pedidos)\nassert [str(x) for x in r['franja']] == ['mañana', 'tarde', 'noche', 'madrugada', 'mañana'], r['franja'].tolist()"
       ],
       [
        "retraso_vs_media_dia",
        "r = features_tiempo(pedidos)\nassert [round(x, 2) for x in r['retraso_vs_media_dia']] == [0.0, 0.0, -15.0, 0.0, 15.0], r['retraso_vs_media_dia'].tolist()"
       ],
       [
        "No modifica el original",
        "features_tiempo(pedidos)\nassert list(pedidos.columns) == ['pedido', 'entrega']"
       ]
      ],
      "pistas": [
       "Restar dos columnas datetime da un `timedelta`; `.dt.total_seconds()` lo convierte a número.",
       "Para convertir horas en franjas, investiga `pd.cut`. Ojo con qué borde de cada intervalo es inclusivo.",
       "Necesitas la media del grupo repetida en cada fila: mira `transform` en la guía de groupby."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "pd-rendimiento",
    "titulo": "Pandas profesional: method chaining, apply vs vectorizado y memoria",
    "nivel": "avanzado",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "ODS3_SUICIDIO_Y_CONSUMO",
     "Music-Analytics-ETL-Platform"
    ],
    "concepto": "\n## Method chaining\nEncadenar transformaciones en una sola expresión, sin variables intermedias ni `inplace`:\n```python\nresultado = (df\n    .query(\"monto > 0\")\n    .assign(mes=lambda d: d.fecha.dt.to_period(\"M\"))\n    .groupby(\"mes\", as_index=False)\n    .agg(total=(\"monto\", \"sum\"))\n    .pipe(validar_no_vacio))      # .pipe llama a tu propia función\n```\nSe lee de arriba a abajo como una receta y cada paso es fácil de comentar o probar.\n\n## `apply` vs vectorizado\n`apply(axis=1)` ejecuta una función de Python **por fila**: puede ser 100× más lento. Alternativas en orden de preferencia:\n1. Operaciones aritméticas entre columnas.\n2. Métodos `.str`, `.dt`, `.map(dict)`, `isin`, `between`, `clip`.\n3. `np.where` / `np.select` para condiciones.\n4. `merge` con una tabla de búsqueda en vez de un `if` gigante.\n\n## Memoria\n- `df.memory_usage(deep=True)` mide de verdad (incluye texto).\n- Enteros/floats más pequeños: `pd.to_numeric(s, downcast=\"integer\")`.\n- Columnas de texto con pocos valores distintos → `category` (ahorro enorme).\n- Leer solo lo necesario: `read_csv(usecols=..., dtype=...)` o formato Parquet.\n",
    "ejemplo": "\nimport pandas as pd\nimport numpy as np\nimport time\n\nn = 200_000\nrng = np.random.default_rng(0)\ndf = pd.DataFrame({\"precio\": rng.uniform(1, 100, n), \"cantidad\": rng.integers(1, 10, n),\n                   \"ciudad\": rng.choice([\"Cali\", \"Buga\", \"Palmira\", \"Tuluá\"], n)})\n\nt = time.perf_counter()\nlento = df.apply(lambda f: f.precio * f.cantidad if f.cantidad > 5 else 0, axis=1)\nprint(f\"apply:        {time.perf_counter() - t:.3f}s\")\nt = time.perf_counter()\nrapido = np.where(df.cantidad > 5, df.precio * df.cantidad, 0)\nprint(f\"vectorizado:  {time.perf_counter() - t:.4f}s\", np.allclose(lento, rapido))\n\nantes = df.memory_usage(deep=True).sum()\ndf2 = df.astype({\"ciudad\": \"category\"})\nprint(f\"memoria: {antes/1e6:.1f} MB -> {df2.memory_usage(deep=True).sum()/1e6:.1f} MB\")\n",
    "recursos": [
     [
      "Enhancing performance (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/enhancingperf.html"
     ],
     [
      "Scaling to large datasets (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/scale.html"
     ],
     [
      "Modern Pandas (Tom Augspurger): method chaining",
      "https://tomaugspurger.net/posts/method-chaining/"
     ],
     [
      "Effective Pandas (Matt Harrison, repo de ejemplos)",
      "https://github.com/mattharrison/effective_pandas_book"
     ],
     [
      "Categorical data (guía oficial)",
      "https://pandas.pydata.org/docs/user_guide/categorical.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "pd-ren-1",
      "titulo": "Reescribir sin apply",
      "enunciado": "\nUn compañero escribió una transformación con `apply(axis=1)` que tarda minutos con millones de filas. Implementa `tarifa(df)` **sin `apply`, sin bucles y sin `iterrows`**, que devuelva una **Series** con la tarifa de envío de cada fila según estas reglas (en este orden de prioridad):\n\n1. Si `peso_kg` es nulo → tarifa `NaN`.\n2. Si `express` es `True` → `15 + 4 × peso_kg`.\n3. Si `zona` es `\"rural\"` → `10 + 3 × peso_kg`.\n4. En otro caso → `5 + 2 × peso_kg`.\n5. Aplica un **descuento del 10 %** si `cliente` está en la lista `clientes_vip`.\n\nRedondea a 2 decimales. Debe procesar 500 000 filas en menos de 2 s.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nclientes_vip = ['C1', 'C7']\nenvios = pd.DataFrame({\n    'cliente': ['C1', 'C2', 'C3', 'C7', 'C4'],\n    'peso_kg': [2.0, 1.0, np.nan, 3.0, 5.0],\n    'zona': ['urbana', 'rural', 'urbana', 'rural', 'urbana'],\n    'express': [False, False, True, True, False],\n})\n",
      "inicial": "import numpy as np\nimport pandas as pd\n\ndef tarifa(df):\n    pass\n\n\nprint(tarifa(envios))\n",
      "pruebas": [
       [
        "Valores",
        "r = tarifa(envios)\nassert np.allclose(r.values, [8.1, 13.0, np.nan, 24.3, 15.0], equal_nan=True), r.tolist()"
       ],
       [
        "Devuelve Series alineada",
        "r = tarifa(envios)\nassert isinstance(r, pd.Series) and r.index.equals(envios.index)"
       ],
       [
        "Rendimiento 500 000 filas",
        "import time\nrng = np.random.default_rng(0)\nn = 500_000\ngrande = pd.DataFrame({'cliente': rng.choice(['C1', 'C2', 'C7', 'C9'], n), 'peso_kg': rng.uniform(0, 10, n), 'zona': rng.choice(['urbana', 'rural'], n), 'express': rng.random(n) < 0.2})\nt = time.time(); r = tarifa(grande)\nassert len(r) == n and time.time() - t < 2, 'demasiado lento'"
       ]
      ],
      "pistas": [
       "Para varias condiciones en orden investiga `np.select`: la primera condición que se cumple gana.",
       "El caso nulo se resuelve solo: cualquier operación con `NaN` da `NaN`.",
       "Para el descuento, busca cómo saber si un valor pertenece a una lista (`isin`) y cómo elegir entre dos valores según una condición."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "pd-ren-2",
      "titulo": "Pipeline encadenado y optimización de memoria",
      "enunciado": "\n1. `optimizar(df)`: devuelve una copia donde las columnas enteras usen el tipo entero **más pequeño** posible, las float usen `float32` y las columnas de texto con **menos del 50 %** de valores únicos se conviertan a `category`. Las demás de texto quedan igual.\n\n2. `pipeline(df)`: con **una sola expresión encadenada** (un `return (df ... )`), sobre el mismo DataFrame: filtra `monto > 0`, crea `mes` (texto `\"YYYY-MM\"` desde `fecha`), agrupa por `ciudad` y `mes` sumando `monto` en una columna `total` (claves como columnas), y ordena por `total` descendente con índice reiniciado.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\n_rng = np.random.default_rng(1)\n_n = 20000\ntransacciones = pd.DataFrame({\n    'id': np.arange(_n, dtype='int64'),\n    'ciudad': _rng.choice(['Cali', 'Buga', 'Palmira'], _n),\n    'codigo': [f'TX{i:06d}' for i in range(_n)],\n    'monto': _rng.normal(50, 30, _n).round(2),\n    'fecha': pd.Timestamp('2024-01-01') + pd.to_timedelta(_rng.integers(0, 90, _n), unit='D'),\n    'unidades': _rng.integers(1, 100, _n).astype('int64'),\n})\n",
      "inicial": "import pandas as pd\n\ndef optimizar(df):\n    pass\n\n\ndef pipeline(df):\n    pass\n\n\nprint(transacciones.memory_usage(deep=True).sum(), optimizar(transacciones).memory_usage(deep=True).sum())\nprint(pipeline(transacciones).head())\n",
      "pruebas": [
       [
        "Tipos optimizados",
        "o = optimizar(transacciones)\nassert str(o['unidades'].dtype) == 'int8', o.dtypes\nassert str(o['id'].dtype) == 'int16', o.dtypes\nassert str(o['monto'].dtype) == 'float32' and str(o['ciudad'].dtype) == 'category'"
       ],
       [
        "Texto de alta cardinalidad no cambia",
        "o = optimizar(transacciones)\nassert str(o['codigo'].dtype) != 'category'"
       ],
       [
        "Ahorro de memoria > 40 %",
        "a = transacciones.memory_usage(deep=True).sum(); b = optimizar(transacciones).memory_usage(deep=True).sum()\nassert b < 0.6 * a, f'{a} -> {b}'"
       ],
       [
        "Mismos valores",
        "o = optimizar(transacciones)\nassert (o['unidades'] == transacciones['unidades']).all() and (o['ciudad'].astype(str) == transacciones['ciudad']).all()"
       ],
       [
        "pipeline",
        "p = pipeline(transacciones)\nassert list(p.columns) == ['ciudad', 'mes', 'total'], list(p.columns)\nassert len(p) == 9 and p['total'].is_monotonic_decreasing and p.index.tolist() == list(range(9))"
       ],
       [
        "pipeline: totales",
        "p = pipeline(transacciones)\nt = transacciones[transacciones.monto > 0]\nassert np.isclose(p['total'].sum(), t['monto'].sum())"
       ]
      ],
      "pistas": [
       "Revisa `select_dtypes` para elegir columnas por tipo y el parámetro `downcast` de `pd.to_numeric`.",
       "Para decidir `category`: compara `nunique()` con la longitud de la columna.",
       "Para encadenar, investiga `assign` con funciones `lambda` y la *named aggregation* de `agg` ([guía](https://pandas.pydata.org/docs/user_guide/groupby.html#named-aggregation))."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "sql",
  "titulo": "SQL",
  "icono": "🗄️",
  "lecciones": [
   {
    "id": "sql-basico",
    "titulo": "SELECT, WHERE y ORDER BY",
    "nivel": "basico",
    "repos": [
     "uao_tec",
     "Recruitment-Analytics-Data-Warehouse"
    ],
    "concepto": "\n## Orden lógico de ejecución\nSe escribe `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`, pero se **ejecuta**:\n\n`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`\n\nPor eso un alias del `SELECT` no existe todavía en el `WHERE` (pero sí en el `ORDER BY`).\n\n## Filtros\n- `=`, `<>`, `<`, `>=`, `BETWEEN a AND b` (incluye extremos), `IN (...)`, `LIKE 'Ca%'` (`%` = cualquier texto, `_` = un carácter).\n- **NULL** no es igual a nada, ni a sí mismo: usa `IS NULL` / `IS NOT NULL`. `COALESCE(col, 'sin dato')` reemplaza nulos.\n- `AND` tiene prioridad sobre `OR`: usa paréntesis.\n\n## Proyección\n- Expresiones y alias: `precio * 1.19 AS precio_iva`.\n- `DISTINCT` elimina filas repetidas.\n- `CASE WHEN cond THEN x ELSE y END` es el `if` de SQL.\n- Funciones de texto en SQLite: `UPPER`, `LOWER`, `SUBSTR`, `LENGTH`, `||` concatena. Fechas: `strftime('%Y-%m', fecha)`.\n\n## Orden\n`ORDER BY col1 DESC, col2 ASC`. Sin `ORDER BY`, el orden del resultado **no está garantizado**.\n",
    "ejemplo": "\n-- El ejemplo de SQL se ejecuta en las prácticas (botón Ejecutar).\n-- Pruébalo allí: copia estas consultas y observa los resultados.\n\nSELECT nombre, ciudad, COALESCE(segmento, 'sin segmento') AS segmento\nFROM clientes\nWHERE ciudad IN ('Cali', 'Palmira')\nORDER BY nombre;\n\nSELECT nombre,\n       precio,\n       CASE WHEN precio >= 10 THEN 'caro' ELSE 'económico' END AS rango\nFROM productos\nWHERE nombre LIKE '%1%'\nORDER BY precio DESC\nLIMIT 3;\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-sqlite",
    "recursos": [
     [
      "SQLBolt: lecciones interactivas",
      "https://sqlbolt.com/"
     ],
     [
      "SQLite: SELECT (documentación oficial)",
      "https://www.sqlite.org/lang_select.html"
     ],
     [
      "SQLite: funciones de fecha y hora",
      "https://www.sqlite.org/lang_datefunc.html"
     ],
     [
      "Mode: SQL Tutorial for Data Analysis",
      "https://mode.com/sql-tutorial/"
     ],
     [
      "Select Star SQL (libro interactivo)",
      "https://selectstarsql.com/"
     ]
    ],
    "ejercicios": [
     {
      "id": "sql-bas-1",
      "titulo": "Clientes de Cali",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nEscribe **una consulta** que devuelva `nombre` y `segmento` de los clientes de **Cali**, mostrando `'sin segmento'` cuando el segmento sea nulo, ordenados por `nombre` alfabéticamente.\n\nColumnas del resultado: `nombre, segmento`.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('Ana Ruiz', 'oro'), ('Eva Díaz', 'plata'), ('Juan Gil', 'sin segmento')], r"
       ],
       [
        "Columnas con el nombre pedido",
        "assert columnas() == ['nombre', 'segmento'], columnas()"
       ]
      ],
      "pistas": [
       "Filtra con `WHERE` y ordena con `ORDER BY`.",
       "Hay una función que devuelve el primer valor no nulo de su lista de argumentos.",
       "Recuerda ponerle alias a la columna calculada para que se llame `segmento`."
      ]
     },
     {
      "id": "sql-bas-2",
      "titulo": "Productos con precio con IVA",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nDevuelve los productos de las categorías `bebidas` y `granos` con precio entre 2.6 y 4.0 (incluidos). Columnas:\n\n- `nombre`\n- `precio_iva`: precio × 1.19 redondeado a 2 decimales\n- `tamano`: `'grande'` si el nombre contiene `'1kg'` o `'1L'`, si no `'pequeño'`\n\nOrdena por `precio_iva` de mayor a menor.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('Jugo 1L', 4.76, 'grande'), ('Arroz 1kg', 3.81, 'grande'), ('Fríjol 500g', 3.33, 'pequeño')], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['nombre', 'precio_iva', 'tamano'], columnas()"
       ]
      ],
      "pistas": [
       "`IN (...)` para las categorías y `BETWEEN` para el rango.",
       "`ROUND(x, 2)` redondea; `CASE WHEN ... LIKE ... OR ... LIKE ... THEN ... ELSE ... END` para el tamaño."
      ]
     }
    ]
   },
   {
    "id": "sql-agregacion",
    "titulo": "GROUP BY, HAVING y CASE",
    "nivel": "basico",
    "repos": [
     "Recruitment-Analytics-Data-Warehouse",
     "Healthcare-Data-Warehouse-ETL-Pipeline"
    ],
    "concepto": "\n## Agregar\n`COUNT(*)`, `COUNT(col)` (no cuenta nulos), `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN`, `MAX`.\n\n## GROUP BY\nCada columna del `SELECT` que **no** esté agregada debe estar en el `GROUP BY`. (SQLite es permisivo con esto; PostgreSQL y MySQL estricto no, así que acostúmbrate a hacerlo bien.)\n\n## WHERE vs HAVING\n- `WHERE` filtra **filas** antes de agrupar.\n- `HAVING` filtra **grupos** después de agrupar (puede usar agregados).\n\n## Agregación condicional\n```sql\nSUM(CASE WHEN categoria = 'bebidas' THEN cantidad ELSE 0 END) AS unidades_bebidas\n```\nEs la forma de hacer un *pivot* en SQL, y es la base de los KPIs de tus dashboards de Power BI.\n",
    "ejemplo": "\n-- Cópialo en una práctica y ejecútalo\nSELECT strftime('%Y-%m', fecha) AS mes,\n       COUNT(*) AS n_ventas,\n       SUM(cantidad) AS unidades,\n       SUM(CASE WHEN cantidad >= 5 THEN 1 ELSE 0 END) AS ventas_grandes\nFROM ventas\nGROUP BY mes\nHAVING COUNT(*) >= 3\nORDER BY mes;\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-sqlite",
    "recursos": [
     [
      "SQLBolt: Queries with aggregates",
      "https://sqlbolt.com/lesson/select_queries_with_aggregates"
     ],
     [
      "SQLite: funciones de agregación",
      "https://www.sqlite.org/lang_aggfunc.html"
     ],
     [
      "Mode: SQL GROUP BY",
      "https://mode.com/sql-tutorial/sql-group-by/"
     ]
    ],
    "ejercicios": [
     {
      "id": "sql-agg-1",
      "titulo": "Unidades por mes",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nPara cada mes (`'YYYY-MM'`) devuelve: `mes`, `n_ventas` (número de filas), `unidades` (suma de cantidad) y `clientes` (clientes **distintos**). Solo meses con **más de 3 ventas**. Ordena por `mes`.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('2024-02', 4, 11, 3), ('2024-03', 5, 26, 5)], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['mes', 'n_ventas', 'unidades', 'clientes'], columnas()"
       ]
      ],
      "pistas": [
       "SQLite guarda las fechas como texto. Revisa las [funciones de fecha de SQLite](https://www.sqlite.org/lang_datefunc.html) para obtener año-mes.",
       "`COUNT(DISTINCT ...)` cuenta valores distintos.",
       "El filtro sobre el conteo va en `HAVING`, no en `WHERE`."
      ]
     },
     {
      "id": "sql-agg-2",
      "titulo": "Pivot con agregación condicional",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nPara cada `cliente_id` que tenga ventas, devuelve cuántas **unidades** compró de cada uno de los productos 1, 2 y 3, en columnas `p1, p2, p3` (0 si no compró), y el total de unidades en `total`. Ordena por `total` descendente y luego por `cliente_id`.\n\nColumnas: `cliente_id, p1, p2, p3, total`.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [(1, 10, 3, 1, 19), (5, 12, 0, 0, 12), (2, 0, 5, 0, 11), (3, 4, 2, 0, 8), (4, 0, 0, 1, 3)], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['cliente_id', 'p1', 'p2', 'p3', 'total'], columnas()"
       ]
      ],
      "pistas": [
       "Para pivotar en SQL se combina una función de agregación con una expresión `CASE` dentro de ella. Busca \"conditional aggregation\".",
       "El total es la suma de todas sus cantidades, no solo de los productos 1–3."
      ]
     }
    ]
   },
   {
    "id": "sql-joins",
    "titulo": "JOINs y subconsultas",
    "nivel": "intermedio",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Recruitment-Analytics-Data-Warehouse",
     "uao_tec"
    ],
    "concepto": "\n## Tipos de JOIN\n| JOIN | Devuelve |\n|---|---|\n| `INNER JOIN` | solo filas con pareja en ambas tablas |\n| `LEFT JOIN` | todas las de la izquierda; columnas de la derecha en `NULL` si no hay pareja |\n| `FULL OUTER JOIN` | todas de ambos lados (SQLite ≥ 3.39) |\n| `CROSS JOIN` | producto cartesiano |\n\n## Patrones clásicos\n- **Anti-join** (\"los que NO tienen\"): `LEFT JOIN … WHERE derecha.id IS NULL`, o `NOT EXISTS (subconsulta)`.\n- **Semi-join** (\"los que sí tienen\", sin duplicar): `EXISTS` o `IN (subconsulta)`.\n- Un `LEFT JOIN` seguido de un `WHERE` sobre la tabla derecha lo convierte en `INNER` sin querer. Esa condición va en el `ON`.\n- Cuidado con la **explosión de filas**: si la dimensión tiene claves repetidas, el join multiplica los hechos.\n\n## Subconsultas\n- Escalares en el `SELECT` o `WHERE`: `WHERE precio > (SELECT AVG(precio) FROM productos)`.\n- En el `FROM` como tabla derivada (mejor con CTE, siguiente lección).\n",
    "ejemplo": "\n-- Cópialo en una práctica y ejecútalo\n-- Productos que nunca se han vendido (anti-join)\nSELECT p.nombre\nFROM productos AS p\nLEFT JOIN ventas AS v ON v.producto_id = p.id\nWHERE v.id IS NULL;\n\n-- Ventas con nombre de cliente y producto\nSELECT v.fecha, c.nombre AS cliente, p.nombre AS producto, v.cantidad * p.precio AS monto\nFROM ventas AS v\nINNER JOIN clientes AS c ON c.id = v.cliente_id\nINNER JOIN productos AS p ON p.id = v.producto_id\nORDER BY monto DESC\nLIMIT 5;\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-sqlite",
    "recursos": [
     [
      "SQLBolt: Multi-table queries with JOINs",
      "https://sqlbolt.com/lesson/select_queries_with_joins"
     ],
     [
      "SQLite: sintaxis de JOIN",
      "https://www.sqlite.org/syntax/join-clause.html"
     ],
     [
      "A Visual Explanation of SQL Joins (Coding Horror)",
      "https://blog.codinghorror.com/a-visual-explanation-of-sql-joins/"
     ],
     [
      "Use The Index, Luke: rendimiento de joins",
      "https://use-the-index-luke.com/sql/join"
     ]
    ],
    "ejercicios": [
     {
      "id": "sql-join-1",
      "titulo": "Ingresos por ciudad y categoría",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nDevuelve los ingresos (cantidad × precio, redondeado a 2 decimales) por `ciudad` del cliente y `categoria` del producto. Columnas: `ciudad, categoria, ingresos`. Ordena por `ingresos` descendente.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('Cali', 'bebidas', 93.0), ('Palmira', 'hogar', 70.0), ('Cali', 'hogar', 40.0), ('Buga', 'granos', 32.8), ('Cali', 'granos', 16.0)], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['ciudad', 'categoria', 'ingresos'], columnas()"
       ]
      ],
      "pistas": [
       "Necesitas unir `ventas` con `clientes` y con `productos`. Usa alias cortos (`v`, `c`, `p`).",
       "Agrupa por las dos columnas descriptivas."
      ]
     },
     {
      "id": "sql-join-2",
      "titulo": "Clientes sin compras y productos sin ventas",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nEscribe una consulta que devuelva una lista de **todo lo que no tiene ventas**: los clientes sin ninguna compra y los productos que nunca se vendieron.\n\nColumnas: `tipo` (`'cliente'` o `'producto'`) y `nombre`. Ordena por `tipo` y luego `nombre`.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('cliente', 'Marta Cruz')], r"
       ],
       [
        "Funciona si cambian los datos",
        "conn.execute(\"INSERT INTO productos VALUES (7, 'Vela', 'hogar', 1.0)\")\nconn.execute(\"INSERT INTO clientes VALUES (7, 'Abel Ríos', 'Cali', 'oro', '2024-04-01')\")\nr = filas()\nconn.execute('DELETE FROM productos WHERE id = 7'); conn.execute('DELETE FROM clientes WHERE id = 7')\nassert r == [('cliente', 'Abel Ríos'), ('cliente', 'Marta Cruz'), ('producto', 'Vela')], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['tipo', 'nombre'], columnas()"
       ]
      ],
      "pistas": [
       "Cada mitad es un anti-join (`LEFT JOIN … IS NULL` o `NOT EXISTS`).",
       "`UNION ALL` apila dos consultas con las mismas columnas.",
       "El `ORDER BY` va una sola vez, al final de todo."
      ]
     }
    ]
   },
   {
    "id": "sql-ventanas",
    "titulo": "CTEs y funciones de ventana",
    "nivel": "avanzado",
    "repos": [
     "Recruitment-Analytics-Data-Warehouse",
     "Music-Analytics-ETL-Platform"
    ],
    "concepto": "\n## CTE (`WITH`)\nNombra subconsultas para leer de arriba a abajo:\n```sql\nWITH ventas_mes AS (\n    SELECT ... GROUP BY ...\n),\nranking AS (\n    SELECT ..., RANK() OVER (...) AS r FROM ventas_mes\n)\nSELECT * FROM ranking WHERE r = 1;\n```\n\n## Funciones de ventana\nCalculan sobre un conjunto de filas **sin colapsarlas** (a diferencia de `GROUP BY`):\n```sql\nfuncion() OVER (PARTITION BY grupo ORDER BY orden ROWS BETWEEN ... )\n```\n- Ranking: `ROW_NUMBER()`, `RANK()` (deja huecos en empates), `DENSE_RANK()`, `NTILE(n)`.\n- Desplazamiento: `LAG(col, 1)`, `LEAD(col)`, `FIRST_VALUE`, `LAST_VALUE`.\n- Agregados acumulados: `SUM(x) OVER (PARTITION BY c ORDER BY fecha)` → total acumulado.\n- Medias móviles: `AVG(x) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`.\n\nLas ventanas se evalúan **después** del `WHERE` y `GROUP BY`; para filtrar por ellas, envuelve en una CTE.\n\n## Top-N por grupo\nEl patrón más preguntado en entrevistas de ingeniería de datos: `ROW_NUMBER() OVER (PARTITION BY grupo ORDER BY métrica DESC)` y luego `WHERE rn <= N`.\n",
    "ejemplo": "\n-- Cópialo en una práctica y ejecútalo\nWITH diario AS (\n    SELECT fecha, SUM(cantidad) AS unidades\n    FROM ventas\n    GROUP BY fecha\n)\nSELECT fecha,\n       unidades,\n       SUM(unidades) OVER (ORDER BY fecha) AS acumulado,\n       LAG(unidades) OVER (ORDER BY fecha) AS anterior,\n       ROUND(AVG(unidades) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS media_movil_3\nFROM diario\nORDER BY fecha;\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-sqlite",
    "recursos": [
     [
      "SQLite: Window Functions (documentación oficial)",
      "https://www.sqlite.org/windowfunctions.html"
     ],
     [
      "SQLite: WITH clause (CTE)",
      "https://www.sqlite.org/lang_with.html"
     ],
     [
      "Mode: SQL Window Functions",
      "https://mode.com/sql-tutorial/sql-window-functions/"
     ],
     [
      "PostgreSQL tutorial: Window Functions",
      "https://www.postgresql.org/docs/current/tutorial-window.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "sql-win-1",
      "titulo": "Producto más vendido por categoría",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nPara cada `categoria`, devuelve el producto con más **unidades** vendidas. Si hay empate, el de menor `id`. Columnas: `categoria, producto, unidades`. Ordena por `categoria`.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [('bebidas', 'Agua 600ml', 26), ('granos', 'Arroz 1kg', 10), ('hogar', 'Manta doble', 2)], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['categoria', 'producto', 'unidades'], columnas()"
       ]
      ],
      "pistas": [
       "Primero una CTE con las unidades por producto (incluyendo su categoría).",
       "Luego numera las filas dentro de cada categoría con una función de ventana. Revisa `PARTITION BY` y cómo desempatar en el `ORDER BY` ([ventanas en SQLite](https://www.sqlite.org/windowfunctions.html)).",
       "Filtra `rn = 1` en una consulta externa."
      ]
     },
     {
      "id": "sql-win-2",
      "titulo": "Recompra y acumulado por cliente",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nPara cada venta devuelve:\n- `cliente_id`, `fecha`,\n- `monto`: cantidad × precio (redondeado a 2),\n- `acumulado`: monto acumulado del cliente hasta esa venta (inclusive) por orden de `fecha` y luego `id` de venta, redondeado a 2,\n- `dias_desde_anterior`: días desde la compra anterior **del mismo cliente** (entero, `NULL` en la primera).\n\nSolo clientes con **3 o más** ventas. Ordena por `cliente_id`, `fecha` e `id` de venta.\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\n",
      "inicial": "-- Escribe tu consulta aquí\n",
      "pruebas": [
       [
        "Resultado correcto",
        "r = filas()\nassert r == [(1, '2024-01-05', 25.0, 25.0, None), (1, '2024-01-05', 40.0, 65.0, 0), (1, '2024-02-14', 9.6, 74.6, 40), (1, '2024-03-20', 20.0, 94.6, 35), (3, '2024-02-01', 10.0, 10.0, None), (3, '2024-02-01', 8.0, 18.0, 0), (3, '2024-03-28', 6.4, 24.4, 56)], r"
       ],
       [
        "Columnas",
        "assert columnas() == ['cliente_id', 'fecha', 'monto', 'acumulado', 'dias_desde_anterior'], columnas()"
       ]
      ],
      "pistas": [
       "Una CTE con el monto de cada venta y otra (o una subconsulta) con el número de ventas por cliente para filtrar.",
       "Un acumulado es una agregación de ventana con `ORDER BY` dentro del `OVER`. Piensa por qué columna particionar y cómo desempatar.",
       "Para la fecha anterior investiga `LAG`. Para restar fechas en SQLite revisa `julianday` en las funciones de fecha y convierte el resultado a entero."
      ]
     }
    ]
   },
   {
    "id": "sql-modelado",
    "titulo": "Modelado dimensional: crear un esquema estrella",
    "nivel": "avanzado",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Recruitment-Analytics-Data-Warehouse",
     "ProyectoAlmacenamiento"
    ],
    "concepto": "\n## OLTP vs OLAP\nLas tablas transaccionales (normalizadas) son buenas para escribir; para analizar se usa un **modelo dimensional** (Kimball):\n- **Tabla de hechos**: eventos medibles (ventas, consultas médicas, postulaciones). Columnas: claves foráneas + métricas numéricas. Define siempre su **grano** (\"una fila = una línea de venta\").\n- **Dimensiones**: contexto descriptivo (cliente, producto, fecha, lugar). Tienen una **clave sustituta** (*surrogate key*) entera propia del warehouse.\n- **Dimensión fecha**: una fila por día con año, mes, trimestre, día de la semana, festivo… evita cálculos repetidos.\n\n## DDL\n```sql\nCREATE TABLE dim_x (x_key INTEGER PRIMARY KEY, codigo_origen TEXT UNIQUE, ...);\nCREATE TABLE fact_y (..., x_key INTEGER REFERENCES dim_x(x_key), metrica REAL);\n```\n\n## Cargar con `INSERT … SELECT`\nSe pobla cada dimensión con `SELECT DISTINCT` desde el origen y luego los hechos haciendo `JOIN` contra las dimensiones para traer las claves sustitutas.\n\n## SCD (Slowly Changing Dimensions)\nTipo 1: sobrescribir. Tipo 2: nueva fila con vigencia (`valido_desde`, `valido_hasta`, `es_actual`). Tipo 2 guarda la historia.\n",
    "ejemplo": "\n-- Ejemplo de DDL (puedes ejecutarlo en la práctica de esta lección)\nCREATE TABLE dim_fecha (\n    fecha_key INTEGER PRIMARY KEY,      -- 20240105\n    fecha TEXT UNIQUE,\n    anio INTEGER, mes INTEGER, dia_semana INTEGER\n);\nINSERT INTO dim_fecha\nSELECT DISTINCT CAST(strftime('%Y%m%d', fecha) AS INTEGER),\n       fecha,\n       CAST(strftime('%Y', fecha) AS INTEGER),\n       CAST(strftime('%m', fecha) AS INTEGER),\n       CAST(strftime('%w', fecha) AS INTEGER)\nFROM ventas;\nSELECT * FROM dim_fecha;\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-sqlite",
    "recursos": [
     [
      "Kimball Group: Dimensional Modeling Techniques",
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"
     ],
     [
      "SQLite: CREATE TABLE",
      "https://www.sqlite.org/lang_createtable.html"
     ],
     [
      "SQLite: INSERT",
      "https://www.sqlite.org/lang_insert.html"
     ],
     [
      "Fundamentals of Data Engineering (Reis & Housley), cap. 8: Data Modeling",
      "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/"
     ]
    ],
    "ejercicios": [
     {
      "id": "sql-mod-1",
      "titulo": "Construye el esquema estrella",
      "tipo": "sql",
      "enunciado": "\n**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):\n\n| clientes | productos | ventas |\n|---|---|---|\n| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |\n\nEscribe un **script** (varias sentencias separadas por `;`) que cree y llene:\n\n1. `dim_cliente(cliente_key INTEGER PRIMARY KEY, cliente_id INTEGER UNIQUE, nombre TEXT, ciudad TEXT, segmento TEXT)` con todos los clientes; el segmento nulo debe quedar como `'sin segmento'`.\n2. `dim_producto(producto_key INTEGER PRIMARY KEY, producto_id INTEGER UNIQUE, nombre TEXT, categoria TEXT)`.\n3. `dim_fecha(fecha_key INTEGER PRIMARY KEY, fecha TEXT, anio INTEGER, mes INTEGER)` con una fila por **fecha distinta de ventas**, donde `fecha_key` es `YYYYMMDD` como entero.\n4. `fact_ventas(venta_id INTEGER PRIMARY KEY, cliente_key INTEGER, producto_key INTEGER, fecha_key INTEGER, cantidad INTEGER, monto REAL)` con una fila por venta; `monto` = cantidad × precio.\n\nLas claves sustitutas `cliente_key` y `producto_key` las genera SQLite (no copies los id de origen en ellas).\n\n*Ejecutar corre el script y muestra lo que devuelva la última sentencia. Verificar consulta tus tablas.*\n",
      "preparacion": "import sqlite3\n_SCRIPT = \"\"\"\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);\nCREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);\nINSERT INTO clientes VALUES\n (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),\n (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),\n (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),\n (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),\n (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),\n (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');\nINSERT INTO productos VALUES\n (1, 'Agua 600ml', 'bebidas', 2.5),\n (2, 'Arroz 1kg', 'granos', 3.2),\n (3, 'Manta doble', 'hogar', 40.0),\n (4, 'Jugo 1L', 'bebidas', 4.0),\n (5, 'Fríjol 500g', 'granos', 2.8),\n (6, 'Linterna', 'hogar', 15.0);\nINSERT INTO ventas VALUES\n (1, 1, 1, '2024-01-05', 10),\n (2, 1, 3, '2024-01-05', 1),\n (3, 2, 2, '2024-01-12', 5),\n (4, 3, 1, '2024-02-01', 4),\n (5, 3, 4, '2024-02-01', 2),\n (6, 1, 2, '2024-02-14', 3),\n (7, 4, 6, '2024-02-20', 2),\n (8, 2, 5, '2024-03-03', 6),\n (9, 5, 1, '2024-03-10', 12),\n (10, 4, 3, '2024-03-15', 1),\n (11, 1, 4, '2024-03-20', 5),\n (12, 3, 2, '2024-03-28', 2);\n\"\"\"\ndef crear_bd():\n    c = sqlite3.connect(\":memory:\")\n    c.executescript(_SCRIPT)\n    return c\nconn = crear_bd()\ndef filas(sql=None, c=None):\n    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]\ndef columnas(sql=None, c=None):\n    cur = (c or conn).execute(sql if sql is not None else consulta)\n    return [d[0] for d in cur.description]\ndef _desplazar(c):\n    c.execute('UPDATE clientes SET id = id + 100')\n    c.execute('UPDATE ventas SET cliente_id = cliente_id + 100')\n    return c\n_desplazar(conn)\ndef preparar():\n    c = _desplazar(crear_bd())\n    c.executescript(consulta)\n    return c\n",
      "inicial": "-- Script DDL + carga\nCREATE TABLE dim_cliente (\n    cliente_key INTEGER PRIMARY KEY\n    -- completa\n);\n",
      "pruebas": [
       [
        "El script corre",
        "preparar()"
       ],
       [
        "dim_cliente",
        "c = preparar()\nr = filas('SELECT cliente_id, nombre, segmento FROM dim_cliente ORDER BY cliente_id', c)\nassert len(r) == 6 and r[4] == (105, 'Juan Gil', 'sin segmento'), r"
       ],
       [
        "Claves sustitutas propias",
        "c = preparar()\nr = filas('SELECT COUNT(*) FROM dim_cliente WHERE cliente_key = cliente_id', c)\nassert r == [(0,)], 'cliente_key no debe ser el id de origen'"
       ],
       [
        "dim_fecha",
        "c = preparar()\nr = filas('SELECT fecha_key, fecha, anio, mes FROM dim_fecha ORDER BY fecha_key', c)\nassert len(r) == 10 and r[0] == (20240105, '2024-01-05', 2024, 1), r[:2]"
       ],
       [
        "fact_ventas completa",
        "c = preparar()\nr = filas('SELECT COUNT(*), ROUND(SUM(monto), 2) FROM fact_ventas', c)\nassert r == [(12, 251.8)], r"
       ],
       [
        "Las claves de hechos resuelven a las dimensiones",
        "c = preparar()\nr = filas('''SELECT c.ciudad, ROUND(SUM(f.monto), 2) FROM fact_ventas f JOIN dim_cliente c ON c.cliente_key = f.cliente_key JOIN dim_producto p ON p.producto_key = f.producto_key JOIN dim_fecha d ON d.fecha_key = f.fecha_key WHERE d.mes = 3 GROUP BY c.ciudad ORDER BY c.ciudad''', c)\nassert r == [('Buga', 16.8), ('Cali', 56.4), ('Palmira', 40.0)], r"
       ]
      ],
      "pistas": [
       "Una columna `INTEGER PRIMARY KEY` se autonumera en SQLite si no le das valor: inserta solo las demás columnas.",
       "`INSERT INTO tabla (col1, col2) SELECT ... FROM origen;` llena una tabla desde otra.",
       "Para la tabla de hechos haz JOIN de `ventas` con las dimensiones **por el id de origen** para obtener las claves sustitutas, y con `productos` para el precio."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "visualizacion",
  "titulo": "Visualización",
  "icono": "📊",
  "lecciones": [
   {
    "id": "viz-basico",
    "titulo": "Matplotlib: figura, ejes y gráficos básicos",
    "nivel": "basico",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "Data-Quality-ETL-Pipeline",
     "Estadistica"
    ],
    "concepto": "\n## Dos APIs, usa la orientada a objetos\n- `plt.plot(...)` (estilo *pyplot*): cómodo para algo rápido, pero depende de un estado global.\n- **Orientada a objetos** (recomendada): `fig, ax = plt.subplots()` y luego métodos sobre `ax`. Es lo que necesitas para funciones reutilizables y tableros.\n\n## Anatomía\n- `Figure`: el lienzo completo. `Axes`: un gráfico (con sus ejes x/y). Una figura puede tener varios `Axes`.\n- `ax.set_title`, `ax.set_xlabel`, `ax.set_ylabel`, `ax.set_xlim`, `ax.legend()`, `ax.grid(alpha=.3)`.\n- O todo junto: `ax.set(title=..., xlabel=..., ylabel=...)`.\n\n## Qué gráfico usar\n| Pregunta | Gráfico | Método |\n|---|---|---|\n| ¿Cómo cambia en el tiempo? | líneas | `ax.plot` |\n| ¿Cómo se comparan categorías? | barras | `ax.bar` / `ax.barh` |\n| ¿Cómo se distribuye? | histograma / boxplot | `ax.hist` / `ax.boxplot` |\n| ¿Hay relación entre dos variables? | dispersión | `ax.scatter` |\n\n## Detalles que hacen la diferencia\n- Siempre título y unidades en los ejes.\n- `label=` en cada serie + `ax.legend()`.\n- Líneas de referencia: `ax.axhline`, `ax.axvline`. Texto: `ax.annotate`.\n- Barras ordenadas por valor se leen mejor (salvo que el orden sea natural, como meses).\n",
    "ejemplo": "\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndias = np.arange(1, 31)\nrng = np.random.default_rng(3)\ntemp = 24 + 3 * np.sin(dias / 5) + rng.normal(0, 0.8, 30)\n\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))\nax1.plot(dias, temp, marker=\"o\", ms=3, label=\"diaria\")\nax1.axhline(temp.mean(), color=\"red\", ls=\"--\", label=f\"media {temp.mean():.1f}\")\nax1.set(title=\"Temperatura en Cali (simulada)\", xlabel=\"día\", ylabel=\"°C\")\nax1.legend()\n\nax2.hist(temp, bins=8, edgecolor=\"white\")\nax2.set(title=\"Distribución\", xlabel=\"°C\", ylabel=\"frecuencia\")\nfig.tight_layout()\n",
    "recursos": [
     [
      "Matplotlib: Quick start guide",
      "https://matplotlib.org/stable/users/explain/quick_start.html"
     ],
     [
      "Matplotlib: galería de ejemplos",
      "https://matplotlib.org/stable/gallery/index.html"
     ],
     [
      "Python Data Science Handbook: Visualization with Matplotlib",
      "https://jakevdp.github.io/PythonDataScienceHandbook/04.00-introduction-to-matplotlib.html"
     ],
     [
      "Fundamentals of Data Visualization (Claus Wilke, libro libre)",
      "https://clauswilke.com/dataviz/"
     ],
     [
      "From Data to Viz: qué gráfico usar",
      "https://www.data-to-viz.com/"
     ]
    ],
    "ejercicios": [
     {
      "id": "viz-bas-1",
      "titulo": "Barras de lluvia mensual",
      "enunciado": "\nEscribe `grafico_lluvia(meses, mm)` que cree y **devuelva la figura** (`Figure`) con un gráfico de **barras** donde:\n\n- hay una barra por mes (en el orden recibido),\n- el título es `\"Lluvia mensual\"`, el eje x se llama `\"Mes\"` y el eje y `\"mm\"`,\n- hay una **línea horizontal** en el promedio de `mm`,\n- la leyenda muestra dos entradas: `\"lluvia\"` (las barras) y `\"promedio\"` (la línea).\n\nAl ejecutar verás la figura debajo del editor.\n",
      "inicial": "import matplotlib.pyplot as plt\n\ndef grafico_lluvia(meses, mm):\n    pass\n\n\ngrafico_lluvia(['ene', 'feb', 'mar', 'abr'], [80, 95, 150, 210])\n",
      "pruebas": [
       [
        "Devuelve una Figure",
        "import matplotlib.figure\nfig = grafico_lluvia(['a', 'b'], [1, 2])\nassert isinstance(fig, matplotlib.figure.Figure), type(fig)"
       ],
       [
        "Una barra por mes con su altura",
        "fig = grafico_lluvia(['ene', 'feb', 'mar'], [10, 30, 20])\nax = fig.axes[0]\nalturas = [p.get_height() for p in ax.patches]\nassert alturas == [10, 30, 20], alturas"
       ],
       [
        "Etiquetas de los meses",
        "fig = grafico_lluvia(['ene', 'feb', 'mar'], [10, 30, 20])\nfig.canvas.draw()\netq = [t.get_text() for t in fig.axes[0].get_xticklabels()]\nassert etq == ['ene', 'feb', 'mar'], etq"
       ],
       [
        "Título y ejes",
        "ax = grafico_lluvia(['a'], [1]).axes[0]\nassert (ax.get_title(), ax.get_xlabel(), ax.get_ylabel()) == ('Lluvia mensual', 'Mes', 'mm'), (ax.get_title(), ax.get_xlabel(), ax.get_ylabel())"
       ],
       [
        "Línea del promedio",
        "ax = grafico_lluvia(['a', 'b'], [10, 30]).axes[0]\nys = [l.get_ydata()[0] for l in ax.lines]\nassert 20 in ys, f'no encontré una línea en y=20: {ys}'"
       ],
       [
        "Leyenda",
        "ax = grafico_lluvia(['a', 'b'], [10, 30]).axes[0]\nleg = ax.get_legend()\nassert leg is not None, 'falta la leyenda'\nassert sorted(t.get_text() for t in leg.get_texts()) == ['lluvia', 'promedio']"
       ]
      ],
      "pistas": [
       "Usa la interfaz orientada a objetos: crea figura y ejes con `plt.subplots` y devuelve la figura.",
       "Revisa [Axes.bar](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html): acepta texto en el eje x y un parámetro para la leyenda.",
       "Para una línea horizontal busca `axhline`; la leyenda solo aparece si la pides."
      ]
     },
     {
      "id": "viz-bas-2",
      "titulo": "Dispersión con línea de tendencia",
      "enunciado": "\nEscribe `dispersion_tendencia(x, y)` que devuelva una figura con:\n\n- un **scatter** de `x` vs `y` con `label=\"datos\"`,\n- una **línea** recta de tendencia (mínimos cuadrados) con `label` que diga `\"tendencia: y = {m:.2f}x + {b:.2f}\"`,\n- ejes llamados `\"x\"` y `\"y\"`, leyenda visible.\n\nPuedes usar tu función de la lección de NumPy o `np.polyfit(x, y, 1)`.\n",
      "inicial": "import matplotlib.pyplot as plt\nimport numpy as np\n\ndef dispersion_tendencia(x, y):\n    pass\n\n\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 40)\ndispersion_tendencia(x, 2 * x + 1 + rng.normal(0, 2, 40))\n",
      "pruebas": [
       [
        "Hay un scatter con todos los puntos",
        "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\nassert len(ax.collections) >= 1 and len(ax.collections[0].get_offsets()) == 10"
       ],
       [
        "Línea de tendencia correcta",
        "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\nl = ax.lines[0]\nxs, ys = np.asarray(l.get_xdata(), float), np.asarray(l.get_ydata(), float)\nassert np.allclose(ys, 3 * xs - 1), 'la línea no sigue la tendencia'"
       ],
       [
        "Etiqueta con la ecuación",
        "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\ntextos = [t.get_text() for t in ax.get_legend().get_texts()]\nassert 'tendencia: y = 3.00x + -1.00' in textos and 'datos' in textos, textos"
       ],
       [
        "Ejes",
        "ax = dispersion_tendencia(np.arange(3.0), np.arange(3.0)).axes[0]\nassert ax.get_xlabel() == 'x' and ax.get_ylabel() == 'y'"
       ]
      ],
      "pistas": [
       "Combina un gráfico de dispersión con una línea en los mismos ejes. Para la recta, genera x ordenados y evalúa la ecuación.",
       "Para la línea basta con dos puntos: el mínimo y el máximo de x. O dibújala sobre x ordenado.",
       "La etiqueta se arma con un f-string con formato `.2f`."
      ]
     }
    ]
   },
   {
    "id": "viz-tableros",
    "titulo": "Subplots y tableros para reportes",
    "nivel": "intermedio",
    "repos": [
     "Data-Quality-ETL-Pipeline",
     "Real-Time-Happiness-Prediction-Pipeline",
     "Logistics-Delivery-Prediction-Platform"
    ],
    "concepto": "\n## Varios gráficos en una figura\n```python\nfig, axs = plt.subplots(2, 2, figsize=(10, 7), sharex=False)\naxs[0, 0].plot(...)\naxs[1, 1].bar(...)\nfig.suptitle(\"Reporte de calidad\")\nfig.tight_layout()     # o layout=\"constrained\" al crear la figura\n```\n- `axs` es un array de NumPy de `Axes`: `axs.flat` para recorrerlos.\n- `sharex=True`/`sharey=True` alinea escalas (útil para comparar).\n- `plt.subplot_mosaic(\"AAB;CCB\")` para layouts irregulares.\n\n## Guardar\n`fig.savefig(\"reporte.png\", dpi=150, bbox_inches=\"tight\")`. En pipelines (tus ETL generaban reportes) siempre cierra con `plt.close(fig)` para no acumular memoria.\n\n## Pandas y Seaborn\n- `df.plot(kind=\"bar\", ax=ax)` dibuja sobre un `Axes` tuyo.\n- **Seaborn** (lo usaste en casi todos tus EDA) está construido encima de matplotlib: `sns.boxplot(data=df, x=..., y=..., ax=ax)` también recibe `ax`.\n\n## Matriz de confusión y heatmaps\n`ax.imshow(matriz, cmap=\"Blues\")` + `ax.text` en cada celda, o `ax.matshow`. Agrega `fig.colorbar(im, ax=ax)`.\n",
    "ejemplo": "\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nrng = np.random.default_rng(1)\nfig, axs = plt.subplot_mosaic(\"AAB;CCB\", figsize=(9, 5), layout=\"constrained\")\naxs[\"A\"].plot(rng.normal(0, 1, 100).cumsum())\naxs[\"A\"].set_title(\"serie\")\naxs[\"C\"].bar([\"a\", \"b\", \"c\"], [3, 7, 5])\naxs[\"C\"].set_title(\"categorías\")\nm = rng.integers(0, 20, (3, 3))\nim = axs[\"B\"].imshow(m, cmap=\"Blues\")\nfor (i, j), v in np.ndenumerate(m):\n    axs[\"B\"].text(j, i, v, ha=\"center\", va=\"center\")\nfig.colorbar(im, ax=axs[\"B\"])\nfig.suptitle(\"Mosaico de ejemplo\")\n",
    "recursos": [
     [
      "Arranging multiple Axes in a Figure",
      "https://matplotlib.org/stable/users/explain/axes/arranging_axes.html"
     ],
     [
      "subplot_mosaic",
      "https://matplotlib.org/stable/users/explain/axes/mosaic.html"
     ],
     [
      "Seaborn: tutorial oficial",
      "https://seaborn.pydata.org/tutorial.html"
     ],
     [
      "Annotated heatmap (galería de Matplotlib)",
      "https://matplotlib.org/stable/gallery/images_contours_and_fields/image_annotated_heatmap.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "viz-tab-1",
      "titulo": "Tablero de calidad 2×2",
      "enunciado": "\nEscribe `tablero(df)` que reciba un DataFrame numérico y devuelva una figura con **4 subplots en 2×2**:\n\n1. arriba-izquierda: **barras** con el porcentaje de nulos por columna, título `\"% nulos\"`,\n2. arriba-derecha: **histograma** de la primera columna (sin nulos), título igual al nombre de esa columna,\n3. abajo-izquierda: **boxplot** de todas las columnas (sin nulos), título `\"Distribuciones\"`,\n4. abajo-derecha: **heatmap** (`imshow`) de la matriz de correlación, título `\"Correlación\"`, con `colorbar`.\n\nTítulo general de la figura: `\"Reporte de calidad\"`.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\n_rng = np.random.default_rng(0)\ndatos = pd.DataFrame({'edad': _rng.normal(40, 10, 200), 'imc': _rng.normal(27, 4, 200), 'glucosa': _rng.normal(100, 15, 200)})\ndatos.loc[::10, 'imc'] = np.nan\ndatos.loc[::25, 'glucosa'] = np.nan\n",
      "inicial": "import matplotlib.pyplot as plt\n\ndef tablero(df):\n    pass\n\n\ntablero(datos)\n",
      "pruebas": [
       [
        "Cuatro gráficos en 2×2 en el orden pedido",
        "fig = tablero(datos)\nfig.canvas.draw()\nc = {a.get_title(): a.get_position() for a in fig.axes if a.get_title()}\nfaltan = {'% nulos', 'edad', 'Distribuciones', 'Correlación'} - set(c)\nassert not faltan, f'faltan títulos: {faltan}'\ncx = {k: (v.x0 + v.x1) / 2 for k, v in c.items()}; cy = {k: (v.y0 + v.y1) / 2 for k, v in c.items()}\nassert cx['% nulos'] < cx['edad'] and cx['Distribuciones'] < cx['Correlación'], 'izquierda/derecha incorrecto'\nassert cy['% nulos'] > cy['Distribuciones'] and cy['edad'] > cy['Correlación'], 'arriba/abajo incorrecto'"
       ],
       [
        "Títulos",
        "fig = tablero(datos)\ntit = [a.get_title() for a in fig.axes]\nfor t in ['% nulos', 'edad', 'Distribuciones', 'Correlación']:\n    assert t in tit, f'falta el título {t!r}: {tit}'"
       ],
       [
        "Barras de nulos correctas",
        "fig = tablero(datos)\nax = [a for a in fig.axes if a.get_title() == '% nulos'][0]\nh = [round(p.get_height(), 1) for p in ax.patches]\nassert h == [0.0, 10.0, 4.0], h"
       ],
       [
        "Heatmap y colorbar",
        "fig = tablero(datos)\nax = [a for a in fig.axes if a.get_title() == 'Correlación'][0]\nassert len(ax.images) == 1 and ax.images[0].get_array().shape == (3, 3)\nassert len(fig.axes) >= 5, 'falta la colorbar'"
       ],
       [
        "Título general",
        "fig = tablero(datos)\nassert fig._suptitle is not None and fig._suptitle.get_text() == 'Reporte de calidad'"
       ]
      ],
      "pistas": [
       "`plt.subplots` puede crear una cuadrícula de ejes; revisa cómo se indexa el arreglo que devuelve.",
       "El promedio de una máscara booleana es una proporción. `ax.boxplot` no acepta nulos: piensa cómo pasarle una lista de columnas limpias.",
       "Para el mapa de calor investiga `imshow` y `colorbar` (necesita el objeto que devuelve `imshow`). El título de toda la figura no es el de un eje: busca `suptitle`."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ingenieria",
  "titulo": "Ingeniería de datos",
  "icono": "🛠️",
  "lecciones": [
   {
    "id": "ing-calidad",
    "titulo": "Calidad de datos: expectativas y validación",
    "nivel": "intermedio",
    "repos": [
     "Data-Quality-ETL-Pipeline",
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "ETL_Class"
    ],
    "concepto": "\n## Por qué validar\nUn dato malo que entra al warehouse contamina todos los reportes. Por eso se valida **en la frontera** (al extraer y antes de cargar) y se **falla rápido** con un mensaje claro.\n\n## Dimensiones de calidad\n| Dimensión | Ejemplo de regla |\n|---|---|\n| Completitud | `id` nunca nulo |\n| Unicidad | `id` sin duplicados |\n| Validez | `edad` entre 0 y 120; `correo` cumple un patrón |\n| Consistencia | `fecha_fin >= fecha_inicio` |\n| Integridad referencial | todo `cliente_id` existe en la dimensión |\n| Frescura | el dato más reciente tiene menos de 24 h |\n\n## Great Expectations (lo usaste en Data-Quality-ETL)\nExpresa reglas como **expectativas** declarativas (`expect_column_values_to_not_be_null`, `expect_column_values_to_be_between`, …) y genera un reporte con el porcentaje de filas que fallan. Alternativas: **pandera** (esquemas para DataFrames), **Pydantic** (registros), **dbt tests** (en SQL), **Soda**.\n\n## Diseño\n- Las reglas son **datos** (una lista de dicts o clases), no `if` regados por el código.\n- Cada regla devuelve: nombre, si pasó, cuántas filas fallaron y ejemplos.\n- Hay reglas **bloqueantes** (detienen el pipeline) y **de advertencia** (solo se registran).\n",
    "ejemplo": "\nimport pandas as pd\n\ndf = pd.DataFrame({\"id\": [1, 2, 2, 4], \"edad\": [34, -5, 41, 130], \"correo\": [\"a@x.co\", \"malo\", \"c@y.com\", None]})\n\nreglas = {\n    \"id único\": ~df.id.duplicated(keep=False),\n    \"edad válida\": df.edad.between(0, 120),\n    \"correo con @\": df.correo.str.contains(\"@\", na=False),\n}\nfor nombre, ok in reglas.items():\n    fallas = df.index[~ok].tolist()\n    print(f\"{nombre:14} {'✔' if ok.all() else '✘'}  filas con problema: {fallas}\")\n",
    "recursos": [
     [
      "Great Expectations: Expectations Gallery",
      "https://greatexpectations.io/expectations/"
     ],
     [
      "pandera: validación de DataFrames",
      "https://pandera.readthedocs.io/en/stable/"
     ],
     [
      "Pydantic: modelos de datos",
      "https://docs.pydantic.dev/latest/"
     ],
     [
      "Paper: Automating Large-Scale Data Quality Verification (Amazon Deequ, VLDB 2018)",
      "https://www.vldb.org/pvldb/vol11/p1781-schelter.pdf"
     ],
     [
      "dbt: data tests",
      "https://docs.getdbt.com/docs/build/data-tests"
     ]
    ],
    "ejercicios": [
     {
      "id": "ing-cal-1",
      "titulo": "Motor de expectativas",
      "enunciado": "\nConstruye un mini Great Expectations. Escribe `validar(df, reglas)` donde `reglas` es una lista de dicts como:\n\n```python\n{\"tipo\": \"no_nulo\", \"columna\": \"id\"}\n{\"tipo\": \"unico\", \"columna\": \"id\"}\n{\"tipo\": \"rango\", \"columna\": \"edad\", \"min\": 0, \"max\": 120}\n{\"tipo\": \"patron\", \"columna\": \"correo\", \"regex\": r\"^[^@\\s]+@[^@\\s]+\\.\\w+$\"}\n{\"tipo\": \"en_conjunto\", \"columna\": \"ciudad\", \"valores\": [\"Cali\", \"Buga\"]}\n```\n\nDevuelve una **lista de dicts**, uno por regla y en el mismo orden, con: `regla` (el `tipo`), `columna`, `ok` (bool), `fallas` (int: filas que incumplen) e `indices` (lista con los índices de esas filas).\n\nReglas de los nulos: en `rango`, `patron` y `en_conjunto` los nulos **no cuentan como falla** (eso es trabajo de `no_nulo`). En `unico`, todas las filas con valor repetido son falla (nulos no). Un `tipo` desconocido debe lanzar `ValueError`.\n",
      "preparacion": "import pandas as pd\nimport numpy as np\nclientes = pd.DataFrame({\n    'id': [1, 2, 2, None, 5],\n    'edad': [34, -1, 41, 29, None],\n    'correo': ['ana@x.co', 'luis@', None, 'eva@y.com', 'juan@z.org'],\n    'ciudad': ['Cali', 'Buga', 'Cali', 'Pasto', None],\n})\nREGLAS = [\n    {'tipo': 'no_nulo', 'columna': 'id'},\n    {'tipo': 'unico', 'columna': 'id'},\n    {'tipo': 'rango', 'columna': 'edad', 'min': 0, 'max': 120},\n    {'tipo': 'patron', 'columna': 'correo', 'regex': r'^[^@\\s]+@[^@\\s]+\\.\\w+$'},\n    {'tipo': 'en_conjunto', 'columna': 'ciudad', 'valores': ['Cali', 'Buga']},\n]\n",
      "inicial": "def validar(df, reglas):\n    pass\n\n\nfor r in validar(clientes, REGLAS):\n    print(r)\n",
      "pruebas": [
       [
        "Resultado de cada regla",
        "r = validar(clientes, REGLAS)\nresumen = [(x['regla'], x['ok'], x['fallas'], list(x['indices'])) for x in r]\nassert resumen == [('no_nulo', False, 1, [3]), ('unico', False, 2, [1, 2]), ('rango', False, 1, [1]), ('patron', False, 1, [1]), ('en_conjunto', False, 1, [3])], resumen"
       ],
       [
        "Campos de cada resultado",
        "r = validar(clientes, REGLAS[:1])[0]\nassert set(r) == {'regla', 'columna', 'ok', 'fallas', 'indices'}, set(r)\nassert r['columna'] == 'id'"
       ],
       [
        "Tipos de Python",
        "r = validar(clientes, REGLAS)[1]\nassert type(r['ok']) is bool and type(r['fallas']) is int, (type(r['ok']), type(r['fallas']))"
       ],
       [
        "DataFrame limpio pasa todo",
        "limpio = clientes.iloc[[0]]\nassert all(x['ok'] for x in validar(limpio, REGLAS))"
       ],
       [
        "Tipo desconocido",
        "try:\n    validar(clientes, [{'tipo': 'magia', 'columna': 'id'}]); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ]
      ],
      "pistas": [
       "Para cada regla construye una **máscara booleana de fallas** (True = fila mala). Lo demás (ok, conteo, índices) sale de esa máscara.",
       "Un diccionario `{tipo: función}` evita una cadena larga de `if/elif` y facilita agregar reglas nuevas.",
       "Para ignorar nulos: `serie.notna() & ~condicion`. Para patrones: `.str.match(regex)`. Para unicidad: `duplicated(keep=False)`.",
       "Convierte a tipos de Python con `bool(...)`, `int(...)` y `.tolist()`."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "ing-etl",
    "titulo": "ETL robusto: extracción, transformación y carga idempotente",
    "nivel": "intermedio",
    "repos": [
     "Healthcare-Data-Warehouse-ETL-Pipeline",
     "Music-Analytics-ETL-Platform",
     "ODS3_SUICIDIO_Y_CONSUMO",
     "datalife"
    ],
    "concepto": "\n## Separar las tres etapas\nEn tus repos (Healthcare, Music, ODS3) tenías `extract.py`, `transform.py` y `load.py`. La idea clave:\n- **Extract**: traer datos tal cual (API, CSV, BD). Guardar el crudo (*raw/bronze*) permite reprocesar.\n- **Transform**: funciones **puras** (`DataFrame → DataFrame`), fáciles de probar con pytest.\n- **Load**: escribir en el destino con una estrategia clara.\n\n## Idempotencia\nCorrer el pipeline **dos veces** con los mismos datos debe dejar el destino **igual** que correrlo una vez. Si no, un reintento de Airflow duplica filas. Estrategias:\n- **Upsert** (`INSERT … ON CONFLICT (clave) DO UPDATE`), `MERGE` en otros motores.\n- **Borrar e insertar la partición** (`DELETE WHERE fecha = :d` + `INSERT`) dentro de una transacción.\n- Claves naturales/únicas en el destino.\n\n## Carga incremental\nEn vez de recargar todo, se procesa lo nuevo desde una **marca de agua** (*watermark*): el máximo `updated_at` ya cargado.\n\n## JSON anidado\nLas APIs devuelven JSON anidado: `pd.json_normalize(registros, record_path=..., meta=..., sep=\"_\")` lo aplana.\n\n## Transacciones\nCon `sqlite3`, `with conn:` hace commit al final o rollback si hay excepción.\n",
    "ejemplo": "\nimport sqlite3\nimport pandas as pd\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE artistas (id INTEGER PRIMARY KEY, nombre TEXT, oyentes INTEGER)\")\n\ndef upsert(conn, filas):\n    with conn:   # transacción\n        conn.executemany(\n            \"INSERT INTO artistas (id, nombre, oyentes) VALUES (?, ?, ?) \"\n            \"ON CONFLICT(id) DO UPDATE SET nombre = excluded.nombre, oyentes = excluded.oyentes\",\n            filas)\n\nupsert(conn, [(1, \"Shakira\", 100), (2, \"Karol G\", 90)])\nupsert(conn, [(2, \"Karol G\", 95), (3, \"Feid\", 70)])   # actualiza 2, inserta 3\nupsert(conn, [(2, \"Karol G\", 95), (3, \"Feid\", 70)])   # idempotente: no cambia nada\nprint(conn.execute(\"SELECT * FROM artistas\").fetchall())\n\napi = [{\"id\": 1, \"artista\": {\"nombre\": \"Shakira\", \"pais\": \"CO\"}, \"canciones\": [{\"t\": \"A\", \"s\": 10}, {\"t\": \"B\", \"s\": 7}]}]\nprint(pd.json_normalize(api, record_path=\"canciones\", meta=[\"id\", [\"artista\", \"nombre\"]], sep=\"_\"))\n",
    "recursos": [
     [
      "SQLite: UPSERT (ON CONFLICT)",
      "https://www.sqlite.org/lang_upsert.html"
     ],
     [
      "pandas.json_normalize",
      "https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html"
     ],
     [
      "Functional Data Engineering (Maxime Beauchemin, creador de Airflow)",
      "https://maximebeauchemin.medium.com/functional-data-engineering-a-modern-paradigm-for-batch-data-processing-2327ec32c42a"
     ],
     [
      "Fundamentals of Data Engineering (Reis & Housley)",
      "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/"
     ],
     [
      "sqlite3: transacciones con el gestor de contexto",
      "https://docs.python.org/es/3/library/sqlite3.html#how-to-use-the-connection-context-manager"
     ]
    ],
    "ejercicios": [
     {
      "id": "ing-etl-1",
      "titulo": "Aplanar JSON de una API",
      "enunciado": "\nLa variable `respuesta_api` (ya cargada) es una lista de dicts como los que devolvía la API de tu proyecto de música:\n\n```python\n{\"id\": 7, \"artista\": {\"nombre\": \" karol g \", \"pais\": \"CO\"},\n \"fecha\": \"2024-03-01T10:00:00Z\",\n \"canciones\": [{\"titulo\": \"TQG\", \"streams\": \"1.200\"}, ...]}\n```\n\nEscribe `transformar(respuesta)` que devuelva un DataFrame con **una fila por canción** y columnas `id, artista, pais, fecha, titulo, streams` donde:\n- `artista` en formato título y sin espacios extra,\n- `fecha` como `datetime` (solo la fecha, sin hora: tipo `datetime64` a medianoche),\n- `streams` como entero (`\"1.200\"` → `1200`),\n- artistas sin canciones **no** aparecen,\n- ordenado por `streams` descendente con índice reiniciado.\n",
      "preparacion": "respuesta_api = [\n    {'id': 7, 'artista': {'nombre': ' karol g ', 'pais': 'CO'}, 'fecha': '2024-03-01T10:00:00Z', 'canciones': [{'titulo': 'TQG', 'streams': '1.200'}, {'titulo': 'Provenza', 'streams': '950'}]},\n    {'id': 9, 'artista': {'nombre': 'FEID', 'pais': 'CO'}, 'fecha': '2024-03-02T22:30:00Z', 'canciones': [{'titulo': 'Normal', 'streams': '2.050'}]},\n    {'id': 11, 'artista': {'nombre': 'bad bunny', 'pais': 'PR'}, 'fecha': '2024-03-03T08:00:00Z', 'canciones': []},\n]\n",
      "inicial": "import pandas as pd\n\ndef transformar(respuesta):\n    pass\n\n\nprint(transformar(respuesta_api))\n",
      "pruebas": [
       [
        "Filas y orden",
        "r = transformar(respuesta_api)\nassert r['titulo'].tolist() == ['Normal', 'TQG', 'Provenza'], r['titulo'].tolist()"
       ],
       [
        "Columnas",
        "assert list(transformar(respuesta_api).columns) == ['id', 'artista', 'pais', 'fecha', 'titulo', 'streams']"
       ],
       [
        "Limpieza",
        "r = transformar(respuesta_api)\nassert r['artista'].tolist() == ['Feid', 'Karol G', 'Karol G'] and r['streams'].tolist() == [2050, 1200, 950], r"
       ],
       [
        "Tipos",
        "import pandas as pd\nr = transformar(respuesta_api)\nassert pd.api.types.is_integer_dtype(r['streams']) and pd.api.types.is_datetime64_any_dtype(r['fecha']), r.dtypes"
       ],
       [
        "Fecha sin hora",
        "r = transformar(respuesta_api)\nassert [str(d.date()) for d in r['fecha']] == ['2024-03-02', '2024-03-01', '2024-03-01'] and (r['fecha'].dt.hour == 0).all()"
       ]
      ],
      "pistas": [
       "Investiga `pd.json_normalize` y sus parámetros `record_path` y `meta` ([docs](https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html)); los campos anidados de `meta` se piden como rutas.",
       "Renombra las columnas que genera (`artista.nombre` → `artista`).",
       "Para la fecha, después de convertirla revisa en el accesor `.dt` cómo quitar la zona horaria y cómo quedarte solo con el día."
      ],
      "etiquetas": [
       "print"
      ]
     },
     {
      "id": "ing-etl-2",
      "titulo": "Carga incremental idempotente",
      "enunciado": "\nHay una conexión SQLite `conn` con la tabla `pacientes(id INTEGER PRIMARY KEY, nombre TEXT, edad INTEGER, actualizado TEXT)` y una tabla de control `watermark(tabla TEXT PRIMARY KEY, valor TEXT)`.\n\nEscribe `cargar(conn, df)` que:\n1. lea el watermark de la tabla `'pacientes'` (si no existe, considera que no se ha cargado nada),\n2. tome de `df` solo las filas con `actualizado` **mayor** que el watermark,\n3. haga **upsert** de esas filas en `pacientes`,\n4. actualice el watermark al máximo `actualizado` cargado,\n5. todo dentro de **una transacción**: si algo falla, nada queda a medias,\n6. devuelva cuántas filas procesó.\n\nCorrer `cargar` dos veces con el mismo `df` no debe cambiar nada la segunda vez (y debe devolver 0).\n",
      "preparacion": "import sqlite3\nimport pandas as pd\ndef nueva_conexion():\n    c = sqlite3.connect(':memory:')\n    c.execute('CREATE TABLE pacientes (id INTEGER PRIMARY KEY, nombre TEXT, edad INTEGER, actualizado TEXT)')\n    c.execute('CREATE TABLE watermark (tabla TEXT PRIMARY KEY, valor TEXT)')\n    c.commit()\n    return c\nconn = nueva_conexion()\nlote1 = pd.DataFrame({'id': [1, 2, 3], 'nombre': ['Ana', 'Luis', 'Eva'], 'edad': [30, 45, 51], 'actualizado': ['2024-03-01', '2024-03-01', '2024-03-02']})\nlote2 = pd.DataFrame({'id': [2, 3, 4], 'nombre': ['Luis', 'Eva', 'Sofía'], 'edad': [46, 51, 29], 'actualizado': ['2024-03-05', '2024-03-02', '2024-03-05']})\n",
      "inicial": "def cargar(conn, df):\n    pass\n\n\nprint(cargar(conn, lote1), cargar(conn, lote2))\nprint(conn.execute('SELECT * FROM pacientes').fetchall())\n",
      "pruebas": [
       [
        "Primer lote",
        "c = nueva_conexion()\nassert cargar(c, lote1) == 3\nassert c.execute('SELECT valor FROM watermark WHERE tabla = \"pacientes\"').fetchone() == ('2024-03-02',)"
       ],
       [
        "Segundo lote: solo lo nuevo",
        "c = nueva_conexion(); cargar(c, lote1)\nn = cargar(c, lote2)\nassert n == 2, f'procesó {n}'\nr = c.execute('SELECT id, edad FROM pacientes ORDER BY id').fetchall()\nassert r == [(1, 30), (2, 46), (3, 51), (4, 29)], r"
       ],
       [
        "Idempotente",
        "c = nueva_conexion(); cargar(c, lote1); cargar(c, lote2)\nantes = c.execute('SELECT * FROM pacientes ORDER BY id').fetchall()\nassert cargar(c, lote2) == 0 and cargar(c, lote1) == 0\nassert c.execute('SELECT * FROM pacientes ORDER BY id').fetchall() == antes"
       ],
       [
        "Atómico: si falla, no queda nada a medias",
        "c = nueva_conexion()\nmalo = pd.DataFrame({'id': [1, None], 'nombre': ['A', 'B'], 'edad': [1, 2], 'actualizado': ['2024-01-01', '2024-01-02']})\nc.execute('CREATE TRIGGER t BEFORE INSERT ON pacientes WHEN NEW.nombre = \"B\" BEGIN SELECT RAISE(ABORT, \"fallo simulado\"); END')\ntry:\n    cargar(c, malo)\nexcept Exception:\n    pass\nassert c.execute('SELECT COUNT(*) FROM pacientes').fetchone() == (0,), 'quedaron filas a medias'\nassert c.execute('SELECT COUNT(*) FROM watermark').fetchone() == (0,), 'el watermark avanzó aunque falló'"
       ]
      ],
      "pistas": [
       "`with conn:` abre una transacción que hace commit al salir o rollback si hay excepción.",
       "Investiga el *upsert* de SQLite (`ON CONFLICT ... DO UPDATE`, [docs](https://www.sqlite.org/lang_upsert.html)) y `executemany` para enviar todas las filas de una vez.",
       "Las fechas en formato `YYYY-MM-DD` se pueden comparar como texto.",
       "Ojo: `int` de NumPy no siempre se guarda bien en sqlite3; convierte las filas a tipos de Python (`.tolist()` lo hace)."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "ing-orquestacion",
    "titulo": "Orquestación: DAGs, dependencias y reintentos (Airflow)",
    "nivel": "avanzado",
    "repos": [
     "Music-Analytics-ETL-Platform",
     "ODS3_SUICIDIO_Y_CONSUMO"
    ],
    "concepto": "\n## ¿Qué hace un orquestador?\nAirflow (lo usaste en Music y ODS3) programa y monitorea flujos como un **DAG** (*Directed Acyclic Graph*): nodos = tareas, flechas = dependencias. \"Acíclico\" = no puede haber ciclos (A→B→A).\n\n## Conceptos clave\n- **Task / Operator**: unidad de trabajo (`PythonOperator`, `@task`, `BashOperator`, sensores).\n- **Dependencias**: `extraer >> transformar >> cargar`.\n- **Schedule** y **data interval**: cada ejecución procesa un intervalo (`{{ ds }}`), lo que permite **backfill** (reprocesar días pasados).\n- **Retries** con `retry_delay` y backoff exponencial.\n- **Estados**: `success`, `failed`, `upstream_failed`, `skipped`, `up_for_retry`.\n- **Trigger rules**: por defecto `all_success`; también `all_done`, `one_failed`…\n- **XCom**: pasar valores pequeños entre tareas (no DataFrames grandes: para eso, archivos/tablas).\n- **Idempotencia**: imprescindible porque Airflow reintenta.\n\n## Por dentro\nPara decidir el orden, el scheduler hace un **orden topológico** del grafo (algoritmo de Kahn o DFS). Si detecta un ciclo, el DAG es inválido. Eso es lo que vas a implementar.\n",
    "ejemplo": "\n# Así se ve un DAG moderno de Airflow (TaskFlow API). No corre aquí:\n# es para que relaciones los conceptos con tu proyecto de Music Analytics.\nfrom datetime import datetime, timedelta\nfrom airflow.decorators import dag, task\n\n@dag(schedule=\"@daily\", start_date=datetime(2024, 1, 1), catchup=False,\n     default_args={\"retries\": 3, \"retry_delay\": timedelta(minutes=5),\n                   \"retry_exponential_backoff\": True})\ndef music_etl():\n\n    @task\n    def extraer_spotify(ds=None) -> str:\n        ruta = f\"/datos/raw/spotify/{ds}.csv\"\n        ...                       # descargar el intervalo del día ds\n        return ruta               # va por XCom (solo la ruta, no los datos)\n\n    @task\n    def extraer_grammys(ds=None) -> str: ...\n\n    @task\n    def transformar(ruta_s: str, ruta_g: str) -> str: ...\n\n    @task\n    def cargar(ruta: str):        # upsert idempotente a MySQL\n        ...\n\n    cargar(transformar(extraer_spotify(), extraer_grammys()))\n\nmusic_etl()\n",
    "ejemploTipo": "texto",
    "recursos": [
     [
      "Airflow: Core Concepts — DAGs",
      "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
     ],
     [
      "Airflow: TaskFlow API",
      "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/taskflow.html"
     ],
     [
      "Airflow: Best Practices",
      "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
     ],
     [
      "graphlib.TopologicalSorter (stdlib, para comparar)",
      "https://docs.python.org/es/3/library/graphlib.html"
     ],
     [
      "Algoritmo de Kahn (orden topológico)",
      "https://en.wikipedia.org/wiki/Topological_sorting#Kahn's_algorithm"
     ]
    ],
    "ejercicios": [
     {
      "id": "ing-orq-1",
      "titulo": "Orden de ejecución de un DAG",
      "enunciado": "\nEscribe `orden_ejecucion(dependencias)` donde `dependencias` es un dict `{tarea: [tareas de las que depende]}` (las tareas que solo aparecen como dependencia también existen).\n\nDevuelve una **lista de \"olas\"**: cada ola es una lista **ordenada alfabéticamente** de tareas que pueden correr en paralelo porque todas sus dependencias ya corrieron en olas anteriores.\n\nSi hay un ciclo, lanza `ValueError` con un mensaje que contenga la palabra `\"ciclo\"`.\n\n```python\norden_ejecucion({\n    \"cargar\": [\"transformar\"],\n    \"transformar\": [\"extraer_spotify\", \"extraer_grammys\"],\n    \"reporte\": [\"cargar\"],\n})\n-> [[\"extraer_grammys\", \"extraer_spotify\"], [\"transformar\"], [\"cargar\"], [\"reporte\"]]\n```\n\n*No uses `graphlib`: impleméntalo tú (algoritmo de Kahn).*\n",
      "inicial": "def orden_ejecucion(dependencias):\n    pass\n",
      "pruebas": [
       [
        "Ejemplo del enunciado",
        "r = orden_ejecucion({'cargar': ['transformar'], 'transformar': ['extraer_spotify', 'extraer_grammys'], 'reporte': ['cargar']})\nassert r == [['extraer_grammys', 'extraer_spotify'], ['transformar'], ['cargar'], ['reporte']], r"
       ],
       [
        "Ramas en paralelo",
        "r = orden_ejecucion({'b': ['a'], 'c': ['a'], 'd': ['b', 'c'], 'e': []})\nassert r == [['a', 'e'], ['b', 'c'], ['d']], r"
       ],
       [
        "Ciclo",
        "try:\n    orden_ejecucion({'a': ['b'], 'b': ['c'], 'c': ['a']}); raise AssertionError('debía lanzar ValueError')\nexcept ValueError as e:\n    assert 'ciclo' in str(e).lower(), str(e)"
       ],
       [
        "Ciclo parcial",
        "try:\n    orden_ejecucion({'x': [], 'a': ['x', 'b'], 'b': ['a']}); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ],
       [
        "DAG vacío",
        "assert orden_ejecucion({}) == []"
       ]
      ],
      "pistas": [
       "Calcula el **grado de entrada** de cada tarea (cuántas dependencias pendientes tiene) y, al revés, quiénes dependen de cada tarea.",
       "La primera ola son las tareas con grado 0. Al 'ejecutar' una ola, resta 1 al grado de las tareas que dependían de ella.",
       "Si quedan tareas pero ninguna tiene grado 0, hay un ciclo."
      ]
     },
     {
      "id": "ing-orq-2",
      "titulo": "Simulador de ejecución con reintentos",
      "enunciado": "\nEscribe `ejecutar_dag(tareas, dependencias, reintentos=2)`:\n\n- `tareas`: dict `{nombre: función_sin_argumentos}`.\n- `dependencias`: dict como en el ejercicio anterior.\n- Ejecuta las tareas respetando el orden (puedes copiar tu `orden_ejecucion`; dentro de una ola, en orden alfabético).\n- Si una función lanza una excepción, se **reintenta** hasta `reintentos` veces adicionales. Si se agotan, su estado es `\"failed\"`.\n- Una tarea cuya alguna dependencia no terminó en `\"success\"` **no se ejecuta** y queda en `\"upstream_failed\"`.\n- Devuelve `(estados, intentos)`: dos dicts `{nombre: estado}` y `{nombre: número de veces que se llamó la función}` (0 si no se ejecutó).\n",
      "inicial": "def ejecutar_dag(tareas, dependencias, reintentos=2):\n    pass\n",
      "pruebas": [
       [
        "Todo bien",
        "log = []\nt = {k: (lambda k=k: log.append(k)) for k in ['a', 'b', 'c']}\ne, n = ejecutar_dag(t, {'b': ['a'], 'c': ['b']})\nassert e == {'a': 'success', 'b': 'success', 'c': 'success'} and log == ['a', 'b', 'c'], (e, log)"
       ],
       [
        "Falla transitoria se recupera",
        "c = {'n': 0}\ndef inestable():\n    c['n'] += 1\n    if c['n'] < 3:\n        raise ConnectionError\ne, n = ejecutar_dag({'x': inestable, 'y': lambda: None}, {'y': ['x']}, reintentos=2)\nassert e == {'x': 'success', 'y': 'success'} and n == {'x': 3, 'y': 1}, (e, n)"
       ],
       [
        "Falla definitiva propaga upstream_failed",
        "def malo():\n    raise RuntimeError('caído')\nt = {'extraer': malo, 'transformar': lambda: None, 'cargar': lambda: None, 'otro': lambda: None}\ne, n = ejecutar_dag(t, {'transformar': ['extraer'], 'cargar': ['transformar']}, reintentos=1)\nassert e == {'extraer': 'failed', 'transformar': 'upstream_failed', 'cargar': 'upstream_failed', 'otro': 'success'}, e\nassert n == {'extraer': 2, 'transformar': 0, 'cargar': 0, 'otro': 1}, n"
       ]
      ],
      "pistas": [
       "Recorre las olas; para cada tarea revisa primero si todas sus dependencias están en `success`.",
       "El bucle de reintentos es el mismo patrón del decorador `reintentar` de la lección de Python avanzado."
      ]
     }
    ]
   },
   {
    "id": "ing-streaming",
    "titulo": "Streaming: particiones, offsets y ventanas (Kafka)",
    "nivel": "avanzado",
    "repos": [
     "Real-Time-Happiness-Prediction-Pipeline",
     "ODS3_SUICIDIO_Y_CONSUMO"
    ],
    "concepto": "\n## Kafka en una página\n- **Tópico**: log de eventos *append-only*, dividido en **particiones**.\n- **Partición**: secuencia ordenada; cada mensaje tiene un **offset** (posición). El orden solo se garantiza **dentro** de una partición.\n- **Clave**: los mensajes con la misma clave van a la misma partición (`hash(clave) % n_particiones`) → mismo orden para la misma entidad.\n- **Consumer group**: las particiones se reparten entre los consumidores del grupo; cada grupo lleva sus propios offsets.\n- **Commit de offset**: el consumidor guarda \"hasta dónde procesé\". Si se cae y vuelve, sigue desde el último commit.\n\n## Garantías\n- *At-most-once*: commit antes de procesar (puede perder).\n- *At-least-once*: procesar y luego commit (puede **duplicar** si se cae entre medio) → el procesamiento debe ser **idempotente** o **deduplicar** por id.\n- *Exactly-once*: transacciones de Kafka + sumidero transaccional.\n\n## Ventanas de tiempo\n- **Tumbling**: bloques fijos sin solapamiento (cada 1 min).\n- **Hopping/sliding**: con solapamiento.\n- **Tiempo de evento vs tiempo de procesamiento**: los eventos pueden llegar tarde; un **watermark** define cuánto esperar antes de cerrar una ventana.\n\nEn tu proyecto Happiness, el productor enviaba filas a un tópico y el consumidor predecía con el modelo y guardaba en MySQL: un pipeline *at-least-once* clásico.\n",
    "ejemplo": "\n# Simulación en memoria de un tópico con particiones (sin Kafka real)\nimport zlib\nfrom collections import defaultdict\n\nN = 3\ntopico = defaultdict(list)          # partición -> lista de mensajes\n\ndef producir(clave, valor):\n    p = zlib.crc32(clave.encode()) % N      # hash estable (hash() de Python cambia entre ejecuciones)\n    topico[p].append((clave, valor))\n    return p, len(topico[p]) - 1            # partición y offset\n\nfor pais, score in [(\"CO\", 6.0), (\"MX\", 6.3), (\"CO\", 6.1), (\"AR\", 5.9), (\"CO\", 6.2)]:\n    print(pais, \"->\", producir(pais, score))\n\nfor p in sorted(topico):\n    print(f\"partición {p}:\", topico[p])\n",
    "recursos": [
     [
      "Apache Kafka: Introduction",
      "https://kafka.apache.org/intro"
     ],
     [
      "Paper: Kafka: a Distributed Messaging System for Log Processing (Kreps et al., 2011)",
      "https://notes.stephenholiday.com/Kafka.pdf"
     ],
     [
      "The Log: What every software engineer should know (Jay Kreps)",
      "https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying"
     ],
     [
      "Streaming 101 (Tyler Akidau, O'Reilly)",
      "https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/"
     ],
     [
      "kafka-python: KafkaConsumer",
      "https://kafka-python.readthedocs.io/en/master/apidoc/KafkaConsumer.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "ing-str-1",
      "titulo": "Consumidor at-least-once con deduplicación",
      "enunciado": "\nImplementa la clase `Consumidor(topico)`, donde `topico` es una lista de mensajes (dicts con `id` y `valor`) que representa **una partición**:\n\n- `poll(max_mensajes)`: devuelve la lista de los siguientes mensajes **desde el último offset confirmado + lo ya entregado en este poll pendiente** (ver abajo) y los marca como \"entregados pero no confirmados\".\n- `commit()`: confirma todo lo entregado hasta ahora.\n- `reiniciar()`: simula una caída: olvida lo entregado no confirmado (el siguiente `poll` vuelve a empezar desde el último commit).\n- Propiedad `offset_confirmado`: el offset siguiente al último mensaje confirmado (empieza en 0).\n\nAdemás escribe `procesar(consumidor, sumidero, lote=2, caer_en=None)`:\n- repite `poll(lote)` hasta que no haya más mensajes; por cada mensaje agrega `valor` al dict `sumidero` con clave `id` **solo si ese `id` no estaba ya** (deduplicación), y luego hace `commit()`;\n- si `caer_en` es un número `k`, la **primera vez** que se hayan procesado `k` mensajes en total (antes del commit de ese lote), llama a `consumidor.reiniciar()` en lugar de hacer commit y continúa.\n- devuelve cuántos mensajes se entregaron en total (contando repetidos).\n",
      "preparacion": "TOPICO = [{'id': f'm{i}', 'valor': i * 10} for i in range(5)]\n",
      "inicial": "class Consumidor:\n    def __init__(self, topico):\n        pass\n\n\ndef procesar(consumidor, sumidero, lote=2, caer_en=None):\n    pass\n",
      "pruebas": [
       [
        "poll y commit",
        "c = Consumidor(TOPICO)\nassert [m['id'] for m in c.poll(2)] == ['m0', 'm1']\nassert [m['id'] for m in c.poll(2)] == ['m2', 'm3']\nassert c.offset_confirmado == 0\nc.commit()\nassert c.offset_confirmado == 4"
       ],
       [
        "reiniciar vuelve al último commit",
        "c = Consumidor(TOPICO)\nc.poll(2); c.commit(); c.poll(2); c.reiniciar()\nassert [m['id'] for m in c.poll(3)] == ['m2', 'm3', 'm4']"
       ],
       [
        "poll al final devuelve vacío",
        "c = Consumidor(TOPICO)\nc.poll(10); c.commit()\nassert c.poll(2) == []"
       ],
       [
        "procesar sin caídas",
        "s = {}\nn = procesar(Consumidor(TOPICO), s, lote=2)\nassert n == 5 and s == {f'm{i}': i * 10 for i in range(5)}, (n, s)"
       ],
       [
        "procesar con caída: duplica entrega pero no datos",
        "s = {}\nn = procesar(Consumidor(TOPICO), s, lote=2, caer_en=4)\nassert n == 7, f'entregados {n}'\nassert s == {f'm{i}': i * 10 for i in range(5)}, s"
       ]
      ],
      "pistas": [
       "Guarda dos posiciones: `_confirmado` (último commit) y `_entregado` (hasta dónde entregaste en polls sin confirmar).",
       "`poll` toma un slice desde `_entregado` y lo avanza; `commit` iguala `_confirmado` a `_entregado`; `reiniciar` hace lo contrario.",
       "En `procesar`, lleva un contador total y una bandera para caer solo la primera vez."
      ]
     },
     {
      "id": "ing-str-2",
      "titulo": "Ventanas tumbling con eventos tardíos",
      "enunciado": "\nRecibes eventos `(timestamp_segundos, pais, score)` **en orden de llegada** (no necesariamente en orden de tiempo).\n\nEscribe `ventanas(eventos, tamano=60, tolerancia=30)` que agrupe en ventanas **tumbling** de `tamano` segundos según el **tiempo del evento**: la ventana de un evento empieza en `ts - ts % tamano`.\n\nLleva un **watermark** = (máximo timestamp visto hasta ahora) − `tolerancia`. Cuando llega un evento cuya ventana **ya cerró** (es decir, `inicio_ventana + tamano <= watermark` calculado **antes** de procesar ese evento), se **descarta** como tardío.\n\nDevuelve `(resultado, tardios)`:\n- `resultado`: dict `{(inicio_ventana, pais): promedio_score redondeado a 2}`,\n- `tardios`: lista de los eventos descartados (tuplas originales) en orden de llegada.\n",
      "preparacion": "EVENTOS = [\n    (5, 'CO', 6.0), (20, 'MX', 6.4), (61, 'CO', 6.2), (40, 'CO', 5.8),\n    (130, 'MX', 6.6), (50, 'CO', 9.9), (125, 'CO', 6.1), (95, 'MX', 6.0),\n]\n",
      "inicial": "def ventanas(eventos, tamano=60, tolerancia=30):\n    pass\n",
      "pruebas": [
       [
        "Resultado por ventana",
        "r, t = ventanas(EVENTOS)\nassert r == {(0, 'CO'): 5.9, (0, 'MX'): 6.4, (60, 'CO'): 6.2, (120, 'MX'): 6.6, (120, 'CO'): 6.1, (60, 'MX'): 6.0}, r"
       ],
       [
        "Eventos tardíos",
        "r, t = ventanas(EVENTOS)\nassert t == [(50, 'CO', 9.9)], t"
       ],
       [
        "Sin tolerancia se descartan más",
        "r, t = ventanas(EVENTOS, tolerancia=0)\nassert t == [(40, 'CO', 5.8), (50, 'CO', 9.9), (95, 'MX', 6.0)], t"
       ],
       [
        "Lista vacía",
        "assert ventanas([]) == ({}, [])"
       ]
      ],
      "pistas": [
       "Recorre los eventos en orden de llegada y actualiza el máximo timestamp **después** de decidir si el evento es tardío.",
       "Para el promedio, acumula suma y conteo por clave `(inicio, pais)` y al final divide."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "bigdata",
  "titulo": "Big Data",
  "icono": "🐘",
  "lecciones": [
   {
    "id": "bd-mapreduce",
    "titulo": "MapReduce: pensar en map, shuffle y reduce",
    "nivel": "intermedio",
    "repos": [
     "Vehicle-Marketplace-Platform"
    ],
    "concepto": "\n## El modelo\nCuando los datos no caben en una máquina, se divide el trabajo en tres fases que se pueden paralelizar en un clúster:\n\n1. **Map**: cada registro → cero o más pares `(clave, valor)`. Corre en paralelo sobre bloques del archivo.\n2. **Shuffle** (y sort): el sistema agrupa todos los valores de la misma clave y los envía al mismo nodo. Es la fase **cara** (viaja por la red).\n3. **Reduce**: para cada clave, combina su lista de valores en un resultado.\n\nUn **combiner** es un mini-reduce local después del map que reduce lo que viaja en el shuffle (solo sirve si la operación es asociativa y conmutativa, como la suma).\n\n## Por qué importa hoy\nHadoop MapReduce casi no se escribe a mano, pero **Spark**, **Flink**, **Beam** y hasta `GROUP BY` en un warehouse distribuido siguen esta lógica. Entender el shuffle explica por qué un `groupBy` o un `join` en Spark es lento y por qué importa particionar bien.\n\n## Funcional\n`map`, `filter` y `reduce` (de `functools`) son las mismas ideas en Python puro; en Java son los **Streams** (`map`, `filter`, `collect(groupingBy(...))`).\n",
    "ejemplo": "\nfrom functools import reduce\nfrom itertools import groupby\n\nlineas = [\"cali buga\", \"buga palmira buga\"]\npares = [(palabra, 1) for linea in lineas for palabra in linea.split()]   # map\npares.sort(key=lambda p: p[0])                                             # shuffle/sort\nfor clave, grupo in groupby(pares, key=lambda p: p[0]):                    # reduce\n    print(clave, reduce(lambda a, b: a + b, (v for _, v in grupo)))\n",
    "recursos": [
     [
      "Paper: MapReduce: Simplified Data Processing on Large Clusters (Dean & Ghemawat, 2004)",
      "https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/"
     ],
     [
      "Hadoop MapReduce Tutorial (WordCount)",
      "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
     ],
     [
      "Mining of Massive Datasets, cap. 2 (Stanford, libro libre)",
      "http://www.mmds.org/"
     ],
     [
      "functools.reduce (docs)",
      "https://docs.python.org/es/3/library/functools.html#functools.reduce"
     ]
    ],
    "ejercicios": [
     {
      "id": "bd-mr-1",
      "titulo": "Motor MapReduce en miniatura",
      "enunciado": "\nEscribe `mapreduce(registros, mapper, reducer, combiner=None)`:\n\n- `mapper(registro)` devuelve un **iterable** de pares `(clave, valor)`.\n- `combiner(clave, valores)` (opcional) se aplica **por registro** a la salida de su mapper agrupada por clave, y devuelve un único valor (simula el combiner local).\n- Shuffle: agrupa todos los valores por clave.\n- `reducer(clave, valores)` devuelve el resultado final de esa clave.\n- Devuelve un **dict** `{clave: resultado}` con las claves **ordenadas**.\n\nLuego úsalo para escribir `conteo_palabras(lineas)` (palabras en minúscula) y `promedio_por_ciudad(ventas)` donde `ventas` son tuplas `(ciudad, monto)` y el resultado es el monto promedio redondeado a 2. Para el promedio, piensa qué valor debe emitir el mapper para que funcione **también con combiner**.\n",
      "inicial": "def mapreduce(registros, mapper, reducer, combiner=None):\n    pass\n\n\ndef conteo_palabras(lineas):\n    pass\n\n\ndef promedio_por_ciudad(ventas):\n    pass\n",
      "pruebas": [
       [
        "Motor con suma",
        "r = mapreduce(['a b a', 'b c'], lambda l: [(w, 1) for w in l.split()], lambda k, vs: sum(vs))\nassert r == {'a': 2, 'b': 2, 'c': 1} and list(r) == ['a', 'b', 'c'], r"
       ],
       [
        "El combiner se aplica por registro",
        "llamadas = []\ndef comb(k, vs):\n    llamadas.append((k, list(vs)))\n    return sum(vs)\nr = mapreduce(['x x x', 'x y'], lambda l: [(w, 1) for w in l.split()], lambda k, vs: sum(vs), comb)\nassert r == {'x': 4, 'y': 1} and ('x', [1, 1, 1]) in llamadas, (r, llamadas)"
       ],
       [
        "conteo_palabras",
        "assert conteo_palabras(['Cali Buga', 'buga PALMIRA buga']) == {'buga': 3, 'cali': 1, 'palmira': 1}"
       ],
       [
        "promedio_por_ciudad",
        "r = promedio_por_ciudad([('Cali', 10), ('Buga', 5), ('Cali', 20), ('Cali', 30)])\nassert r == {'Buga': 5.0, 'Cali': 20.0}, r"
       ]
      ],
      "pistas": [
       "El shuffle es un `defaultdict(list)` que junta los valores de cada clave.",
       "Para aplicar el combiner por registro, agrupa primero la salida de ese mapper (otro `defaultdict` pequeño).",
       "El promedio no es asociativo, pero (suma, conteo) sí: emite pares `(monto, 1)` y suma componente a componente."
      ]
     }
    ]
   },
   {
    "id": "bd-java",
    "titulo": "Java para Big Data: Streams y MapReduce",
    "nivel": "intermedio",
    "repos": [
     "Vehicle-Marketplace-Platform",
     "ProyectoAlmacenamiento",
     "DocTicMongoDB"
    ],
    "java": true,
    "concepto": "\n## ¿Por qué Java en datos?\nHadoop, Kafka, Flink y buena parte de Spark (Scala, sobre la JVM) están escritos en lenguajes de la JVM. Leer y escribir Java te permite crear UDFs, conectores, entender trazas de errores y trabajar en equipos que usan Spark/Flink en Java.\n\n## Lo esencial para datos\n- **Tipos y colecciones**: `List<T>`, `Map<K, V>`, `Set<T>`; genéricos; `record` (Java 16+) para datos inmutables, como una `dataclass(frozen=True)`.\n- **Lambdas**: `x -> x * 2`, referencias a métodos `String::toLowerCase`.\n- **Streams API**: `lista.stream().filter(...).map(...).collect(...)`.\n  - `Collectors.groupingBy(clave, Collectors.summingDouble(...))` = un `groupby().sum()`.\n  - `flatMap` = un map que devuelve varios elementos (el mapper de WordCount).\n  - `reduce`, `sorted(Comparator.comparing(...).reversed())`, `limit`.\n  - `parallelStream()` divide el trabajo en hilos (MapReduce en una sola máquina).\n- **Optional** para valores que pueden no existir.\n\n## Cómo practicar aquí\nEl repo tiene un proyecto Maven en `java/` con clases que debes completar y pruebas **JUnit 5**. Cada vez que haces *push*, **GitHub Actions** corre `mvn test` y te dice qué pruebas pasan.\n",
    "ejemplo": "\n// Ejemplo (Java): ventas por ciudad con Streams. No corre en el navegador.\nimport java.util.*;\nimport java.util.stream.*;\n\nrecord Venta(String ciudad, String producto, double monto) {}\n\npublic class Ejemplo {\n    public static void main(String[] args) {\n        List<Venta> ventas = List.of(\n            new Venta(\"Cali\", \"agua\", 25.0),\n            new Venta(\"Buga\", \"arroz\", 16.0),\n            new Venta(\"Cali\", \"manta\", 40.0));\n\n        Map<String, Double> porCiudad = ventas.stream()\n            .collect(Collectors.groupingBy(Venta::ciudad, TreeMap::new,\n                                           Collectors.summingDouble(Venta::monto)));\n        System.out.println(porCiudad);          // {Buga=16.0, Cali=65.0}\n\n        List<String> palabras = Stream.of(\"hola mundo\", \"hola datos\")\n            .flatMap(l -> Arrays.stream(l.split(\" \")))\n            .distinct().sorted().toList();\n        System.out.println(palabras);           // [datos, hola, mundo]\n    }\n}\n",
    "ejemploTipo": "texto",
    "ejemploLenguaje": "text/x-java",
    "recursos": [
     [
      "Oracle: Aggregate Operations (Streams) tutorial",
      "https://docs.oracle.com/javase/tutorial/collections/streams/index.html"
     ],
     [
      "Java 21 API: java.util.stream.Collectors",
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html"
     ],
     [
      "Dev.java: Records",
      "https://dev.java/learn/records/"
     ],
     [
      "JUnit 5 User Guide",
      "https://junit.org/junit5/docs/current/user-guide/"
     ],
     [
      "Maven in 5 Minutes",
      "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html"
     ],
     [
      "Spark: RDD Programming Guide (con ejemplos en Java)",
      "https://spark.apache.org/docs/latest/rdd-programming-guide.html"
     ]
    ],
    "practicaTexto": "\n### Ejercicios en `java/src/main/java/estudio/bigdata/`\n1. **`Ventas.java`**: totales por ciudad, top-N productos y ticket promedio con Streams.\n2. **`WordCount.java`**: implementa `map`, `shuffle` y `reduce` por separado y luego `contar` en paralelo.\n3. **`Sesiones.java`**: agrupa eventos de usuarios en sesiones por inactividad (una tarea clásica de logs).\n\nLas pruebas están en `java/src/test/java/estudio/bigdata/`. Léelas: son la especificación.\n"
   },
   {
    "id": "bd-spark",
    "titulo": "Apache Spark con PySpark",
    "nivel": "avanzado",
    "repos": [
     "Vehicle-Marketplace-Platform",
     "Music-Analytics-ETL-Platform"
    ],
    "notebook": "notebooks/datos/06_pyspark.ipynb",
    "concepto": "\n## Spark en una página\nMotor de procesamiento distribuido en memoria (lo usaste en Vehicle-Marketplace para la analítica).\n- **Driver** (tu programa) + **executors** (trabajadores en el clúster).\n- **DataFrame**: tabla distribuida en **particiones**.\n- **Transformaciones** (`select`, `filter`, `withColumn`, `groupBy`, `join`) son **perezosas**: solo construyen un plan.\n- **Acciones** (`show`, `count`, `collect`, `write`) disparan la ejecución.\n- **Catalyst** optimiza el plan (`df.explain()`), por eso conviene usar funciones de `pyspark.sql.functions` y no UDFs de Python.\n\n## Transformaciones estrechas vs anchas\n- Estrechas (`filter`, `withColumn`): cada partición se procesa sola.\n- Anchas (`groupBy`, `join`, `distinct`, `orderBy`): requieren **shuffle** → nueva *stage*. Es el shuffle de MapReduce.\n\n## Buenas prácticas\n- Filtra y selecciona columnas **pronto** (*predicate/projection pushdown*).\n- `broadcast(dim_pequena)` en joins con tablas pequeñas evita el shuffle.\n- Formato **Parquet** particionado por fecha.\n- `cache()` solo si reutilizas un DataFrame varias veces.\n- Funciones de ventana: `Window.partitionBy(...).orderBy(...)`, igual que en SQL.\n",
    "ejemplo": "\n# PySpark (corre en el notebook, no en el navegador)\nfrom pyspark.sql import SparkSession, functions as F, Window\n\nspark = SparkSession.builder.appName(\"estudio\").getOrCreate()\ndf = spark.createDataFrame(\n    [(\"Cali\", \"agua\", 10, 2.5), (\"Buga\", \"arroz\", 5, 3.2), (\"Cali\", \"manta\", 1, 40.0)],\n    [\"ciudad\", \"producto\", \"cantidad\", \"precio\"])\n\n(df.withColumn(\"monto\", F.col(\"cantidad\") * F.col(\"precio\"))\n   .groupBy(\"ciudad\")\n   .agg(F.sum(\"monto\").alias(\"total\"), F.count(\"*\").alias(\"n\"))\n   .orderBy(F.desc(\"total\"))\n   .show())\n\nw = Window.partitionBy(\"ciudad\").orderBy(F.desc(\"cantidad\"))\ndf.withColumn(\"rank\", F.row_number().over(w)).filter(\"rank = 1\").explain()\n",
    "ejemploTipo": "texto",
    "recursos": [
     [
      "PySpark: Quickstart DataFrame",
      "https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html"
     ],
     [
      "Spark SQL, DataFrames and Datasets Guide",
      "https://spark.apache.org/docs/latest/sql-programming-guide.html"
     ],
     [
      "pyspark.sql.functions (referencia)",
      "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/functions.html"
     ],
     [
      "Paper: Resilient Distributed Datasets (Zaharia et al., NSDI 2012)",
      "https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia"
     ],
     [
      "Paper: Spark SQL: Relational Data Processing in Spark (SIGMOD 2015)",
      "https://people.csail.mit.edu/matei/papers/2015/sigmod_spark_sql.pdf"
     ],
     [
      "Spark: Performance Tuning",
      "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
     ]
    ],
    "practicaTexto": "El notebook instala PySpark en Colab, crea un dataset de ventas sintético y te pide reproducir con Spark lo que ya hiciste con Pandas y SQL (agregaciones, joins con broadcast, ventanas), verificando los resultados contra Pandas."
   }
  ]
 },
 {
  "id": "estadistica",
  "titulo": "Estadística",
  "icono": "📐",
  "lecciones": [
   {
    "id": "est-descriptiva",
    "titulo": "Estadística descriptiva, outliers y correlación",
    "nivel": "basico",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "Estadistica",
     "Proyecto-1"
    ],
    "concepto": "\n## Tendencia central y dispersión\n- **Media** (sensible a extremos) vs **mediana** (robusta).\n- **Varianza / desviación estándar**: en NumPy `std` usa `ddof=0` (poblacional) por defecto; pandas usa `ddof=1` (muestral). ¡Fuente clásica de diferencias!\n- **Percentiles** y **rango intercuartílico** IQR = Q3 − Q1.\n\n## Forma\n- **Asimetría** (*skewness*): > 0 cola a la derecha (ingresos, tiempos de entrega).\n- **Curtosis**: colas pesadas.\n\n## Outliers\n- Regla de Tukey: fuera de `[Q1 − 1.5·IQR, Q3 + 1.5·IQR]` (la del boxplot).\n- z-score: `|z| > 3` (asume normalidad).\n- Un outlier no es necesariamente un error: investígalo antes de borrarlo.\n\n## Correlación\n- **Pearson**: relación **lineal**; sensible a outliers.\n- **Spearman**: Pearson sobre los **rangos**; capta relaciones monótonas no lineales.\n- Correlación ≠ causalidad.\n",
    "ejemplo": "\nimport numpy as np\nfrom scipy import stats\n\nrng = np.random.default_rng(0)\ntiempos = rng.lognormal(mean=3, sigma=0.5, size=500)     # tiempos de entrega (asimétricos)\n\nprint(f\"media={tiempos.mean():.1f}  mediana={np.median(tiempos):.1f}\")\nprint(f\"std pobl.={tiempos.std():.2f}  std muestral={tiempos.std(ddof=1):.2f}\")\nq1, q3 = np.percentile(tiempos, [25, 75])\nprint(f\"Q1={q1:.1f} Q3={q3:.1f} IQR={q3 - q1:.1f}  asimetría={stats.skew(tiempos):.2f}\")\n\nx = np.linspace(1, 10, 50)\ny = np.exp(x / 2)                       # monótona pero no lineal\nprint(\"pearson \", stats.pearsonr(x, y).statistic)\nprint(\"spearman\", stats.spearmanr(x, y).statistic)\n",
    "recursos": [
     [
      "scipy.stats (referencia)",
      "https://docs.scipy.org/doc/scipy/reference/stats.html"
     ],
     [
      "Think Stats, 2ª ed. (Allen Downey, libro libre)",
      "https://greenteapress.com/wp/think-stats-2e/"
     ],
     [
      "OpenIntro Statistics (libro libre)",
      "https://www.openintro.org/book/os/"
     ],
     [
      "Seeing Theory: probabilidad y estadística visual (Brown University)",
      "https://seeing-theory.brown.edu/"
     ]
    ],
    "ejercicios": [
     {
      "id": "est-des-1",
      "titulo": "Outliers con la regla de Tukey",
      "enunciado": "\nEscribe `outliers_iqr(x, k=1.5)` que reciba un array y devuelva un dict con:\n\n- `q1`, `q3`, `iqr` (float, percentiles con el método por defecto de NumPy),\n- `limites`: tupla `(inferior, superior)`,\n- `mascara`: array booleano `True` donde el valor es outlier,\n- `n`: cantidad de outliers (int).\n\nIgnora los `NaN` en el cálculo de los cuartiles, y un `NaN` nunca es outlier. Sin bucles.\n",
      "inicial": "import numpy as np\n\ndef outliers_iqr(x, k=1.5):\n    pass\n",
      "pruebas": [
       [
        "Caso simple",
        "r = outliers_iqr(np.array([1, 2, 3, 4, 5, 6, 7, 8, 100.0]))\nassert np.isclose(r['q1'], 3) and np.isclose(r['q3'], 7) and np.isclose(r['iqr'], 4), r\nassert r['limites'] == (-3.0, 13.0), r['limites']\nassert r['n'] == 1 and r['mascara'].tolist() == [False] * 8 + [True]"
       ],
       [
        "Con NaN",
        "r = outliers_iqr(np.array([1, 2, np.nan, 3, 4, 50.0]))\nassert r['mascara'].tolist() == [False, False, False, False, False, True] and r['n'] == 1, r"
       ],
       [
        "k personalizado",
        "r = outliers_iqr(np.array([1, 2, 3, 4, 5, 6, 7, 8, 14.0]), k=1)\nassert r['n'] == 1"
       ],
       [
        "Tipos",
        "r = outliers_iqr(np.arange(10.0))\nassert type(r['n']) is int and r['mascara'].dtype == bool"
       ]
      ],
      "pistas": [
       "`np.nanpercentile(x, [25, 75])` ignora los NaN.",
       "Las comparaciones con NaN siempre dan `False`, así que la máscara ya los excluye sola."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "est-des-2",
      "titulo": "Pearson y Spearman desde cero",
      "enunciado": "\nImplementa sin `scipy` ni `np.corrcoef`:\n\n1. `pearson(x, y)`: covarianza / (std_x · std_y), como `float`.\n2. `rangos(x)`: rango de cada valor (1 = el menor). Los **empates** reciben el **promedio** de sus rangos (`[10, 20, 20, 30]` → `[1, 2.5, 2.5, 4]`).\n3. `spearman(x, y)`: Pearson aplicado a los rangos.\n\nLas pruebas comparan contra `scipy.stats`.\n",
      "inicial": "import numpy as np\n\ndef pearson(x, y):\n    pass\n\n\ndef rangos(x):\n    pass\n\n\ndef spearman(x, y):\n    pass\n",
      "pruebas": [
       [
        "pearson",
        "from scipy import stats\nrng = np.random.default_rng(0)\nx = rng.normal(size=100); y = 2 * x + rng.normal(size=100)\nassert np.isclose(pearson(x, y), stats.pearsonr(x, y).statistic)"
       ],
       [
        "rangos sin empates",
        "assert list(rangos(np.array([30, 10, 20]))) == [3, 1, 2]"
       ],
       [
        "rangos con empates",
        "assert list(rangos(np.array([10, 20, 20, 30]))) == [1, 2.5, 2.5, 4], list(rangos(np.array([10, 20, 20, 30])))"
       ],
       [
        "spearman",
        "from scipy import stats\nrng = np.random.default_rng(1)\nx = rng.integers(0, 10, 60); y = x ** 2 + rng.integers(0, 5, 60)\nassert np.isclose(spearman(x, y), stats.spearmanr(x, y).statistic)"
       ]
      ],
      "pistas": [
       "Centra cada variable restándole su media; la covarianza es el promedio del producto de las versiones centradas.",
       "Para los rangos, piensa qué obtienes al aplicar `argsort` sobre el resultado de otro `argsort`. Para los empates, revisa los parámetros de `np.unique` que relacionan cada valor con su grupo.",
       "Otra idea para empates: para cada valor único, su rango promedio es (primera posición + última posición)/2 + 1 en el array ordenado; `np.searchsorted` ayuda."
      ]
     }
    ]
   },
   {
    "id": "est-inferencia",
    "titulo": "Inferencia: intervalos de confianza y pruebas de hipótesis",
    "nivel": "intermedio",
    "repos": [
     "Proyecto-1",
     "Statistical-Data-Analysis-with-Python"
    ],
    "concepto": "\n## Del dato a la población\nUna **muestra** estima un parámetro de la **población**. El **error estándar** de la media es `s / √n`.\n\n## Intervalo de confianza para la media\n`media ± t(α/2, n−1) · s/√n`. Con `scipy.stats.t.ppf` obtienes el valor crítico. Un IC del 95 % significa: si repitieras el muestreo muchas veces, ~95 % de los intervalos contendrían la media verdadera.\n\n## Pruebas de hipótesis\n1. H₀ (no hay efecto) vs H₁.\n2. Estadístico de prueba y **p-valor**: probabilidad de ver algo tan extremo **si H₀ fuera cierta**.\n3. Si p < α (p. ej. 0.05), se rechaza H₀.\n\n| Situación | Prueba |\n|---|---|\n| Comparar medias de 2 grupos independientes | t de Welch: `ttest_ind(a, b, equal_var=False)` |\n| Antes/después en los mismos sujetos | t pareada: `ttest_rel` |\n| No normal / ordinal | Mann-Whitney: `mannwhitneyu` |\n| Dos variables categóricas | χ² de independencia: `chi2_contingency` |\n| Más de 2 grupos | ANOVA: `f_oneway` |\n\n## Cuidado\n- p-valor ≠ probabilidad de que H₀ sea cierta.\n- Significativo ≠ importante: reporta también el **tamaño del efecto** (d de Cohen).\n- Muchas pruebas → falsos positivos (corrección de Bonferroni).\n",
    "ejemplo": "\nimport numpy as np\nfrom scipy import stats\n\nrng = np.random.default_rng(2)\ncontrol = rng.normal(30, 8, 120)        # minutos de entrega con la ruta actual\nnueva = rng.normal(27.5, 8, 110)        # con la ruta nueva\n\nr = stats.ttest_ind(nueva, control, equal_var=False)\nprint(f\"t={r.statistic:.2f}  p={r.pvalue:.4f}\")\n\nd = (nueva.mean() - control.mean()) / np.sqrt((nueva.var(ddof=1) + control.var(ddof=1)) / 2)\nprint(f\"d de Cohen = {d:.2f}\")\n\ntabla = np.array([[30, 70], [45, 55]])          # éxito/fracaso por grupo\nchi2, p, gl, esperado = stats.chi2_contingency(tabla)\nprint(f\"chi2={chi2:.2f} p={p:.4f} gl={gl}\")\n",
    "recursos": [
     [
      "scipy.stats: pruebas estadísticas",
      "https://docs.scipy.org/doc/scipy/reference/stats.html#statistical-tests"
     ],
     [
      "Statistical Inference via Data Science (ModernDive, libro libre)",
      "https://moderndive.com/"
     ],
     [
      "Declaración de la ASA sobre p-valores (2016)",
      "https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108"
     ],
     [
      "Khan Academy: intervalos de confianza",
      "https://es.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample"
     ]
    ],
    "ejercicios": [
     {
      "id": "est-inf-1",
      "titulo": "Intervalo de confianza para la media",
      "enunciado": "\nEscribe `ic_media(x, confianza=0.95)` que devuelva la tupla `(media, inferior, superior)` usando la distribución **t de Student** con `n − 1` grados de libertad y la desviación estándar **muestral**. Ignora los `NaN`. Todos como `float`.\n",
      "inicial": "import numpy as np\nfrom scipy import stats\n\ndef ic_media(x, confianza=0.95):\n    pass\n",
      "pruebas": [
       [
        "Coincide con scipy",
        "rng = np.random.default_rng(0)\nx = rng.normal(10, 2, 30)\nm, lo, hi = ic_media(x)\nelo, ehi = stats.t.interval(0.95, len(x) - 1, loc=x.mean(), scale=stats.sem(x))\nassert np.isclose(m, x.mean()) and np.isclose(lo, elo) and np.isclose(hi, ehi), (lo, hi, elo, ehi)"
       ],
       [
        "Confianza 99 % más ancho",
        "rng = np.random.default_rng(1)\nx = rng.normal(0, 1, 50)\n_, a, b = ic_media(x, 0.95); _, c, d = ic_media(x, 0.99)\nassert (d - c) > (b - a)"
       ],
       [
        "Ignora NaN",
        "m, lo, hi = ic_media(np.array([1.0, 2.0, 3.0, np.nan]))\nassert np.isclose(m, 2.0) and not np.isnan(lo)"
       ]
      ],
      "pistas": [
       "Quita los NaN con una máscara (`~np.isnan(x)`).",
       "El valor crítico sale de la inversa de la distribución t (`ppf`). Piensa qué cuantil corresponde a un intervalo de dos colas.",
       "Error estándar = desviación muestral (`ddof=1`) / raíz de n."
      ]
     },
     {
      "id": "est-inf-2",
      "titulo": "Analizar un experimento A/B",
      "enunciado": "\nEscribe `analizar_ab(a, b, alfa=0.05)` que compare dos grupos independientes (por ejemplo, tiempos de entrega con dos rutas) y devuelva un dict:\n\n- `diferencia`: media(b) − media(a),\n- `p_valor`: de la prueba **t de Welch** (varianzas distintas, dos colas),\n- `significativo`: `p_valor < alfa` (bool de Python),\n- `cohen_d`: (media(b) − media(a)) / desviación combinada, con desviación combinada = `sqrt((var_a + var_b) / 2)` usando varianzas muestrales,\n- `efecto`: `\"pequeño\"` si |d| < 0.5, `\"mediano\"` si |d| < 0.8, `\"grande\"` en otro caso.\n",
      "inicial": "import numpy as np\nfrom scipy import stats\n\ndef analizar_ab(a, b, alfa=0.05):\n    pass\n",
      "pruebas": [
       [
        "Diferencia clara",
        "rng = np.random.default_rng(3)\na = rng.normal(30, 5, 200); b = rng.normal(25, 5, 200)\nr = analizar_ab(a, b)\nassert r['significativo'] is True and r['efecto'] == 'grande' and r['diferencia'] < 0, r"
       ],
       [
        "p-valor de Welch",
        "rng = np.random.default_rng(4)\na = rng.normal(0, 1, 40); b = rng.normal(0.2, 3, 25)\nr = analizar_ab(a, b)\nassert np.isclose(r['p_valor'], stats.ttest_ind(b, a, equal_var=False).pvalue), r['p_valor']"
       ],
       [
        "Sin diferencia",
        "x = np.random.default_rng(5).normal(0, 1, 100)\nr = analizar_ab(x, np.random.default_rng(6).permutation(x) + 0.01)\nassert r['significativo'] is False and r['efecto'] == 'pequeño', r"
       ],
       [
        "cohen_d",
        "a = np.array([1.0, 2, 3, 4]); b = np.array([3.0, 4, 5, 6])\nr = analizar_ab(a, b)\nassert np.isclose(r['cohen_d'], 2 / np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2))"
       ]
      ],
      "pistas": [
       "`stats.ttest_ind(..., equal_var=False)` hace Welch. El orden de los argumentos no cambia el p-valor de dos colas.",
       "Convierte con `bool(...)` para no devolver un `np.bool_`."
      ]
     }
    ]
   },
   {
    "id": "est-remuestreo",
    "titulo": "Bootstrap y pruebas de permutación",
    "nivel": "avanzado",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "Estadistica"
    ],
    "concepto": "\n## Cuando las fórmulas no alcanzan\n¿Intervalo de confianza para la **mediana**? ¿Para un percentil 90? ¿Para la diferencia de dos medianas? Las fórmulas clásicas no existen o asumen normalidad. El **remuestreo** usa la computadora en su lugar.\n\n## Bootstrap (Efron, 1979)\n1. Remuestrea **con reemplazo** n datos de tu muestra.\n2. Calcula el estadístico.\n3. Repite B veces (1000–10 000).\n4. IC percentil: los percentiles 2.5 y 97.5 de los B estadísticos.\n\nVectorizado: `rng.choice(x, size=(B, n), replace=True)` genera las B muestras de una vez y `np.median(..., axis=1)` calcula todo sin bucles.\n\n## Prueba de permutación\nH₀: las etiquetas de grupo no importan. Entonces:\n1. Junta los dos grupos.\n2. Barájalos y vuelve a partir en tamaños originales.\n3. Calcula la diferencia de medias.\n4. p-valor = proporción de permutaciones con diferencia tan extrema como la observada.\n\nFunciona con cualquier estadístico y no asume normalidad. SciPy trae `stats.bootstrap` y `stats.permutation_test`, pero implementarlos te da la intuición.\n",
    "ejemplo": "\nimport numpy as np\n\nrng = np.random.default_rng(0)\ningresos = rng.lognormal(14, 0.6, 80)          # muy asimétricos\n\nB = 5000\nmuestras = rng.choice(ingresos, size=(B, ingresos.size), replace=True)\nmedianas = np.median(muestras, axis=1)\nlo, hi = np.percentile(medianas, [2.5, 97.5])\nprint(f\"mediana={np.median(ingresos):,.0f}  IC95%=[{lo:,.0f}, {hi:,.0f}]\")\n\n# Una permutación: barajar y partir\njuntos = np.arange(10)\nperm = rng.permutation(juntos)\nprint(perm[:4], perm[4:])\n",
    "recursos": [
     [
      "scipy.stats.bootstrap",
      "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"
     ],
     [
      "scipy.stats.permutation_test",
      "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html"
     ],
     [
      "Statistics for Hackers (Jake VanderPlas, charla PyCon)",
      "https://www.youtube.com/watch?v=Iq9DzN6mvYA"
     ],
     [
      "Paper: Bootstrap Methods: Another Look at the Jackknife (Efron, 1979)",
      "https://doi.org/10.1214/aos/1176344552"
     ]
    ],
    "ejercicios": [
     {
      "id": "est-rem-1",
      "titulo": "IC bootstrap vectorizado",
      "enunciado": "\nEscribe `ic_bootstrap(x, estadistico=np.median, B=5000, confianza=0.95, semilla=0)` que devuelva `(estimado, inferior, superior)`:\n\n- `estimado` = `estadistico(x)`,\n- genera **todas** las muestras de una vez con `np.random.default_rng(semilla).choice(x, size=(B, len(x)), replace=True)`,\n- aplica `estadistico` sobre cada fila (el estadístico recibe el parámetro `axis=1`),\n- IC por el método percentil.\n\nSin bucles de Python.\n",
      "inicial": "import numpy as np\n\ndef ic_bootstrap(x, estadistico=np.median, B=5000, confianza=0.95, semilla=0):\n    pass\n",
      "pruebas": [
       [
        "Reproducible y exacto",
        "rng = np.random.default_rng(9)\nx = rng.exponential(10, 60)\nm = np.random.default_rng(0).choice(x, size=(5000, 60), replace=True)\nest = np.median(m, axis=1)\nlo, hi = np.percentile(est, [2.5, 97.5])\nr = ic_bootstrap(x)\nassert np.isclose(r[0], np.median(x)) and np.isclose(r[1], lo) and np.isclose(r[2], hi), (r, lo, hi)"
       ],
       [
        "Otro estadístico",
        "x = np.arange(100.0)\ne, lo, hi = ic_bootstrap(x, np.mean, B=2000)\nassert lo < 49.5 < hi and np.isclose(e, 49.5)"
       ],
       [
        "Rápido",
        "import time\nt = time.time(); ic_bootstrap(np.random.default_rng(0).normal(size=500), B=5000)\nassert time.time() - t < 2"
       ]
      ],
      "pistas": [
       "El intervalo percentil usa los percentiles de los estadísticos remuestreados. ¿Qué percentiles dejan la confianza pedida en el centro?",
       "El estadístico recibe el parámetro `axis`: aprovéchalo para calcular todas las réplicas sin bucle."
      ],
      "etiquetas": [
       "vector"
      ]
     },
     {
      "id": "est-rem-2",
      "titulo": "Prueba de permutación",
      "enunciado": "\nEscribe `prueba_permutacion(a, b, n_perm=10000, semilla=0)` que devuelva el p-valor de **dos colas** para la diferencia de medias `mean(b) − mean(a)`:\n\n1. `observada = mean(b) - mean(a)`.\n2. Junta `a` y `b` con `np.concatenate([a, b])`.\n3. Con `rng = np.random.default_rng(semilla)`, genera las permutaciones **vectorizadas**: `rng.permuted(np.tile(juntos, (n_perm, 1)), axis=1)`.\n4. Para cada permutación, las primeras `len(a)` posiciones son el grupo a y el resto el grupo b.\n5. p-valor = `(cantidad de |dif_perm| >= |observada| + 1) / (n_perm + 1)`.\n",
      "inicial": "import numpy as np\n\ndef prueba_permutacion(a, b, n_perm=10000, semilla=0):\n    pass\n",
      "pruebas": [
       [
        "Valor exacto (semilla 0, 10 000 permutaciones)",
        "a = np.array([12.0, 15, 11, 14, 13]); b = np.array([16.0, 18, 15, 17, 19, 16])\nassert np.isclose(prueba_permutacion(a, b), 0.0058994100589941), prueba_permutacion(a, b)"
       ],
       [
        "Sin diferencia -> p alto",
        "rng = np.random.default_rng(1)\nassert prueba_permutacion(rng.normal(size=30), rng.normal(size=30), 3000) > 0.05"
       ],
       [
        "Entre 0 y 1",
        "p = prueba_permutacion(np.array([1.0, 2]), np.array([100.0, 200]), 500)\nassert 0 < p <= 1"
       ]
      ],
      "pistas": [
       "Después de permutar tienes una matriz `(n_perm, n_a + n_b)`: corta columnas con slicing.",
       "`.mean(axis=1)` sobre cada bloque da las medias de todas las permutaciones a la vez."
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "sklearn",
  "titulo": "Scikit-learn",
  "icono": "🤖",
  "lecciones": [
   {
    "id": "skl-flujo",
    "titulo": "El flujo de ML: split, fit, predict y métricas de regresión",
    "nivel": "basico",
    "repos": [
     "Logistics-Delivery-Prediction-Platform",
     "Real-Time-Happiness-Prediction-Pipeline"
    ],
    "concepto": "\n## La API de scikit-learn\nTodo estimador sigue el mismo contrato:\n```python\nmodelo = Clase(**hiperparametros)\nmodelo.fit(X_train, y_train)          # aprende (atributos terminan en _: coef_, feature_importances_)\ny_pred = modelo.predict(X_test)\n```\nLos transformadores tienen `fit`, `transform` y `fit_transform`.\n\n## Dividir los datos\n`train_test_split(X, y, test_size=0.2, random_state=42)`. El conjunto de prueba se toca **una sola vez**, al final. Para clasificación desbalanceada usa `stratify=y`.\n\n## Línea base\nAntes de celebrar un R² compáralo con un modelo tonto: `DummyRegressor(strategy=\"mean\")`. Si tu modelo no le gana claramente, algo anda mal.\n\n## Métricas de regresión\n| Métrica | Interpretación |\n|---|---|\n| MAE | error promedio en unidades de y (minutos) |\n| RMSE | penaliza más los errores grandes |\n| R² | proporción de varianza explicada (1 = perfecto, 0 = igual a la media) |\n| MAPE | error porcentual (cuidado con y cercano a 0) |\n\nEn Logistics usaste MAE, RMSE y R² para el tiempo de entrega: es exactamente esto.\n",
    "ejemplo": "\nimport numpy as np\nfrom sklearn.datasets import make_regression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score\n\nX, y = make_regression(n_samples=300, n_features=4, noise=15, random_state=0)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)\n\nfor modelo in [DummyRegressor(), LinearRegression()]:\n    pred = modelo.fit(X_tr, y_tr).predict(X_te)\n    print(f\"{type(modelo).__name__:18} MAE={mean_absolute_error(y_te, pred):6.1f} \"\n          f\"RMSE={root_mean_squared_error(y_te, pred):6.1f} R2={r2_score(y_te, pred):.3f}\")\n\nprint(\"coeficientes:\", LinearRegression().fit(X_tr, y_tr).coef_.round(1))\n",
    "recursos": [
     [
      "Scikit-learn: Getting Started",
      "https://scikit-learn.org/stable/getting_started.html"
     ],
     [
      "Métricas de regresión (guía de usuario)",
      "https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics"
     ],
     [
      "Paper: Scikit-learn: Machine Learning in Python (JMLR, 2011)",
      "https://jmlr.org/papers/v12/pedregosa11a.html"
     ],
     [
      "Paper: API design for machine learning software (2013)",
      "https://arxiv.org/abs/1309.0238"
     ],
     [
      "Hands-On Machine Learning, 3ª ed. — notebooks (Aurélien Géron)",
      "https://github.com/ageron/handson-ml3"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-flu-1",
      "titulo": "Modelo vs línea base",
      "enunciado": "\nCon el DataFrame `entregas` (ya cargado; mira sus columnas con `print(entregas.head())`), escribe `evaluar(df)` que:\n\n1. use como `X` las columnas numéricas `distancia_km` y `hora` y como `y` la columna `minutos`,\n2. divida con `train_test_split(test_size=0.25, random_state=0)`,\n3. entrene un `DummyRegressor()` y un `LinearRegression()`,\n4. devuelva un dict `{\"dummy\": {...}, \"lineal\": {...}}` donde cada valor es un dict con `mae`, `rmse` y `r2` sobre el conjunto de **prueba** (floats).\n",
      "preparacion": "import numpy as np\nimport pandas as pd\n_rng = np.random.default_rng(42)\n_n = 600\nentregas = pd.DataFrame({\n    \"distancia_km\": _rng.uniform(0.5, 25, _n).round(2),\n    \"peso_kg\": _rng.gamma(2, 2, _n).round(2),\n    \"hora\": _rng.integers(6, 23, _n),\n    \"zona\": _rng.choice([\"norte\", \"sur\", \"oeste\", \"centro\"], _n),\n    \"vehiculo\": _rng.choice([\"moto\", \"carro\", \"bici\"], _n, p=[0.6, 0.3, 0.1]),\n})\n_vel = entregas.vehiculo.map({\"moto\": 28, \"carro\": 22, \"bici\": 14})\n_hora_pico = entregas.hora.isin([7, 8, 17, 18]).astype(int)\nentregas[\"minutos\"] = (60 * entregas.distancia_km / _vel + 4 * _hora_pico + 0.8 * entregas.peso_kg\n                       + entregas.zona.map({\"norte\": 0, \"sur\": 3, \"oeste\": 5, \"centro\": 1}) + _rng.normal(0, 3, _n)).round(1)\nentregas[\"tarde\"] = (entregas.minutos > 45).astype(int)\nentregas.loc[_rng.choice(_n, 30, replace=False), \"peso_kg\"] = np.nan\n",
      "inicial": "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score\n\ndef evaluar(df):\n    pass\n\n\nprint(evaluar(entregas))\n",
      "pruebas": [
       [
        "Estructura",
        "r = evaluar(entregas)\nassert set(r) == {'dummy', 'lineal'} and set(r['lineal']) == {'mae', 'rmse', 'r2'}, r"
       ],
       [
        "Valores del modelo lineal",
        "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nXtr, Xte, ytr, yte = train_test_split(entregas[['distancia_km', 'hora']], entregas['minutos'], test_size=0.25, random_state=0)\nmae = mean_absolute_error(yte, LinearRegression().fit(Xtr, ytr).predict(Xte))\nassert abs(evaluar(entregas)['lineal']['mae'] - mae) < 1e-9, (evaluar(entregas)['lineal']['mae'], mae)"
       ],
       [
        "El modelo le gana a la línea base",
        "r = evaluar(entregas)\nassert r['lineal']['mae'] < r['dummy']['mae'] and r['lineal']['r2'] > 0.5 and abs(r['dummy']['r2']) < 0.05, r"
       ],
       [
        "RMSE >= MAE",
        "r = evaluar(entregas)\nassert all(v['rmse'] >= v['mae'] for v in r.values())"
       ]
      ],
      "pistas": [
       "Selecciona X con doble corchete para que siga siendo un DataFrame.",
       "Si guardas los modelos en un diccionario, un solo bucle puede entrenar y evaluar los dos.",
       "Convierte a `float(...)` cada métrica."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "skl-clasificacion",
    "titulo": "Clasificación y sus métricas",
    "nivel": "intermedio",
    "repos": [
     "Logistics-Delivery-Prediction-Platform",
     "Statistical-Data-Analysis-with-Python"
    ],
    "concepto": "\n## Matriz de confusión (binaria)\n|  | predijo 0 | predijo 1 |\n|---|---|---|\n| **real 0** | TN | FP |\n| **real 1** | FN | TP |\n\n- **Precisión** = TP / (TP + FP): de lo que marqué positivo, ¿cuánto acerté?\n- **Recall** (sensibilidad) = TP / (TP + FN): de los positivos reales, ¿cuántos encontré?\n- **F1** = media armónica de precisión y recall.\n- **Accuracy** engaña con clases desbalanceadas (en fraude, 99 % de accuracy prediciendo siempre \"no fraude\").\n\n## Probabilidades y umbral\n`predict_proba(X)[:, 1]` da la probabilidad de la clase positiva; `predict` usa umbral 0.5. Cambiar el umbral mueve el balance precisión/recall: para \"entrega tarde\" quizá prefieras recall alto.\n\n## Curvas\n- **ROC-AUC**: probabilidad de que un positivo aleatorio tenga mayor puntaje que un negativo aleatorio. Independiente del umbral.\n- **Precision-Recall / Average Precision**: mejor que ROC con clases muy desbalanceadas.\n\n## Desbalance\n`stratify=y` al dividir, `class_weight=\"balanced\"`, ajustar umbral, o técnicas de remuestreo (imbalanced-learn).\n",
    "ejemplo": "\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix, classification_report, roc_auc_score\n\nX, y = make_classification(n_samples=1000, weights=[0.85], random_state=1)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, random_state=1)\nmodelo = LogisticRegression(max_iter=1000).fit(X_tr, y_tr)\n\nproba = modelo.predict_proba(X_te)[:, 1]\nfor umbral in [0.5, 0.3]:\n    pred = (proba >= umbral).astype(int)\n    print(f\"umbral {umbral}:\\n{confusion_matrix(y_te, pred)}\")\nprint(classification_report(y_te, modelo.predict(X_te), digits=3))\nprint(\"ROC-AUC:\", round(roc_auc_score(y_te, proba), 3))\n",
    "recursos": [
     [
      "Métricas de clasificación (guía de usuario)",
      "https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics"
     ],
     [
      "Ajustar el umbral de decisión (TunedThresholdClassifierCV)",
      "https://scikit-learn.org/stable/modules/classification_threshold.html"
     ],
     [
      "Google ML Crash Course: Classification",
      "https://developers.google.com/machine-learning/crash-course/classification"
     ],
     [
      "Paper: The Relationship Between Precision-Recall and ROC Curves (Davis & Goadrich, 2006)",
      "https://www.biostat.wisc.edu/~page/rocpr.pdf"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-cla-1",
      "titulo": "Métricas desde la matriz de confusión",
      "enunciado": "\nImplementa **sin usar `sklearn.metrics`**:\n\n- `matriz_confusion(y_real, y_pred)`: array 2×2 `[[TN, FP], [FN, TP]]` (int) para etiquetas 0/1. Sin bucles.\n- `metricas(y_real, y_pred)`: dict con `accuracy`, `precision`, `recall`, `f1` (floats). Si un denominador es 0, esa métrica vale `0.0`.\n\nLas pruebas comparan contra sklearn.\n",
      "inicial": "import numpy as np\n\ndef matriz_confusion(y_real, y_pred):\n    pass\n\n\ndef metricas(y_real, y_pred):\n    pass\n",
      "pruebas": [
       [
        "Matriz de confusión",
        "from sklearn.metrics import confusion_matrix\nrng = np.random.default_rng(0)\nyr = rng.integers(0, 2, 200); yp = rng.integers(0, 2, 200)\nm = matriz_confusion(yr, yp)\nassert np.array_equal(m, confusion_matrix(yr, yp)), m"
       ],
       [
        "Métricas",
        "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\nrng = np.random.default_rng(1)\nyr = rng.integers(0, 2, 300); yp = np.where(rng.random(300) < 0.8, yr, 1 - yr)\nr = metricas(yr, yp)\nfor k, f in [('accuracy', accuracy_score), ('precision', precision_score), ('recall', recall_score), ('f1', f1_score)]:\n    assert np.isclose(r[k], f(yr, yp)), (k, r[k], f(yr, yp))"
       ],
       [
        "Sin positivos predichos",
        "r = metricas(np.array([1, 0, 1]), np.array([0, 0, 0]))\nassert r['precision'] == 0.0 and r['f1'] == 0.0 and r['recall'] == 0.0, r"
       ]
      ],
      "pistas": [
       "TP = cantidad de posiciones donde real es 1 **y** predicho es 1: suma de una máscara combinada.",
       "Otra forma sin bucles: cada par (real, predicho) puede codificarse como un único entero de 0 a 3. Investiga `np.bincount`."
      ]
     },
     {
      "id": "skl-cla-2",
      "titulo": "Elegir el umbral de decisión",
      "enunciado": "\nCon `entregas`, predice si una entrega llega `tarde` (columna 0/1).\n\nEscribe `mejor_umbral(df)` que:\n1. use `X = df[[\"distancia_km\", \"hora\"]]` y `y = df[\"tarde\"]`,\n2. divida con `train_test_split(test_size=0.3, random_state=0, stratify=y)`,\n3. entrene `LogisticRegression(max_iter=1000)`,\n4. pruebe los umbrales `np.arange(0.1, 0.91, 0.05)` sobre las probabilidades del conjunto de **prueba** y elija el que **maximiza F1** (en empate, el menor umbral),\n5. devuelva `(umbral, f1_con_ese_umbral, f1_con_0.5, auc)` como floats (umbral redondeado a 2 decimales).\n",
      "preparacion": "import numpy as np\nimport pandas as pd\n_rng = np.random.default_rng(42)\n_n = 600\nentregas = pd.DataFrame({\n    \"distancia_km\": _rng.uniform(0.5, 25, _n).round(2),\n    \"peso_kg\": _rng.gamma(2, 2, _n).round(2),\n    \"hora\": _rng.integers(6, 23, _n),\n    \"zona\": _rng.choice([\"norte\", \"sur\", \"oeste\", \"centro\"], _n),\n    \"vehiculo\": _rng.choice([\"moto\", \"carro\", \"bici\"], _n, p=[0.6, 0.3, 0.1]),\n})\n_vel = entregas.vehiculo.map({\"moto\": 28, \"carro\": 22, \"bici\": 14})\n_hora_pico = entregas.hora.isin([7, 8, 17, 18]).astype(int)\nentregas[\"minutos\"] = (60 * entregas.distancia_km / _vel + 4 * _hora_pico + 0.8 * entregas.peso_kg\n                       + entregas.zona.map({\"norte\": 0, \"sur\": 3, \"oeste\": 5, \"centro\": 1}) + _rng.normal(0, 3, _n)).round(1)\nentregas[\"tarde\"] = (entregas.minutos > 45).astype(int)\nentregas.loc[_rng.choice(_n, 30, replace=False), \"peso_kg\"] = np.nan\n",
      "inicial": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score, roc_auc_score\n\ndef mejor_umbral(df):\n    pass\n\n\nprint(mejor_umbral(entregas))\n",
      "pruebas": [
       [
        "Devuelve 4 valores",
        "r = mejor_umbral(entregas)\nassert len(r) == 4 and all(isinstance(v, float) for v in r), r"
       ],
       [
        "El umbral elegido mejora o iguala a 0.5",
        "u, f1u, f105, auc = mejor_umbral(entregas)\nassert f1u >= f105 and 0.1 <= u <= 0.9, (u, f1u, f105)"
       ],
       [
        "Valores esperados",
        "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score, roc_auc_score\nX = entregas[['distancia_km', 'hora']]; y = entregas['tarde']\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)\np = LogisticRegression(max_iter=1000).fit(Xtr, ytr).predict_proba(Xte)[:, 1]\nus = np.arange(0.1, 0.91, 0.05); fs = [f1_score(yte, (p >= t).astype(int)) for t in us]\nk = int(np.argmax(fs))\nu, f1u, f105, auc = mejor_umbral(entregas)\nassert np.isclose(u, round(us[k], 2)) and np.isclose(f1u, fs[k]) and np.isclose(auc, roc_auc_score(yte, p)), (u, us[k])"
       ]
      ],
      "pistas": [
       "`predict_proba` devuelve una columna por clase; revisa el atributo `classes_` del modelo para saber cuál es 'tarde'.",
       "Calcula el F1 para cada umbral (una lista por comprensión está bien aquí) y usa `np.argmax`: en empates devuelve el primero."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "skl-pipeline",
    "titulo": "Pipelines y ColumnTransformer: preprocesamiento sin fugas",
    "nivel": "intermedio",
    "repos": [
     "Logistics-Delivery-Prediction-Platform",
     "Real-Time-Happiness-Prediction-Pipeline"
    ],
    "concepto": "\n## El problema: *data leakage*\nSi imputas o escalas con estadísticas de **todos** los datos antes de dividir, el modelo \"ve\" información del conjunto de prueba y tus métricas mienten. La solución: que el preprocesamiento sea parte del modelo y se ajuste **solo con train**.\n\n## Pipeline\n```python\nPipeline([(\"prep\", preprocesador), (\"modelo\", RandomForestRegressor())])\n```\n`fit` ajusta cada paso en orden; `predict` aplica las transformaciones aprendidas y luego predice. Se guarda **todo junto** (con `joblib`/`pickle`, como hiciste en Logistics con el `.pkl`).\n\n## ColumnTransformer\nAplica transformaciones distintas a columnas distintas:\n```python\nColumnTransformer([\n    (\"num\", Pipeline([(\"imp\", SimpleImputer(strategy=\"median\")), (\"esc\", StandardScaler())]), columnas_numericas),\n    (\"cat\", OneHotEncoder(handle_unknown=\"ignore\"), columnas_categoricas),\n])\n```\n- `handle_unknown=\"ignore\"`: una categoría nueva en producción no rompe el modelo.\n- `make_column_selector(dtype_include=\"number\")` selecciona por tipo.\n- `get_feature_names_out()` te da los nombres finales de las columnas.\n- Los hiperparámetros se acceden con doble guion bajo: `modelo__n_estimators`, `prep__num__imp__strategy`.\n",
    "ejemplo": "\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import Ridge\n\ndf = pd.DataFrame({\"m2\": [50, 80, None, 120, 65], \"barrio\": [\"A\", \"B\", \"A\", \"C\", \"B\"],\n                   \"precio\": [150, 260, 170, 400, 210]})\nprep = ColumnTransformer([\n    (\"num\", Pipeline([(\"imp\", SimpleImputer(strategy=\"median\")), (\"esc\", StandardScaler())]), [\"m2\"]),\n    (\"cat\", OneHotEncoder(handle_unknown=\"ignore\"), [\"barrio\"]),\n])\nmodelo = Pipeline([(\"prep\", prep), (\"reg\", Ridge(alpha=1.0))]).fit(df[[\"m2\", \"barrio\"]], df.precio)\nprint(modelo.named_steps[\"prep\"].get_feature_names_out())\nprint(modelo.predict(pd.DataFrame({\"m2\": [90], \"barrio\": [\"Z\"]})))   # barrio nuevo: no falla\nprint(modelo.get_params()[\"reg__alpha\"])\n",
    "recursos": [
     [
      "Pipelines and composite estimators (guía de usuario)",
      "https://scikit-learn.org/stable/modules/compose.html"
     ],
     [
      "Common pitfalls: data leakage (guía oficial)",
      "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage"
     ],
     [
      "Column Transformer with Mixed Types (ejemplo oficial)",
      "https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html"
     ],
     [
      "Kaggle Learn: Intermediate Machine Learning — Pipelines",
      "https://www.kaggle.com/code/alexisbcook/pipelines"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-pip-1",
      "titulo": "Pipeline completo de Logistics",
      "enunciado": "\nEscribe `construir_modelo(numericas, categoricas)` que devuelva un `Pipeline` **sin entrenar** con dos pasos llamados exactamente `\"prep\"` y `\"modelo\"`:\n\n- `\"prep\"`: un `ColumnTransformer` con:\n  - `\"num\"`: imputación por **mediana** + `StandardScaler` para las columnas `numericas`,\n  - `\"cat\"`: imputación por la **más frecuente** + `OneHotEncoder(handle_unknown=\"ignore\")` para las `categoricas`.\n- `\"modelo\"`: `RandomForestRegressor(n_estimators=100, random_state=0)`.\n\nLuego escribe `entrenar_y_evaluar(df)` que use tu pipeline con numéricas `[\"distancia_km\", \"peso_kg\", \"hora\"]` y categóricas `[\"zona\", \"vehiculo\"]` para predecir `minutos`, con `train_test_split(test_size=0.25, random_state=0)`, y devuelva `(modelo_entrenado, mae_prueba)`.\n",
      "preparacion": "import numpy as np\nimport pandas as pd\n_rng = np.random.default_rng(42)\n_n = 600\nentregas = pd.DataFrame({\n    \"distancia_km\": _rng.uniform(0.5, 25, _n).round(2),\n    \"peso_kg\": _rng.gamma(2, 2, _n).round(2),\n    \"hora\": _rng.integers(6, 23, _n),\n    \"zona\": _rng.choice([\"norte\", \"sur\", \"oeste\", \"centro\"], _n),\n    \"vehiculo\": _rng.choice([\"moto\", \"carro\", \"bici\"], _n, p=[0.6, 0.3, 0.1]),\n})\n_vel = entregas.vehiculo.map({\"moto\": 28, \"carro\": 22, \"bici\": 14})\n_hora_pico = entregas.hora.isin([7, 8, 17, 18]).astype(int)\nentregas[\"minutos\"] = (60 * entregas.distancia_km / _vel + 4 * _hora_pico + 0.8 * entregas.peso_kg\n                       + entregas.zona.map({\"norte\": 0, \"sur\": 3, \"oeste\": 5, \"centro\": 1}) + _rng.normal(0, 3, _n)).round(1)\nentregas[\"tarde\"] = (entregas.minutos > 45).astype(int)\nentregas.loc[_rng.choice(_n, 30, replace=False), \"peso_kg\"] = np.nan\n",
      "inicial": "from sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_absolute_error\n\ndef construir_modelo(numericas, categoricas):\n    pass\n\n\ndef entrenar_y_evaluar(df):\n    pass\n",
      "pruebas": [
       [
        "Estructura del pipeline",
        "from sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\np = construir_modelo(['a'], ['b'])\nassert isinstance(p, Pipeline) and list(p.named_steps) == ['prep', 'modelo'], p\nassert isinstance(p.named_steps['prep'], ColumnTransformer)"
       ],
       [
        "Hiperparámetros accesibles",
        "params = construir_modelo(['a'], ['b']).get_params()\nnum = [v for k, v in params.items() if k.startswith('prep__num__') and k.endswith('__strategy')]\ncat = [v for k, v in params.items() if k.startswith('prep__cat__') and k.endswith('__strategy')]\nassert num == ['median'], f'imputación numérica: {num}'\nassert cat == ['most_frequent'], f'imputación categórica: {cat}'\nassert params['modelo__n_estimators'] == 100 and params['modelo__random_state'] == 0"
       ],
       [
        "OneHot ignora categorías nuevas",
        "params = construir_modelo(['a'], ['b']).get_params()\nassert any(k.startswith('prep__cat__') and k.endswith('handle_unknown') and v == 'ignore' for k, v in params.items())"
       ],
       [
        "Entrena y predice con categorías y nulos nuevos",
        "import pandas as pd, numpy as np\nm, mae = entrenar_y_evaluar(entregas)\nnuevo = pd.DataFrame({'distancia_km': [5.0], 'peso_kg': [np.nan], 'hora': [8], 'zona': ['aeropuerto'], 'vehiculo': ['moto']})\nassert m.predict(nuevo).shape == (1,)"
       ],
       [
        "Buen MAE",
        "m, mae = entrenar_y_evaluar(entregas)\nassert mae < 4.5, f'MAE={mae:.2f}'"
       ]
      ],
      "pistas": [
       "Cada rama del `ColumnTransformer` es una tupla `(nombre, transformador, columnas)`; el transformador numérico es a su vez un `Pipeline`.",
       "Los nombres de los pasos internos son tuyos, pero los de primer nivel deben ser `prep` y `modelo`.",
       "En `entrenar_y_evaluar`, `fit` va sobre `X_train` crudo: el pipeline se encarga del resto."
      ]
     }
    ]
   },
   {
    "id": "skl-nosupervisado",
    "titulo": "Aprendizaje no supervisado: K-means y PCA",
    "nivel": "intermedio",
    "repos": [
     "Statistical-Data-Analysis-with-Python",
     "SistemaRAGMultimodal"
    ],
    "concepto": "\n## K-means\nAgrupa en k clústeres minimizando la distancia de cada punto a su centroide:\n1. Elige k centroides iniciales (`k-means++` los separa bien).\n2. Asigna cada punto al centroide más cercano.\n3. Recalcula cada centroide como la media de sus puntos.\n4. Repite hasta que no cambie.\n\n- Escala las variables antes (es basado en distancias).\n- `inertia_`: suma de distancias² (baja siempre al aumentar k → método del codo).\n- **Silhouette** (−1 a 1): qué tan bien separado está cada punto; elige k con el mayor promedio.\n\n## PCA\nEncuentra direcciones ortogonales de **máxima varianza**. Sirve para:\n- reducir dimensiones (visualizar en 2D, acelerar modelos),\n- quitar ruido y colinealidad.\n\n`explained_variance_ratio_` dice cuánta varianza explica cada componente; su suma acumulada (`cumsum`) te dice cuántos componentes necesitas para, por ejemplo, el 95 %. Con `PCA(n_components=0.95)` scikit-learn lo elige solo.\n\nEn tu RAG, los embeddings tienen cientos de dimensiones: PCA/UMAP se usan para visualizarlos.\n",
    "ejemplo": "\nimport numpy as np\nfrom sklearn.datasets import make_blobs, load_digits\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.decomposition import PCA\n\nX, _ = make_blobs(n_samples=400, centers=4, random_state=0)\nfor k in range(2, 7):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)\n    print(k, round(km.inertia_), round(silhouette_score(X, km.labels_), 3))\n\ndigits = load_digits().data            # 64 dimensiones\npca = PCA().fit(digits)\nacum = np.cumsum(pca.explained_variance_ratio_)\nprint(\"componentes para 90%:\", np.argmax(acum >= 0.90) + 1)\n",
    "recursos": [
     [
      "Clustering (guía de usuario)",
      "https://scikit-learn.org/stable/modules/clustering.html"
     ],
     [
      "Silhouette analysis (ejemplo oficial)",
      "https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html"
     ],
     [
      "PCA (guía de usuario)",
      "https://scikit-learn.org/stable/modules/decomposition.html#pca"
     ],
     [
      "Paper: k-means++: The Advantages of Careful Seeding (2007)",
      "https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf"
     ],
     [
      "A Tutorial on Principal Component Analysis (Shlens)",
      "https://arxiv.org/abs/1404.1100"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-ns-1",
      "titulo": "K-means desde cero",
      "enunciado": "\nImplementa `kmeans(X, k, iteraciones=100, semilla=0)` que devuelva `(etiquetas, centroides)`:\n\n1. Centroides iniciales: `k` filas de `X` elegidas con `np.random.default_rng(semilla).choice(len(X), k, replace=False)`.\n2. Repite: asigna cada punto al centroide más cercano (distancia euclidiana, **vectorizado**), recalcula centroides como la media de sus puntos.\n3. Detente cuando los centroides no cambien (`np.allclose`) o se acaben las iteraciones.\n\nAsume que ningún clúster queda vacío. Solo el bucle de iteraciones está permitido (nada de bucles sobre puntos).\n",
      "inicial": "import numpy as np\n\ndef kmeans(X, k, iteraciones=100, semilla=0):\n    pass\n",
      "pruebas": [
       [
        "Separa grupos evidentes",
        "X = np.vstack([np.random.default_rng(0).normal(c, 0.3, (50, 2)) for c in [(0, 0), (5, 5), (0, 5)]])\net, cen = kmeans(X, 3, semilla=5)\nassert len(set(et[:50])) == 1 and len(set(et[50:100])) == 1 and len(set(et[100:])) == 1 and len(set(et)) == 3"
       ],
       [
        "Centroides = medias de su grupo",
        "X = np.random.default_rng(1).normal(size=(200, 3))\net, cen = kmeans(X, 4)\nfor j in range(4):\n    assert np.allclose(cen[j], X[et == j].mean(axis=0))"
       ],
       [
        "Formas",
        "X = np.random.default_rng(2).normal(size=(30, 5))\net, cen = kmeans(X, 2)\nassert et.shape == (30,) and cen.shape == (2, 5)"
       ],
       [
        "Coincide con sklearn en inercia",
        "from sklearn.cluster import KMeans\nX = np.vstack([np.random.default_rng(3).normal(c, 0.5, (60, 2)) for c in [(0, 0), (4, 0), (2, 4)]])\net, cen = kmeans(X, 3)\nmia = ((X - cen[et]) ** 2).sum()\nassert mia <= KMeans(3, n_init=10, random_state=0).fit(X).inertia_ * 1.01"
       ]
      ],
      "pistas": [
       "Reutiliza tu matriz de distancias de la lección de NumPy y `argmin(axis=1)`.",
       "Para recalcular centroides, una máscara booleana selecciona los puntos de un clúster. Un bucle sobre clústeres (no sobre puntos) está bien."
      ]
     },
     {
      "id": "skl-ns-2",
      "titulo": "Elegir k y reducir dimensiones",
      "enunciado": "\n1. `elegir_k(X, ks=range(2, 9))`: escala `X` con `StandardScaler`, entrena `KMeans(n_clusters=k, n_init=10, random_state=0)` para cada k y devuelve el `k` (int) con mayor **silhouette**.\n2. `componentes_necesarios(X, varianza=0.95)`: escala `X` y devuelve el número mínimo (int) de componentes de PCA que explican al menos esa proporción de varianza.\n",
      "inicial": "import numpy as np\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.decomposition import PCA\n\ndef elegir_k(X, ks=range(2, 9)):\n    pass\n\n\ndef componentes_necesarios(X, varianza=0.95):\n    pass\n",
      "pruebas": [
       [
        "elegir_k encuentra 5 grupos",
        "from sklearn.datasets import make_blobs\nX, _ = make_blobs(400, centers=5, cluster_std=0.6, random_state=7)\nassert elegir_k(X) == 5, elegir_k(X)"
       ],
       [
        "Devuelve int",
        "from sklearn.datasets import make_blobs\nX, _ = make_blobs(100, centers=3, random_state=0)\nassert type(elegir_k(X, range(2, 5))) is int"
       ],
       [
        "componentes_necesarios",
        "from sklearn.datasets import load_wine\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX = load_wine().data\nacum = np.cumsum(PCA().fit(StandardScaler().fit_transform(X)).explained_variance_ratio_)\nassert componentes_necesarios(X, 0.9) == int(np.argmax(acum >= 0.9) + 1) == componentes_necesarios(X, 0.9)\nassert type(componentes_necesarios(X)) is int"
       ]
      ],
      "pistas": [
       "Para elegir el mejor k, revisa el parámetro `key` de `max`.",
       "Revisa el atributo de varianza explicada de PCA y la suma acumulada (`np.cumsum`). Luego busca la primera posición que supera el umbral (`argmax` o `searchsorted`)."
      ]
     }
    ]
   },
   {
    "id": "skl-validacion",
    "titulo": "Validación cruzada y búsqueda de hiperparámetros",
    "nivel": "avanzado",
    "repos": [
     "Logistics-Delivery-Prediction-Platform",
     "Real-Time-Happiness-Prediction-Pipeline"
    ],
    "concepto": "\n## ¿Por qué validación cruzada?\nUn solo split depende de la suerte. **K-fold** divide en k partes; entrena k veces dejando una parte fuera cada vez y promedia. Así eliges modelos e hiperparámetros **sin tocar el test**.\n\n- `KFold(n_splits=5, shuffle=True, random_state=0)`.\n- `StratifiedKFold` mantiene la proporción de clases.\n- `TimeSeriesSplit` para datos temporales (nunca entrenar con el futuro).\n- `GroupKFold` cuando hay grupos (mismo paciente en varias filas).\n- `cross_val_score(modelo, X, y, cv=5, scoring=\"neg_mean_absolute_error\")`: sklearn **maximiza**, por eso los errores van con signo negativo.\n\n## Búsqueda de hiperparámetros\n- `GridSearchCV(pipeline, {\"modelo__max_depth\": [3, 5, None]}, cv=5)`: prueba todas las combinaciones.\n- `RandomizedSearchCV`: muestras aleatorias (lo usaste en Logistics); mejor con muchos hiperparámetros.\n- Después: `best_params_`, `best_score_`, `best_estimator_` (ya reentrenado con todos los datos de entrenamiento).\n\n## Esquema correcto\n`train/test split` → búsqueda con CV **solo en train** (con el pipeline completo adentro, para no filtrar) → evaluación final en test **una vez**.\n",
    "ejemplo": "\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import KFold, cross_val_score, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\nX, y = load_diabetes(return_X_y=True)\ncv = KFold(5, shuffle=True, random_state=0)\nfor train_idx, val_idx in list(cv.split(X))[:2]:\n    print(len(train_idx), len(val_idx), val_idx[:5])\n\npipe = make_pipeline(StandardScaler(), Ridge())\nprint(\"CV MAE:\", -cross_val_score(pipe, X, y, cv=cv, scoring=\"neg_mean_absolute_error\").mean())\n\ngrid = GridSearchCV(pipe, {\"ridge__alpha\": [0.1, 1, 10, 100]}, cv=cv, scoring=\"neg_mean_absolute_error\").fit(X, y)\nprint(grid.best_params_, -grid.best_score_)\n",
    "recursos": [
     [
      "Cross-validation (guía de usuario)",
      "https://scikit-learn.org/stable/modules/cross_validation.html"
     ],
     [
      "Tuning the hyper-parameters (guía de usuario)",
      "https://scikit-learn.org/stable/modules/grid_search.html"
     ],
     [
      "Paper: Random Search for Hyper-Parameter Optimization (Bergstra & Bengio, JMLR 2012)",
      "https://jmlr.org/papers/v13/bergstra12a.html"
     ],
     [
      "Nested vs non-nested cross-validation (ejemplo oficial)",
      "https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-val-1",
      "titulo": "K-fold desde cero",
      "enunciado": "\n1. `indices_kfold(n, k, semilla=0)`: devuelve una lista de `k` tuplas `(train_idx, val_idx)` (arrays de enteros). Baraja los índices `0..n-1` con `np.random.default_rng(semilla).permutation(n)` y pártelos en `k` bloques consecutivos con `np.array_split`. Cada bloque es validación una vez; el resto, entrenamiento.\n2. `cv_mae(modelo, X, y, k=5, semilla=0)`: usando tus índices, entrena una **copia nueva** del modelo en cada fold (`sklearn.base.clone`) y devuelve la lista de MAE de validación.\n",
      "inicial": "import numpy as np\nfrom sklearn.base import clone\nfrom sklearn.metrics import mean_absolute_error\n\ndef indices_kfold(n, k, semilla=0):\n    pass\n\n\ndef cv_mae(modelo, X, y, k=5, semilla=0):\n    pass\n",
      "pruebas": [
       [
        "Particiones correctas",
        "f = indices_kfold(23, 5)\nassert len(f) == 5\nval = np.concatenate([v for _, v in f])\nassert sorted(val.tolist()) == list(range(23)), 'cada índice debe estar en validación exactamente una vez'\nfor tr, v in f:\n    assert len(set(tr) & set(v)) == 0 and len(tr) + len(v) == 23"
       ],
       [
        "Mismo reparto que el enunciado",
        "perm = np.random.default_rng(0).permutation(10)\nesperado = np.array_split(perm, 3)\nf = indices_kfold(10, 3)\nassert all(np.array_equal(f[i][1], esperado[i]) for i in range(3))"
       ],
       [
        "cv_mae",
        "from sklearn.linear_model import LinearRegression\nfrom sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\nr = cv_mae(LinearRegression(), X, y, 5)\nassert len(r) == 5 and 35 < np.mean(r) < 55, r"
       ],
       [
        "No modifica el modelo original",
        "from sklearn.linear_model import LinearRegression\nm = LinearRegression()\ncv_mae(m, np.arange(20.0).reshape(-1, 1), np.arange(20.0), 4)\nassert not hasattr(m, 'coef_'), 'entrenaste el modelo original: usa clone'"
       ]
      ],
      "pistas": [
       "Para el entrenamiento de cada fold: concatena todos los bloques menos el actual (`np.concatenate`).",
       "`clone(modelo)` crea un estimador nuevo con los mismos hiperparámetros pero sin entrenar."
      ]
     },
     {
      "id": "skl-val-2",
      "titulo": "Búsqueda de hiperparámetros sin fugas",
      "enunciado": "\nEscribe `buscar(df)` que:\n1. separe `X = df[[\"distancia_km\", \"peso_kg\", \"hora\", \"zona\", \"vehiculo\"]]` y `y = df[\"minutos\"]` y haga `train_test_split(test_size=0.2, random_state=1)`,\n2. arme un pipeline con preprocesamiento (imputación + escalado para numéricas, imputación + one-hot para categóricas) y `Ridge()`,\n3. haga `GridSearchCV` **solo con train** sobre `{\"modelo__alpha\": [0.01, 0.1, 1, 10, 100]}` con `cv=KFold(5, shuffle=True, random_state=0)` y `scoring=\"neg_mean_absolute_error\"` (el paso del modelo debe llamarse `\"modelo\"`),\n4. devuelva un dict con `mejor_alpha`, `mae_cv` (positivo) y `mae_test` (del mejor estimador en test).\n",
      "preparacion": "import numpy as np\nimport pandas as pd\n_rng = np.random.default_rng(42)\n_n = 600\nentregas = pd.DataFrame({\n    \"distancia_km\": _rng.uniform(0.5, 25, _n).round(2),\n    \"peso_kg\": _rng.gamma(2, 2, _n).round(2),\n    \"hora\": _rng.integers(6, 23, _n),\n    \"zona\": _rng.choice([\"norte\", \"sur\", \"oeste\", \"centro\"], _n),\n    \"vehiculo\": _rng.choice([\"moto\", \"carro\", \"bici\"], _n, p=[0.6, 0.3, 0.1]),\n})\n_vel = entregas.vehiculo.map({\"moto\": 28, \"carro\": 22, \"bici\": 14})\n_hora_pico = entregas.hora.isin([7, 8, 17, 18]).astype(int)\nentregas[\"minutos\"] = (60 * entregas.distancia_km / _vel + 4 * _hora_pico + 0.8 * entregas.peso_kg\n                       + entregas.zona.map({\"norte\": 0, \"sur\": 3, \"oeste\": 5, \"centro\": 1}) + _rng.normal(0, 3, _n)).round(1)\nentregas[\"tarde\"] = (entregas.minutos > 45).astype(int)\nentregas.loc[_rng.choice(_n, 30, replace=False), \"peso_kg\"] = np.nan\n",
      "inicial": "from sklearn.model_selection import train_test_split, GridSearchCV, KFold\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import Ridge\nfrom sklearn.metrics import mean_absolute_error\n\ndef buscar(df):\n    pass\n\n\nprint(buscar(entregas))\n",
      "pruebas": [
       [
        "Claves",
        "r = buscar(entregas)\nassert set(r) == {'mejor_alpha', 'mae_cv', 'mae_test'}, r"
       ],
       [
        "Valores razonables",
        "r = buscar(entregas)\nassert r['mejor_alpha'] in [0.01, 0.1, 1, 10, 100] and 0 < r['mae_cv'] < 10 and 0 < r['mae_test'] < 10, r"
       ],
       [
        "MAE positivos",
        "r = buscar(entregas)\nassert r['mae_cv'] > 0 and r['mae_test'] > 0"
       ]
      ],
      "pistas": [
       "Reutiliza la estructura de tu pipeline de Logistics.",
       "`grid.best_score_` es negativo con ese scoring: cámbiale el signo.",
       "`grid.best_estimator_` ya está reentrenado con todo el train."
      ],
      "etiquetas": [
       "print"
      ]
     }
    ]
   },
   {
    "id": "skl-custom",
    "titulo": "Transformadores personalizados e ingeniería de features",
    "nivel": "avanzado",
    "repos": [
     "Logistics-Delivery-Prediction-Platform",
     "Healthcare-Data-Warehouse-ETL-Pipeline"
    ],
    "concepto": "\n## Tu propio transformador\nHereda de `BaseEstimator` y `TransformerMixin`:\n```python\nclass MiTransformador(TransformerMixin, BaseEstimator):\n    def __init__(self, param=1.0):      # solo guarda parámetros, SIN lógica\n        self.param = param\n\n    def fit(self, X, y=None):           # aprende estado -> atributos con _ al final\n        self.estado_ = ...\n        return self                     # ¡siempre self!\n\n    def transform(self, X):\n        check_is_fitted(self)\n        return ...\n```\n- `BaseEstimator` te da `get_params`/`set_params` (necesario para `GridSearchCV` y `clone`), siempre que el `__init__` asigne cada parámetro con **el mismo nombre**.\n- `TransformerMixin` te da `fit_transform`.\n- `check_is_fitted` lanza `NotFittedError` si llaman `transform` antes de `fit`.\n- `get_feature_names_out` para que el pipeline conozca los nombres.\n\n## Alternativa rápida\n`FunctionTransformer(func)` para transformaciones **sin estado** (por ejemplo, `np.log1p`).\n\n## Ideas de features\nWinsorizar outliers con cuantiles aprendidos en train, razones entre columnas, features de fecha, *target encoding* (¡con cuidado de no filtrar!), interacciones.\n",
    "ejemplo": "\nimport numpy as np\nfrom sklearn.base import BaseEstimator, TransformerMixin\nfrom sklearn.utils.validation import check_is_fitted\nfrom sklearn.preprocessing import FunctionTransformer\n\nclass Centrador(TransformerMixin, BaseEstimator):\n    def __init__(self, usar_mediana=False):\n        self.usar_mediana = usar_mediana\n\n    def fit(self, X, y=None):\n        X = np.asarray(X, dtype=float)\n        self.centro_ = np.median(X, axis=0) if self.usar_mediana else X.mean(axis=0)\n        return self\n\n    def transform(self, X):\n        check_is_fitted(self)\n        return np.asarray(X, dtype=float) - self.centro_\n\nc = Centrador(usar_mediana=True)\nprint(c.get_params())\nprint(c.fit_transform([[1, 10], [2, 20], [9, 30]]))\nprint(FunctionTransformer(np.log1p).fit_transform(np.array([[0.0], [9.0]])))\n",
    "recursos": [
     [
      "Developing scikit-learn estimators (guía oficial)",
      "https://scikit-learn.org/stable/developers/develop.html"
     ],
     [
      "FunctionTransformer",
      "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.FunctionTransformer.html"
     ],
     [
      "Feature Engineering and Selection (Kuhn & Johnson, libro libre)",
      "https://bookdown.org/max/FES/"
     ],
     [
      "Código fuente de StandardScaler (para ver cómo lo hacen)",
      "https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/preprocessing/_data.py"
     ]
    ],
    "ejercicios": [
     {
      "id": "skl-cus-1",
      "titulo": "Winsorizer compatible con sklearn",
      "enunciado": "\nCrea la clase `Winsorizer(inferior=0.01, superior=0.99)` que:\n\n- en `fit(X, y=None)` aprenda, **por columna**, los cuantiles `inferior` y `superior` de `X` (array o DataFrame numérico), guardándolos en `limites_inf_` y `limites_sup_`,\n- en `transform(X)` recorte cada columna a esos límites (devuelve un array de NumPy),\n- lance `NotFittedError` si se llama `transform` antes de `fit`,\n- funcione con `get_params`, `clone` y dentro de un `Pipeline`/`GridSearchCV`.\n",
      "inicial": "import numpy as np\nfrom sklearn.base import BaseEstimator, TransformerMixin\nfrom sklearn.utils.validation import check_is_fitted\n\nclass Winsorizer(TransformerMixin, BaseEstimator):\n    pass\n",
      "pruebas": [
       [
        "Aprende cuantiles por columna",
        "X = np.column_stack([np.arange(101.0), np.arange(101.0) * 10])\nw = Winsorizer(0.1, 0.9).fit(X)\nassert np.allclose(w.limites_inf_, [10, 100]) and np.allclose(w.limites_sup_, [90, 900])"
       ],
       [
        "Recorta con lo aprendido en fit",
        "w = Winsorizer(0.1, 0.9).fit(np.arange(101.0).reshape(-1, 1))\nr = w.transform(np.array([[-50.0], [50.0], [500.0]]))\nassert np.allclose(r.ravel(), [10, 50, 90]), r.ravel()"
       ],
       [
        "NotFittedError",
        "from sklearn.exceptions import NotFittedError\ntry:\n    Winsorizer().transform(np.ones((2, 2))); raise AssertionError('debía lanzar NotFittedError')\nexcept NotFittedError:\n    pass"
       ],
       [
        "get_params y clone",
        "from sklearn.base import clone\nw = Winsorizer(0.05, 0.95)\nassert w.get_params() == {'inferior': 0.05, 'superior': 0.95}, w.get_params()\nassert clone(w).get_params() == w.get_params()"
       ],
       [
        "Funciona en GridSearchCV",
        "from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import GridSearchCV\nrng = np.random.default_rng(0)\nX = rng.normal(size=(120, 2)); y = X @ [1.0, 2.0] + rng.normal(0, .1, 120)\ng = GridSearchCV(Pipeline([('w', Winsorizer()), ('lr', LinearRegression())]), {'w__superior': [0.9, 0.99]}, cv=3).fit(X, y)\nassert g.best_params_['w__superior'] in (0.9, 0.99)"
       ],
       [
        "Acepta DataFrames",
        "import pandas as pd\nw = Winsorizer(0.1, 0.9).fit(pd.DataFrame({'a': np.arange(11.0)}))\nassert isinstance(w.transform(pd.DataFrame({'a': [100.0]})), np.ndarray)"
       ]
      ],
      "pistas": [
       "En scikit-learn el `__init__` solo guarda los parámetros tal cual, sin validar ni calcular nada. Lee [Developing estimators](https://scikit-learn.org/stable/developers/develop.html).",
       "`np.quantile` acepta `axis` para tener un cuantil por columna, y `np.clip` acepta arrays como límites.",
       "Las pruebas pasan listas y DataFrames: convierte la entrada a un array de floats al inicio de `fit` y de `transform`."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "deep",
  "titulo": "Deep Learning y LLMs",
  "icono": "🔥",
  "lecciones": [
   {
    "id": "dl-tensores",
    "titulo": "PyTorch: tensores y autograd",
    "nivel": "intermedio",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "lluvia-valle-kan",
     "Taller_3_RPN_H-brido_Multi_Objeto"
    ],
    "notebook": "notebooks/ia/01_tensores_autograd.ipynb",
    "concepto": "\n## Tensores\nUn `torch.Tensor` es como un `ndarray` de NumPy, pero puede vivir en **GPU** y registrar operaciones para calcular **gradientes**.\n- Crear: `torch.tensor(lista)`, `torch.zeros`, `torch.randn`, `torch.arange`, `torch.from_numpy(arr)` (comparte memoria).\n- Atributos: `.shape`, `.dtype` (por defecto `float32`, a diferencia de NumPy que usa `float64`), `.device`.\n- Mover: `x.to(\"cuda\")` / `x.to(device)`; volver a NumPy: `x.detach().cpu().numpy()`.\n- Casi toda la API de NumPy existe: indexación, broadcasting, `sum(dim=...)` (en PyTorch es `dim`, no `axis`).\n\n## Autograd\nSi un tensor tiene `requires_grad=True`, PyTorch construye un **grafo computacional** con cada operación. Al llamar `perdida.backward()` recorre ese grafo hacia atrás aplicando la **regla de la cadena** y deja el gradiente en `.grad` de cada hoja.\n- Los gradientes **se acumulan**: hay que ponerlos en cero en cada iteración (`optimizer.zero_grad()`).\n- `with torch.no_grad():` desactiva el registro (inferencia, actualizar pesos a mano). En PENGWIN lo usaste más de 100 veces.\n- `.detach()` corta un tensor del grafo.\n\n## Descenso de gradiente\n`w ← w − lr · ∂L/∂w`. Es lo que vas a implementar a mano en NumPy (calentamiento) y luego con autograd en el notebook, para ver que dan lo mismo.\n",
    "ejemplo": "\n# Calentamiento sin PyTorch: el gradiente numérico verifica un gradiente analítico.\nimport numpy as np\n\ndef f(w):\n    return (w[0] - 3) ** 2 + 2 * (w[1] + 1) ** 2\n\ndef grad_analitico(w):\n    return np.array([2 * (w[0] - 3), 4 * (w[1] + 1)])\n\ndef grad_numerico(f, w, h=1e-5):\n    g = np.zeros_like(w)\n    for i in range(len(w)):\n        e = np.zeros_like(w); e[i] = h\n        g[i] = (f(w + e) - f(w - e)) / (2 * h)\n    return g\n\nw = np.array([0.0, 0.0])\nprint(grad_analitico(w), grad_numerico(f, w))\nfor paso in range(50):\n    w -= 0.1 * grad_analitico(w)\nprint(\"mínimo encontrado:\", w.round(4))\n",
    "recursos": [
     [
      "PyTorch: Learn the Basics (tutorial oficial)",
      "https://pytorch.org/tutorials/beginner/basics/intro.html"
     ],
     [
      "PyTorch: Tensors",
      "https://pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html"
     ],
     [
      "PyTorch: Automatic Differentiation with torch.autograd",
      "https://pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"
     ],
     [
      "Andrej Karpathy: micrograd (autograd en 100 líneas)",
      "https://github.com/karpathy/micrograd"
     ],
     [
      "Paper: PyTorch: An Imperative Style, High-Performance Deep Learning Library (2019)",
      "https://arxiv.org/abs/1912.01703"
     ],
     [
      "Dive into Deep Learning (libro libre, con PyTorch)",
      "https://d2l.ai/"
     ]
    ],
    "practicaTexto": "Primero resuelve el calentamiento en NumPy (abajo) y luego abre el notebook: vas a repetir lo mismo con tensores y `autograd`, y comprobar que los gradientes coinciden.",
    "ejercicios": [
     {
      "id": "dl-ten-1",
      "titulo": "Regresión lineal con gradientes a mano",
      "enunciado": "\nImplementa el entrenamiento de `ŷ = X·w + b` con **error cuadrático medio** y descenso de gradiente, sin librerías de ML:\n\n1. `gradientes(X, y, w, b)`: devuelve `(dL_dw, dL_db, perdida)` para `L = mean((X·w + b − y)²)`.\n2. `entrenar(X, y, lr=0.1, epocas=500)`: empieza con `w = 0` (vector) y `b = 0.0`, actualiza con descenso de gradiente y devuelve `(w, b, historial)` donde `historial` es la lista de pérdidas **antes** de cada actualización.\n\nLas derivadas: `dL/dw = (2/n)·Xᵀ(ŷ − y)` y `dL/db = (2/n)·Σ(ŷ − y)`.\n",
      "inicial": "import numpy as np\n\ndef gradientes(X, y, w, b):\n    pass\n\n\ndef entrenar(X, y, lr=0.1, epocas=500):\n    pass\n",
      "pruebas": [
       [
        "Gradiente coincide con el numérico",
        "rng = np.random.default_rng(0)\nX = rng.normal(size=(20, 3)); y = rng.normal(size=20); w = rng.normal(size=3); b = 0.5\ngw, gb, L = gradientes(X, y, w, b)\nh = 1e-6\nnum = np.array([(gradientes(X, y, w + h * np.eye(3)[i], b)[2] - gradientes(X, y, w - h * np.eye(3)[i], b)[2]) / (2 * h) for i in range(3)])\nassert np.allclose(gw, num, atol=1e-5), (gw, num)\nassert np.isclose(gb, (gradientes(X, y, w, b + h)[2] - gradientes(X, y, w, b - h)[2]) / (2 * h), atol=1e-5)"
       ],
       [
        "Recupera los parámetros reales",
        "rng = np.random.default_rng(1)\nX = rng.normal(size=(200, 2)); y = X @ np.array([2.0, -3.0]) + 0.5 + rng.normal(0, 0.01, 200)\nw, b, h = entrenar(X, y)\nassert np.allclose(w, [2, -3], atol=0.02) and abs(b - 0.5) < 0.02, (w, b)"
       ],
       [
        "La pérdida baja",
        "rng = np.random.default_rng(2)\nX = rng.normal(size=(50, 1)); y = 4 * X[:, 0]\nw, b, h = entrenar(X, y, epocas=100)\nassert len(h) == 100 and h[-1] < h[0] * 0.01"
       ]
      ],
      "pistas": [
       "Calcula primero el residuo `r = X @ w + b - y`; todo sale de ahí.",
       "`X.T @ r` suma, para cada característica, su contribución al gradiente."
      ],
      "etiquetas": []
     }
    ]
   },
   {
    "id": "dl-entrenamiento",
    "titulo": "nn.Module, funciones de pérdida y el bucle de entrenamiento",
    "nivel": "intermedio",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "lluvia-valle-kan"
    ],
    "notebook": "notebooks/ia/02_nn_module_entrenamiento.ipynb",
    "concepto": "\n## `nn.Module`\nToda red en PyTorch es una clase que hereda de `nn.Module` (como hiciste en PENGWIN y en las KAN de lluvia):\n```python\nclass MLP(nn.Module):\n    def __init__(self, entrada, oculta, salida):\n        super().__init__()\n        self.capas = nn.Sequential(nn.Linear(entrada, oculta), nn.ReLU(), nn.Linear(oculta, salida))\n    def forward(self, x):\n        return self.capas(x)\n```\nLos `nn.Parameter` dentro de submódulos se registran solos: `model.parameters()` los entrega al optimizador.\n\n## El bucle canónico\n```python\nfor epoca in range(E):\n    model.train()\n    for xb, yb in loader:\n        optimizer.zero_grad()\n        perdida = criterio(model(xb), yb)\n        perdida.backward()\n        optimizer.step()\n    model.eval()\n    with torch.no_grad(): ...   # validación\n```\n\n## Pérdidas\n- Regresión: `nn.MSELoss`, `nn.L1Loss`, `nn.HuberLoss`.\n- Clasificación multiclase: `nn.CrossEntropyLoss` recibe **logits** (sin softmax) y etiquetas enteras. Internamente hace `log_softmax` estable + NLL.\n- Binaria: `nn.BCEWithLogitsLoss` (logits) — más estable que `Sigmoid` + `BCELoss`.\n\n## Softmax estable\n`softmax(z) = exp(z − max(z)) / Σ exp(z − max(z))`. Restar el máximo no cambia el resultado y evita `overflow`. El *log-sum-exp* hace lo mismo para la entropía cruzada. Eso es tu calentamiento.\n",
    "ejemplo": "\nimport numpy as np\n\nz = np.array([1000.0, 1001.0, 1002.0])\nwith np.errstate(over=\"ignore\", invalid=\"ignore\"):\n    print(\"ingenuo:\", np.exp(z) / np.exp(z).sum())        # nan por overflow\nestable = np.exp(z - z.max()) / np.exp(z - z.max()).sum()\nprint(\"estable:\", estable.round(4))\n\n# ReLU y su derivada\nx = np.linspace(-2, 2, 5)\nprint(np.maximum(0, x), (x > 0).astype(float))\n",
    "recursos": [
     [
      "PyTorch: Build the Neural Network",
      "https://pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html"
     ],
     [
      "PyTorch: Optimizing Model Parameters (bucle de entrenamiento)",
      "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html"
     ],
     [
      "torch.nn.CrossEntropyLoss",
      "https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"
     ],
     [
      "Paper: Adam: A Method for Stochastic Optimization (Kingma & Ba, 2014)",
      "https://arxiv.org/abs/1412.6980"
     ],
     [
      "Karpathy: A Recipe for Training Neural Networks",
      "https://karpathy.github.io/2019/04/25/recipe/"
     ],
     [
      "CS231n: Softmax classifier y backprop",
      "https://cs231n.github.io/linear-classify/#softmax"
     ]
    ],
    "practicaTexto": "El calentamiento implementa softmax y entropía cruzada estables en NumPy. En el notebook construirás un `nn.Module`, el bucle de entrenamiento completo con validación y early stopping.",
    "ejercicios": [
     {
      "id": "dl-ent-1",
      "titulo": "Softmax y entropía cruzada estables",
      "enunciado": "\nImplementa en NumPy, **vectorizado** para un lote:\n\n1. `softmax(logits)`: `logits` tiene forma `(n, clases)`; devuelve probabilidades por fila, estable numéricamente.\n2. `entropia_cruzada(logits, etiquetas)`: pérdida **promedio** del lote, con `etiquetas` enteras `(n,)`. Debe ser estable incluso con logits de 1000 (usa log-sum-exp, no `log(softmax)`).\n3. `grad_logits(logits, etiquetas)`: gradiente de esa pérdida promedio respecto a los logits: `(softmax − one_hot) / n`.\n\nEs exactamente lo que hace `nn.CrossEntropyLoss` por dentro.\n",
      "inicial": "import numpy as np\n\ndef softmax(logits):\n    pass\n\n\ndef entropia_cruzada(logits, etiquetas):\n    pass\n\n\ndef grad_logits(logits, etiquetas):\n    pass\n",
      "pruebas": [
       [
        "softmax suma 1 y es estable",
        "p = softmax(np.array([[1000.0, 1001.0, 1002.0], [0.0, 0.0, 0.0]]))\nassert not np.isnan(p).any() and np.allclose(p.sum(axis=1), 1)\nassert np.allclose(p[1], 1 / 3) and np.allclose(p[0], [0.09003057, 0.24472847, 0.66524096])"
       ],
       [
        "Entropía cruzada",
        "z = np.array([[2.0, 1.0, 0.1], [0.5, 2.5, 0.3]]); y = np.array([0, 1])\nesperado = -np.mean(np.log(np.exp(z[[0, 1], y]) / np.exp(z).sum(axis=1)))\nassert np.isclose(entropia_cruzada(z, y), esperado)"
       ],
       [
        "Estable con logits grandes",
        "L = entropia_cruzada(np.array([[1000.0, 0.0]]), np.array([1]))\nassert np.isfinite(L) and np.isclose(L, 1000.0)"
       ],
       [
        "Gradiente vs numérico",
        "rng = np.random.default_rng(0)\nz = rng.normal(size=(4, 3)); y = np.array([0, 2, 1, 2])\ng = grad_logits(z, y)\nh = 1e-6; num = np.zeros_like(z)\nfor i in range(4):\n    for j in range(3):\n        e = np.zeros_like(z); e[i, j] = h\n        num[i, j] = (entropia_cruzada(z + e, y) - entropia_cruzada(z - e, y)) / (2 * h)\nassert np.allclose(g, num, atol=1e-6)"
       ]
      ],
      "pistas": [
       "Resta a cada fila su máximo (`keepdims=True`) antes de exponenciar.",
       "log-softmax = z − max − log(Σ exp(z − max)). Para tomar un elemento distinto en cada fila investiga el *fancy indexing* con dos arrays de índices.",
       "Para el one-hot puedes reutilizar tu idea de la lección de NumPy."
      ]
     }
    ]
   },
   {
    "id": "dl-cnn",
    "titulo": "Dataset, DataLoader y redes convolucionales",
    "nivel": "avanzado",
    "repos": [
     "PENGWIN_PelvicFracSeg",
     "Taller_3_RPN_H-brido_Multi_Objeto"
    ],
    "notebook": "notebooks/ia/03_dataset_dataloader_cnn.ipynb",
    "concepto": "\n## Datos en PyTorch\n- `Dataset`: implementa `__len__` y `__getitem__(i)` → `(x, y)`. Es tu protocolo de iteración de Python avanzado.\n- `DataLoader(dataset, batch_size, shuffle=True, num_workers)`: arma lotes, baraja y paraleliza la carga.\n- `transforms` (torchvision) para normalizar y aumentar datos.\n\n## Convolución 2D\nUn filtro (kernel) `k×k` se desliza sobre la imagen y en cada posición calcula un producto punto. Tamaño de salida:\n\n`salida = ⌊(entrada + 2·padding − kernel) / stride⌋ + 1`\n\n- `nn.Conv2d(canales_in, canales_out, kernel_size, stride, padding)`: aprende `canales_out` filtros.\n- `nn.MaxPool2d` reduce resolución; `nn.BatchNorm2d` normaliza; `nn.Dropout` regulariza.\n- Formato de tensores de imagen en PyTorch: `(N, C, H, W)`.\n\n## Arquitecturas que usaste\n- PENGWIN: segmentación (tipo U-Net) sobre cortes de TC + tu propia cabeza de detección.\n- Taller RPN: Region Proposal Network de Faster R-CNN, anclas + NMS.\n\n## Transfer learning\nCargar un modelo preentrenado de `torchvision.models` (ResNet), congelar capas y reentrenar la cabeza: el atajo práctico cuando hay pocos datos.\n",
    "ejemplo": "\nimport numpy as np\n\ndef tamano_salida(n, k, s=1, p=0):\n    return (n + 2 * p - k) // s + 1\n\nprint(tamano_salida(28, 3), tamano_salida(28, 3, p=1), tamano_salida(224, 7, s=2, p=3))\n\nimg = np.zeros((5, 5)); img[:, 2] = 1          # línea vertical\nborde_vertical = np.array([[1, 0, -1]] * 3)\nfrom numpy.lib.stride_tricks import sliding_window_view\nventanas = sliding_window_view(img, (3, 3))   # (3, 3, 3, 3)\nprint((ventanas * borde_vertical).sum(axis=(-2, -1)))\n",
    "recursos": [
     [
      "PyTorch: Datasets & DataLoaders",
      "https://pytorch.org/tutorials/beginner/basics/data_tutorial.html"
     ],
     [
      "PyTorch: Training a Classifier (CIFAR-10)",
      "https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html"
     ],
     [
      "CS231n: Convolutional Neural Networks",
      "https://cs231n.github.io/convolutional-networks/"
     ],
     [
      "A guide to convolution arithmetic for deep learning (Dumoulin & Visin)",
      "https://arxiv.org/abs/1603.07285"
     ],
     [
      "Paper: U-Net (Ronneberger et al., 2015)",
      "https://arxiv.org/abs/1505.04597"
     ],
     [
      "Paper: Deep Residual Learning — ResNet (He et al., 2015)",
      "https://arxiv.org/abs/1512.03385"
     ]
    ],
    "practicaTexto": "Calentamiento: la convolución 2D vectorizada en NumPy. En el notebook crearás un `Dataset` propio, un `DataLoader` y una CNN, y compararás tu convolución con `F.conv2d`.",
    "ejercicios": [
     {
      "id": "dl-cnn-1",
      "titulo": "Convolución 2D vectorizada",
      "enunciado": "\nImplementa `conv2d(imagen, kernel, stride=1, padding=0)` para una imagen 2D (un canal) y un kernel 2D cuadrado `k×k`, como lo hace `F.conv2d` (que en realidad es **correlación cruzada**: el kernel no se voltea).\n\n- Aplica `padding` de ceros alrededor (`np.pad`).\n- Devuelve un array de forma `((H + 2p − k)//s + 1, (W + 2p − k)//s + 1)`.\n- Sin bucles de Python: usa `sliding_window_view` y luego toma cada `stride`.\n",
      "inicial": "import numpy as np\nfrom numpy.lib.stride_tricks import sliding_window_view\n\ndef conv2d(imagen, kernel, stride=1, padding=0):\n    pass\n",
      "pruebas": [
       [
        "Caso simple",
        "img = np.arange(16.0).reshape(4, 4)\nk = np.array([[1.0, 0], [0, -1]])\nr = conv2d(img, k)\nassert r.shape == (3, 3) and np.allclose(r, -5), r"
       ],
       [
        "Padding mantiene el tamaño",
        "img = np.random.default_rng(0).normal(size=(6, 7))\nassert conv2d(img, np.ones((3, 3)), padding=1).shape == (6, 7)"
       ],
       [
        "Stride 2",
        "img = np.random.default_rng(1).normal(size=(9, 9))\nr = conv2d(img, np.ones((3, 3)), stride=2)\nassert r.shape == (4, 4) and np.isclose(r[1, 2], img[2:5, 4:7].sum())"
       ],
       [
        "Coincide con implementación directa",
        "rng = np.random.default_rng(2)\nimg = rng.normal(size=(8, 10)); k = rng.normal(size=(3, 3))\np = np.pad(img, 1)\nref = np.array([[(p[i:i+3, j:j+3] * k).sum() for j in range(0, 10, 2)] for i in range(0, 8, 2)])\nassert np.allclose(conv2d(img, k, stride=2, padding=1), ref)"
       ]
      ],
      "pistas": [
       "`sliding_window_view(x, (k, k))` tiene forma `(H−k+1, W−k+1, k, k)`.",
       "El stride es slicing `[::s, ::s]` sobre los dos primeros ejes.",
       "Multiplica las ventanas por el kernel (broadcasting) y suma sobre los ejes del kernel. `np.einsum` también sirve: [guía](https://numpy.org/doc/stable/reference/generated/numpy.einsum.html)."
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   },
   {
    "id": "dl-atencion",
    "titulo": "Atención y Transformers",
    "nivel": "avanzado",
    "repos": [
     "Tarea-Transformers",
     "SistemaRAGMultimodal"
    ],
    "notebook": "notebooks/ia/04_atencion_transformers.ipynb",
    "concepto": "\n## La idea de la atención\nCada token \"pregunta\" (**query**) a todos los demás (**keys**) qué tan relevantes son y combina sus **values** según esa relevancia:\n\n`Atención(Q, K, V) = softmax(Q·Kᵀ / √d_k) · V`\n\n- Dividir por `√d_k` evita que los productos punto crezcan con la dimensión y saturen el softmax.\n- **Máscara causal**: en modelos generativos (GPT), un token no puede ver los futuros → se pone `−∞` en esas posiciones antes del softmax.\n- **Multi-head**: varias atenciones en paralelo con proyecciones distintas, luego se concatenan.\n\n## El bloque Transformer\nAtención multi-cabeza → suma residual + LayerNorm → red feed-forward → suma residual + LayerNorm. Más **codificación posicional** porque la atención no conoce el orden.\n\n## Familias\n- **Encoder** (BERT): entiende texto; clasificación, embeddings.\n- **Decoder** (GPT, Llama, Claude): genera texto.\n- **Encoder-decoder** (T5): traducción, resumen.\n\nEn Tarea-Transformers usaste Hugging Face (`transformers`, `datasets`) para fine-tuning. En el notebook vas a usar `pipeline`, tokenizers y el `Trainer`.\n",
    "ejemplo": "\nimport numpy as np\n\ntokens = [\"el\", \"gato\", \"duerme\"]\nrng = np.random.default_rng(0)\nX = rng.normal(size=(3, 4))             # embeddings de 3 tokens, dimensión 4\nscores = X @ X.T / np.sqrt(4)\nmascara = np.triu(np.ones((3, 3), dtype=bool), k=1)\nscores = np.where(mascara, -np.inf, scores)\npesos = np.exp(scores - scores.max(axis=1, keepdims=True))\npesos /= pesos.sum(axis=1, keepdims=True)\nprint(np.round(pesos, 3))               # triangular inferior: nadie mira al futuro\n",
    "recursos": [
     [
      "Paper: Attention Is All You Need (Vaswani et al., 2017)",
      "https://arxiv.org/abs/1706.03762"
     ],
     [
      "The Illustrated Transformer (Jay Alammar)",
      "https://jalammar.github.io/illustrated-transformer/"
     ],
     [
      "The Annotated Transformer (Harvard NLP)",
      "https://nlp.seas.harvard.edu/annotated-transformer/"
     ],
     [
      "Hugging Face LLM Course (gratis, en español)",
      "https://huggingface.co/learn/llm-course/es/chapter1/1"
     ],
     [
      "Karpathy: Let's build GPT from scratch (video)",
      "https://www.youtube.com/watch?v=kCc8FmEb1nY"
     ],
     [
      "torch.nn.functional.scaled_dot_product_attention",
      "https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html"
     ]
    ],
    "practicaTexto": "Calentamiento: atención escalada con máscara en NumPy. En el notebook la compararás con `F.scaled_dot_product_attention`, armarás multi-head y harás fine-tuning ligero con Hugging Face.",
    "ejercicios": [
     {
      "id": "dl-att-1",
      "titulo": "Scaled dot-product attention",
      "enunciado": "\nImplementa `atencion(Q, K, V, causal=False)` en NumPy:\n\n- `Q` tiene forma `(..., n_q, d)`, `K` `(..., n_k, d)`, `V` `(..., n_k, d_v)`: puede haber dimensiones extra al inicio (lote, cabezas).\n- Devuelve `(salida, pesos)` con `salida` de forma `(..., n_q, d_v)` y `pesos` `(..., n_q, n_k)`.\n- Si `causal=True`, la posición `i` solo puede atender a posiciones `j <= i` (asume `n_q == n_k`).\n- Softmax estable. Sin bucles.\n",
      "inicial": "import numpy as np\n\ndef atencion(Q, K, V, causal=False):\n    pass\n",
      "pruebas": [
       [
        "Formas con lote y cabezas",
        "rng = np.random.default_rng(0)\nQ = rng.normal(size=(2, 4, 5, 8)); K = rng.normal(size=(2, 4, 6, 8)); V = rng.normal(size=(2, 4, 6, 3))\ns, p = atencion(Q, K, V)\nassert s.shape == (2, 4, 5, 3) and p.shape == (2, 4, 5, 6)\nassert np.allclose(p.sum(-1), 1)"
       ],
       [
        "Valores correctos",
        "rng = np.random.default_rng(1)\nQ, K, V = rng.normal(size=(3, 4)), rng.normal(size=(5, 4)), rng.normal(size=(5, 2))\nz = Q @ K.T / 2.0\nw = np.exp(z - z.max(1, keepdims=True)); w /= w.sum(1, keepdims=True)\ns, p = atencion(Q, K, V)\nassert np.allclose(p, w) and np.allclose(s, w @ V)"
       ],
       [
        "Máscara causal",
        "rng = np.random.default_rng(2)\nX = rng.normal(size=(4, 4))\ns, p = atencion(X, X, X, causal=True)\nassert np.allclose(np.triu(p, 1), 0) and np.allclose(p[0], [1, 0, 0, 0])"
       ],
       [
        "Estable con valores grandes",
        "Q = np.array([[100.0, 100.0]]); K = np.array([[100.0, 100.0], [-100.0, -100.0]])\ns, p = atencion(Q, K, np.eye(2))\nassert np.isfinite(p).all() and np.allclose(p, [[1, 0]])"
       ]
      ],
      "pistas": [
       "Para transponer solo las dos últimas dimensiones revisa `np.swapaxes`. El operador `@` hace producto matricial por lotes.",
       "Para la máscara causal revisa `np.triu` y su parámetro `k`. ¿Qué valor, antes del softmax, hace que un peso quede en 0?"
      ],
      "etiquetas": [
       "vector"
      ]
     }
    ]
   },
   {
    "id": "dl-rag",
    "titulo": "Embeddings y RAG (Retrieval-Augmented Generation)",
    "nivel": "avanzado",
    "repos": [
     "SistemaRAGMultimodal"
    ],
    "notebook": "notebooks/ia/05_embeddings_rag.ipynb",
    "concepto": "\n## ¿Qué es RAG?\nUn LLM no conoce tus documentos. RAG (tu **SistemaRAGMultimodal**) le pasa en el prompt los fragmentos relevantes:\n\n1. **Ingesta**: extraer texto (PyMuPDF), dividir en **chunks** con solapamiento, calcular **embeddings** (sentence-transformers) y guardarlos en una base vectorial (Qdrant).\n2. **Recuperación**: embebir la pregunta y buscar los k chunks más **similares** (coseno).\n3. **Generación**: armar el prompt con esos chunks + la pregunta y pedir al LLM que responda **citando** las fuentes.\n\n## Similitud coseno\n`cos(a, b) = a·b / (‖a‖·‖b‖)`. Si normalizas los vectores a norma 1, es solo un producto punto → `matriz_documentos @ consulta` da todas las similitudes de una vez.\n\n## Decisiones que importan\n- Tamaño de chunk y solapamiento (demasiado pequeño pierde contexto; demasiado grande diluye).\n- Búsqueda **híbrida** (vectorial + palabras clave BM25) y **re-ranking**.\n- Evaluación: ¿el chunk correcto está en el top-k? (*recall@k*), ¿la respuesta es fiel al contexto?\n- Índices aproximados (HNSW) cuando hay millones de vectores.\n",
    "ejemplo": "\nimport numpy as np\n\ndocs = np.array([[0.9, 0.1, 0.0], [0.1, 0.9, 0.2], [0.7, 0.3, 0.1]])\nconsulta = np.array([1.0, 0.0, 0.0])\n\ndocs_n = docs / np.linalg.norm(docs, axis=1, keepdims=True)\nq_n = consulta / np.linalg.norm(consulta)\nsim = docs_n @ q_n\nprint(sim.round(3), \"-> orden:\", np.argsort(-sim))\n\ntexto = \"abcdefghijklmnopqrstuvwxyz\"\nprint([texto[i:i + 10] for i in range(0, len(texto), 10 - 3)])   # chunks de 10 con solape 3\n",
    "recursos": [
     [
      "Paper: Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al., 2020)",
      "https://arxiv.org/abs/2005.11401"
     ],
     [
      "Paper: Sentence-BERT (Reimers & Gurevych, 2019)",
      "https://arxiv.org/abs/1908.10084"
     ],
     [
      "Sentence Transformers: documentación",
      "https://sbert.net/"
     ],
     [
      "Qdrant: documentación",
      "https://qdrant.tech/documentation/"
     ],
     [
      "Anthropic: Contextual Retrieval",
      "https://www.anthropic.com/news/contextual-retrieval"
     ],
     [
      "Paper: HNSW — Efficient and robust approximate nearest neighbor search (2016)",
      "https://arxiv.org/abs/1603.09320"
     ]
    ],
    "practicaTexto": "Calentamiento: chunking con solapamiento y recuperación top-k vectorizada. En el notebook usarás sentence-transformers para embeber, evaluarás recall@k y armarás el prompt final.",
    "ejercicios": [
     {
      "id": "dl-rag-1",
      "titulo": "Chunking y recuperación top-k",
      "enunciado": "\n1. `dividir(texto, tamano, solape)`: divide el texto en **palabras** (separadas por espacios) y devuelve una lista de chunks (cadenas) de `tamano` palabras, donde cada chunk comparte `solape` palabras con el anterior. El último chunk puede ser más corto, pero no generes un chunk que solo repita palabras del anterior. Si `solape >= tamano`, lanza `ValueError`.\n\n2. `top_k(embeddings, consulta, k)`: `embeddings` es `(n, d)` y `consulta` `(d,)`. Devuelve `(indices, similitudes)` de los `k` documentos con mayor **similitud coseno**, ordenados de mayor a menor. Sin bucles.\n",
      "inicial": "import numpy as np\n\ndef dividir(texto, tamano, solape):\n    pass\n\n\ndef top_k(embeddings, consulta, k):\n    pass\n",
      "pruebas": [
       [
        "dividir",
        "t = ' '.join(f'p{i}' for i in range(10))\nr = dividir(t, 4, 1)\nassert r == ['p0 p1 p2 p3', 'p3 p4 p5 p6', 'p6 p7 p8 p9'], r"
       ],
       [
        "dividir: último chunk corto",
        "t = ' '.join(f'p{i}' for i in range(7))\nassert dividir(t, 4, 2) == ['p0 p1 p2 p3', 'p2 p3 p4 p5', 'p4 p5 p6'], dividir(t, 4, 2)"
       ],
       [
        "dividir: solape inválido",
        "try:\n    dividir('a b c', 2, 2); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"
       ],
       [
        "top_k",
        "E = np.array([[1.0, 0], [0, 1.0], [1.0, 1.0], [-1.0, 0]])\ni, s = top_k(E, np.array([2.0, 0.1]), 2)\nassert list(i) == [0, 2] and np.allclose(s, [np.cos(np.arctan(0.05)), np.cos(np.pi / 4 - np.arctan(0.05))]), (i, s)"
       ],
       [
        "top_k no depende de la norma",
        "rng = np.random.default_rng(0)\nE = rng.normal(size=(50, 8)); q = rng.normal(size=8)\ni1, _ = top_k(E, q, 5); i2, _ = top_k(E * rng.uniform(1, 100, (50, 1)), q * 7, 5)\nassert list(i1) == list(i2)"
       ]
      ],
      "pistas": [
       "El paso entre inicios de chunk es `tamano − solape`.",
       "Detente cuando el chunk actual ya llegó al final del texto.",
       "Normaliza filas y consulta; luego ordena las similitudes de mayor a menor con `argsort` y quédate con k."
      ]
     }
    ]
   }
  ]
 }
];
