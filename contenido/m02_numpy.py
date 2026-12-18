"""Módulo 2 · NumPy (común a las dos rutas)."""

MODULO = {
    "id": "numpy",
    "titulo": "NumPy",
    "icono": "🔢",
    "lecciones": [
        {
            "id": "np-arrays",
            "titulo": "Arrays: creación, forma, indexación y máscaras",
            "nivel": "basico",
            "repos": ["Statistical-Data-Analysis-with-Python", "PENGWIN_PelvicFracSeg", "lluvia-valle-kan"],
            "concepto": r"""
## ¿Por qué NumPy?
Un `ndarray` guarda datos **homogéneos** en un bloque contiguo de memoria. Las operaciones corren en C, sin el costo del intérprete por elemento. Pandas, scikit-learn y PyTorch están construidos sobre esta idea.

## Atributos clave
`a.shape` (forma), `a.ndim` (número de ejes), `a.dtype` (tipo), `a.size` (elementos).

## Crear arrays
`np.array(lista)`, `np.zeros((3, 4))`, `np.ones`, `np.full`, `np.arange(0, 10, 2)`, `np.linspace(0, 1, 5)`, `np.eye(n)`, `rng = np.random.default_rng(42)`.

## Indexación
- `a[i, j]` (no `a[i][j]`), slicing por eje: `a[1:, ::2]`.
- Un **slice es una vista**: modificarlo modifica el original. Usa `.copy()` si necesitas independencia.
- **Indexación booleana** (máscaras): `a[a > 0]` devuelve una copia con los elementos que cumplen. Combina con `&`, `|`, `~` y **paréntesis**: `a[(a > 0) & (a < 10)]`.
- **Fancy indexing**: `a[[0, 2, 4]]` toma posiciones arbitrarias.

## Cambiar forma
`reshape(filas, -1)` (el `-1` se calcula solo), `ravel()`, `a.T`, `np.newaxis` / `None` para agregar ejes, `np.concatenate`, `np.stack`, `np.vstack`.
""",
            "ejemplo": r"""
import numpy as np

notas = np.array([[4.5, 3.2, 2.8],
                  [3.9, 4.1, 4.7],
                  [2.0, 3.5, 3.0]])
print(notas.shape, notas.ndim, notas.dtype)

print(notas[1, 2], notas[:, 0], notas[-1])   # elemento, columna, última fila
vista = notas[:2, :2]
vista[0, 0] = 0          # ¡modifica notas!
print(notas[0])

mascara = notas >= 3.0
print(mascara)
print("aprobadas:", notas[mascara])
print("cuántas por estudiante:", mascara.sum(axis=1))

v = np.arange(12)
print(v.reshape(3, -1))
print(v[[0, 5, 11]])
""",
            "recursos": [
                ["NumPy: the absolute basics for beginners", "https://numpy.org/doc/stable/user/absolute_beginners.html"],
                ["Indexing on ndarrays (guía oficial)", "https://numpy.org/doc/stable/user/basics.indexing.html"],
                ["Copies and views", "https://numpy.org/doc/stable/user/basics.copies.html"],
                ["Paper: Array programming with NumPy (Nature, 2020)", "https://www.nature.com/articles/s41586-020-2649-2"],
                ["From Python to NumPy (Nicolas Rougier, libro libre)", "https://www.labri.fr/perso/nrougier/from-python-to-numpy/"],
            ],
            "ejercicios": [
                {
                    "id": "np-arr-1",
                    "titulo": "Tablero con borde",
                    "enunciado": r"""
Escribe `tablero(n)` que devuelva un array `n × n` de enteros con **1 en todo el borde** y **0 en el interior**. Sin bucles.

```
tablero(4) ->
[[1 1 1 1]
 [1 0 0 1]
 [1 0 0 1]
 [1 1 1 1]]
```
""",
                    "inicial": "import numpy as np\n\ndef tablero(n):\n    pass\n",
                    "pruebas": [
                        ["n = 4", "r = tablero(4)\nesperado = np.array([[1,1,1,1],[1,0,0,1],[1,0,0,1],[1,1,1,1]])\nassert isinstance(r, np.ndarray), 'debe devolver un ndarray'\nassert np.array_equal(r, esperado), f'obtuve\\n{r}'"],
                        ["n = 2 (todo borde)", "assert np.array_equal(tablero(2), np.ones((2, 2)))"],
                        ["dtype entero", "assert np.issubdtype(tablero(3).dtype, np.integer), f'dtype={tablero(3).dtype}'"],
                        ["Forma correcta", "assert tablero(7).shape == (7, 7) and tablero(7).sum() == 24"],
                    ],
                    "pistas": [
                        "Empieza con un array lleno de unos (o de ceros) y modifica una región con slicing.",
                        "El interior son las filas y columnas de la segunda a la penúltima: `1:-1`.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-arr-2",
                    "titulo": "Limpiar lecturas con máscaras",
                    "enunciado": r"""
Recibes un array de lecturas de un sensor. Los valores negativos y los mayores a `500` son errores.

Escribe `limpiar(lecturas)` que devuelva una tupla `(limpio, n_invalidas)`:
- `limpio`: **nuevo** array `float` igual al original pero con los inválidos reemplazados por `np.nan`,
- `n_invalidas`: cuántos había.

No modifiques el array de entrada y no uses bucles.
""",
                    "inicial": "import numpy as np\n\ndef limpiar(lecturas):\n    pass\n",
                    "pruebas": [
                        ["Reemplaza inválidos", "r, n = limpiar(np.array([10, -1, 600, 0, 500]))\nassert n == 2, f'n={n}'\nnp.testing.assert_array_equal(r, [10, np.nan, np.nan, 0, 500])"],
                        ["Devuelve float", "r, _ = limpiar(np.array([1, 2]))\nassert r.dtype.kind == 'f', f'dtype={r.dtype}'"],
                        ["No modifica la entrada", "a = np.array([5.0, -3.0])\nlimpiar(a)\nassert a[1] == -3.0, 'modificaste el array original'"],
                        ["n es int", "_, n = limpiar(np.array([-1, -2]))\nassert int(n) == n == 2"],
                    ],
                    "pistas": [
                        "Crea una máscara booleana combinando dos condiciones con `|` (y paréntesis).",
                        "`astype(float)` crea una copia nueva, y además permite guardar `nan`.",
                        "Sumar una máscara booleana cuenta los `True`.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-arr-3",
                    "titulo": "De días a semanas",
                    "enunciado": r"""
`diario` es un array 1D con la lluvia de `7 × k` días consecutivos que empiezan un lunes.

Escribe `resumen_semanal(diario)` que devuelva `(total_por_semana, dia_mas_lluvioso)`:
- `total_por_semana`: array de `k` elementos con la suma de cada semana,
- `dia_mas_lluvioso`: índice (0 = lunes … 6 = domingo) del día de la semana con mayor **promedio** a lo largo de todas las semanas (como `int` de Python).
""",
                    "inicial": "import numpy as np\n\ndef resumen_semanal(diario):\n    pass\n",
                    "pruebas": [
                        ["Dos semanas", "d = np.array([1,0,0,5,0,0,2,  3,0,0,1,0,0,2])\ntot, dia = resumen_semanal(d)\nnp.testing.assert_array_equal(tot, [8, 6])\nassert dia == 3, f'dia={dia}'"],
                        ["dia es int de Python", "_, dia = resumen_semanal(np.arange(14))\nassert type(dia) is int, f'tipo {type(dia)}'"],
                        ["Domingo más lluvioso", "_, dia = resumen_semanal(np.tile([0,0,0,0,0,0,9], 4))\nassert dia == 6"],
                    ],
                    "pistas": [
                        "Cambia la forma a `(semanas, 7)`: cada fila es una semana y cada columna un día.",
                        "Las agregaciones aceptan `axis=`: ¿sobre qué eje sumas para obtener totales por semana y sobre cuál promedias para los días?",
                        "`argmax` te da la posición del máximo. Conviértelo con `int()`.",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
        {
            "id": "np-vectorizacion",
            "titulo": "Vectorización, broadcasting y agregaciones",
            "nivel": "basico",
            "repos": ["Statistical-Data-Analysis-with-Python", "Logistics-Delivery-Prediction-Platform"],
            "concepto": r"""
## Vectorizar = pensar en arrays completos
En vez de `for x in a: ...` escribes la operación sobre todo el array: `a * 2 + 1`, `np.sqrt(a)`, `np.exp(a)`. Las funciones elemento a elemento se llaman **ufuncs**.

## Agregaciones y el parámetro `axis`
`sum`, `mean`, `std`, `min`, `max`, `argmin`, `argmax`, `cumsum`, `percentile`.
- `axis=0` colapsa las **filas** (resultado: una cifra por columna).
- `axis=1` colapsa las **columnas** (una cifra por fila).
- `keepdims=True` conserva el eje con tamaño 1: muy útil para broadcasting.
- Versiones que ignoran NaN: `np.nanmean`, `np.nansum`…

## Broadcasting
NumPy alinea las formas **desde la derecha**; dos dimensiones son compatibles si son iguales o una es 1. Ejemplos:
- `(5, 3) - (3,)` → resta un vector a cada fila.
- `(5, 1) * (1, 4)` → produce `(5, 4)`.
- `(n, 1, d) - (1, m, d)` → `(n, m, d)`: todas las parejas de puntos. ¡Así se calculan distancias sin bucles!

## Elegir valores
`np.where(cond, a, b)`, `np.select([c1, c2], [v1, v2], default)`, `np.clip(a, lo, hi)`.
""",
            "ejemplo": r"""
import numpy as np

precios = np.array([[10.0, 12.0, 9.0],
                    [20.0, 18.0, 25.0]])
iva = np.array([0.19, 0.05, 0.0])          # uno por producto (columna)

print(precios * (1 + iva))                  # broadcasting (2,3) * (3,)
print(precios.mean(axis=0), precios.mean(axis=1))
print(precios.max(axis=1, keepdims=True).shape)

# tabla de multiplicar con broadcasting
filas = np.arange(1, 4)[:, None]    # (3, 1)
cols = np.arange(1, 5)[None, :]     # (1, 4)
print(filas * cols)

temps = np.array([12, 25, 31, 18])
print(np.where(temps > 20, "calor", "fresco"))
print(np.select([temps < 15, temps < 28], ["frío", "templado"], "caliente"))
""",
            "recursos": [
                ["Broadcasting (guía oficial)", "https://numpy.org/doc/stable/user/basics.broadcasting.html"],
                ["Universal functions (ufunc)", "https://numpy.org/doc/stable/reference/ufuncs.html"],
                ["Python Data Science Handbook: Computation on Arrays — Broadcasting", "https://jakevdp.github.io/PythonDataScienceHandbook/02.05-computation-on-arrays-broadcasting.html"],
                ["100 NumPy exercises (repo)", "https://github.com/rougier/numpy-100"],
            ],
            "ejercicios": [
                {
                    "id": "np-vec-1",
                    "titulo": "Estandarizar columnas (z-score)",
                    "enunciado": r"""
Escribe `estandarizar(X)` que reciba una matriz `(n, d)` y devuelva una nueva donde **cada columna** tenga media 0 y desviación estándar 1 (desviación poblacional, `ddof=0`).

Si una columna tiene desviación 0 (constante), esa columna debe quedar en **ceros** (no `nan`). Sin bucles.

*Es lo que hace `StandardScaler` de scikit-learn, que usaste en Logistics.*
""",
                    "inicial": "import numpy as np\n\ndef estandarizar(X):\n    pass\n",
                    "pruebas": [
                        ["Media 0 y std 1", "rng = np.random.default_rng(0)\nX = rng.normal(5, 3, size=(100, 4))\nZ = estandarizar(X)\nassert np.allclose(Z.mean(axis=0), 0), Z.mean(axis=0)\nassert np.allclose(Z.std(axis=0), 1), Z.std(axis=0)"],
                        ["Columna constante -> ceros", "X = np.array([[1.0, 7.0], [3.0, 7.0], [5.0, 7.0]])\nZ = estandarizar(X)\nassert not np.isnan(Z).any(), 'hay nan'\nassert np.allclose(Z[:, 1], 0)"],
                        ["Valores concretos", "Z = estandarizar(np.array([[1.0], [3.0]]))\nassert np.allclose(Z.ravel(), [-1, 1]), Z.ravel()"],
                        ["No modifica la entrada", "X = np.array([[1.0], [3.0]])\nestandarizar(X)\nassert X[0, 0] == 1.0"],
                    ],
                    "pistas": [
                        "Calcula la media y la desviación por columna (¿qué `axis`?). El broadcasting resta la media a cada fila automáticamente.",
                        "Para evitar dividir entre 0: `np.where` puede reemplazar las desviaciones 0 por 1 (el numerador ya será 0).",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-vec-2",
                    "titulo": "Matriz de distancias sin bucles",
                    "enunciado": r"""
Escribe `distancias(A, B)` que reciba `A` de forma `(n, d)` y `B` de forma `(m, d)` y devuelva la matriz `(n, m)` de **distancias euclidianas** entre cada punto de `A` y cada punto de `B`.

Prohibido usar bucles y `scipy`. Debe calcular 1000 × 1000 puntos en menos de 2 s.

*Esto es el corazón de KNN, de K-means y de la búsqueda de vecinos en tu sistema RAG.*
""",
                    "inicial": "import numpy as np\n\ndef distancias(A, B):\n    pass\n",
                    "pruebas": [
                        ["Caso pequeño", "A = np.array([[0, 0], [3, 4]])\nB = np.array([[0, 0], [6, 8], [3, 0]])\nD = distancias(A, B)\nassert D.shape == (2, 3), f'forma {D.shape}'\nassert np.allclose(D, [[0, 10, 3], [5, 5, 4]]), D"],
                        ["Coincide con cálculo directo", "rng = np.random.default_rng(1)\nA, B = rng.random((5, 3)), rng.random((4, 3))\nesperado = np.array([[np.linalg.norm(a - b) for b in B] for a in A])\nassert np.allclose(distancias(A, B), esperado)"],
                        ["Rendimiento 1000 x 1000", "import time\nrng = np.random.default_rng(2)\nA, B = rng.random((1000, 8)), rng.random((1000, 8))\nt = time.time(); D = distancias(A, B)\nassert D.shape == (1000, 1000) and time.time() - t < 2"],
                    ],
                    "pistas": [
                        "Agrega ejes con `None` para que las formas sean `(n, 1, d)` y `(1, m, d)`.",
                        "Resta, eleva al cuadrado, suma sobre el último eje y saca raíz. O busca `np.linalg.norm` con `axis`.",
                        "Reto extra: hay una versión que no crea el array `(n, m, d)` usando la identidad ‖a−b‖² = ‖a‖² + ‖b‖² − 2a·b.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-vec-3",
                    "titulo": "One-hot encoding",
                    "enunciado": r"""
Escribe `one_hot(etiquetas, n_clases=None)` que reciba un array 1D de enteros `0..k-1` y devuelva una matriz `(n, n_clases)` de enteros con un 1 en la columna de su clase. Si `n_clases` es `None`, usa `max + 1`. Sin bucles.

```
one_hot(np.array([2, 0, 1])) ->
[[0 0 1]
 [1 0 0]
 [0 1 0]]
```
""",
                    "inicial": "import numpy as np\n\ndef one_hot(etiquetas, n_clases=None):\n    pass\n",
                    "pruebas": [
                        ["Ejemplo", "r = one_hot(np.array([2, 0, 1]))\nassert np.array_equal(r, [[0,0,1],[1,0,0],[0,1,0]]), r"],
                        ["n_clases explícito", "assert one_hot(np.array([0, 1]), 4).shape == (2, 4)"],
                        ["Suma por fila = 1", "r = one_hot(np.random.default_rng(0).integers(0, 5, 50))\nassert (r.sum(axis=1) == 1).all()"],
                    ],
                    "pistas": [
                        "Una forma: crear una matriz de ceros y usar fancy indexing con dos arrays de índices (filas y columnas).",
                        "Otra forma: indexar las filas de `np.eye(n_clases)` con las etiquetas.",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
        {
            "id": "np-algebra",
            "titulo": "Álgebra lineal y aleatoriedad reproducible",
            "nivel": "intermedio",
            "repos": ["Statistical-Data-Analysis-with-Python", "Estadistica", "lluvia-valle-kan"],
            "concepto": r"""
## Producto matricial
`A @ B` (o `np.matmul`). `*` es elemento a elemento. `np.dot` para vectores.

## `np.linalg`
- `solve(A, b)` resuelve `Ax = b` (mejor que invertir: más estable y rápido).
- `inv`, `det`, `norm`, `eig`, `svd`.
- `lstsq(X, y)` resuelve **mínimos cuadrados**: la base de la regresión lineal. Para ajustar `y ≈ m·x + b` armas la **matriz de diseño** `X = [x, 1]`.

## Aleatoriedad moderna
```python
rng = np.random.default_rng(42)       # generador con semilla
rng.normal(0, 1, size=1000)
rng.integers(0, 10, size=5)
rng.choice(arr, size=3, replace=False)
rng.permutation(n)
```
La API vieja (`np.random.seed`, `np.random.rand`) usa un estado **global**; la nueva es reproducible y segura para paralelismo. En tus notebooks de PyTorch usaste `torch.manual_seed`: es la misma idea.

## Monte Carlo
Estimar una cantidad simulando muchos experimentos aleatorios y promediando. Vectorizado, simular un millón de casos toma milisegundos.
""",
            "ejemplo": r"""
import numpy as np

A = np.array([[3.0, 1.0], [1.0, 2.0]])
b = np.array([9.0, 8.0])
x = np.linalg.solve(A, b)
print(x, A @ x)

rng = np.random.default_rng(7)
print(rng.integers(1, 7, size=10))                 # 10 dados
print(rng.choice(["a", "b", "c"], size=2, replace=False))

# Monte Carlo: probabilidad de que la suma de 2 dados sea 7
dados = rng.integers(1, 7, size=(200_000, 2))
print((dados.sum(axis=1) == 7).mean(), 1 / 6)

# mismas semillas -> mismos números
print(np.random.default_rng(1).random(3), np.random.default_rng(1).random(3))
""",
            "recursos": [
                ["numpy.linalg (referencia)", "https://numpy.org/doc/stable/reference/routines.linalg.html"],
                ["Random Generator (API moderna)", "https://numpy.org/doc/stable/reference/random/generator.html"],
                ["NEP 19: por qué cambió la API aleatoria", "https://numpy.org/neps/nep-0019-rng-policy.html"],
                ["3Blue1Brown: Essence of linear algebra (video)", "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"],
                ["Mathematics for Machine Learning (libro libre)", "https://mml-book.github.io/"],
            ],
            "ejercicios": [
                {
                    "id": "np-alg-1",
                    "titulo": "Regresión lineal con mínimos cuadrados",
                    "enunciado": r"""
Escribe `ajustar_recta(x, y)` que devuelva `(pendiente, intercepto)` de la recta de mínimos cuadrados `y ≈ pendiente·x + intercepto`, como `float`.

Luego escribe `r2(x, y, pendiente, intercepto)` que devuelva el coeficiente de determinación R².

No uses `np.polyfit` ni scikit-learn: arma la matriz de diseño y usa `np.linalg`.
""",
                    "inicial": "import numpy as np\n\ndef ajustar_recta(x, y):\n    pass\n\n\ndef r2(x, y, pendiente, intercepto):\n    pass\n",
                    "pruebas": [
                        ["Recta exacta", "m, b = ajustar_recta(np.array([0, 1, 2, 3]), np.array([1, 3, 5, 7]))\nassert np.isclose(m, 2) and np.isclose(b, 1), (m, b)"],
                        ["Datos con ruido", "rng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 200)\ny = 3.5 * x - 2 + rng.normal(0, 0.5, 200)\nm, b = ajustar_recta(x, y)\nassert abs(m - 3.5) < 0.05 and abs(b + 2) < 0.2, (m, b)"],
                        ["R² perfecto = 1", "x = np.arange(5.0)\nassert np.isclose(r2(x, 2 * x + 1, 2, 1), 1.0)"],
                        ["R² con ruido", "rng = np.random.default_rng(3)\nx = np.arange(50.0); y = x + rng.normal(0, 5, 50)\nm, b = ajustar_recta(x, y)\nesperado = 1 - ((y - (m*x+b))**2).sum() / ((y - y.mean())**2).sum()\nassert np.isclose(r2(x, y, m, b), esperado)"],
                    ],
                    "pistas": [
                        "La matriz de diseño tiene una columna con `x` y otra columna de unos. Mira `np.column_stack` o `np.vstack(...).T`.",
                        "`np.linalg.lstsq(X, y, rcond=None)` devuelve una tupla: la solución es el primer elemento.",
                        "R² = 1 − (suma de residuos al cuadrado) / (suma de (y − media)²).",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-alg-2",
                    "titulo": "Monte Carlo reproducible",
                    "enunciado": r"""
Escribe `estimar_pi(n, semilla)` que estime π lanzando `n` puntos uniformes en el cuadrado `[0,1]×[0,1]` y contando cuántos caen dentro del cuarto de círculo de radio 1. Usa `np.random.default_rng(semilla)` y **genera todos los puntos de una vez** con `rng.random((n, 2))`.

Debe ser reproducible: misma semilla → mismo resultado.
""",
                    "inicial": "import numpy as np\n\ndef estimar_pi(n, semilla):\n    pass\n",
                    "pruebas": [
                        ["Precisión con 1 millón de puntos", "r = estimar_pi(1_000_000, 0)\nassert abs(r - np.pi) < 0.01, r"],
                        ["Reproducible", "assert estimar_pi(1000, 5) == estimar_pi(1000, 5)"],
                        ["Valor exacto con la semilla 42", "rng = np.random.default_rng(42)\np = rng.random((10000, 2))\nesperado = 4 * ((p ** 2).sum(axis=1) <= 1).mean()\nassert np.isclose(estimar_pi(10000, 42), esperado), 'usa rng.random((n, 2)) con default_rng(semilla)'"],
                        ["Rápido", "import time\nt = time.time(); estimar_pi(2_000_000, 1)\nassert time.time() - t < 2"],
                    ],
                    "pistas": [
                        "Un punto (x, y) está dentro si x² + y² ≤ 1.",
                        "La proporción de puntos dentro aproxima el área del cuarto de círculo (π/4).",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
        {
            "id": "np-avanzado",
            "titulo": "NumPy avanzado: IoU y NMS vectorizados",
            "nivel": "avanzado",
            "repos": ["PENGWIN_PelvicFracSeg", "Taller_3_RPN_H-brido_Multi_Objeto"],
            "concepto": r"""
## De tu detección de objetos a NumPy puro
En PENGWIN y en el taller de RPN implementaste detección con un **NMS propio**. Aquí vas a reconstruir esas piezas vectorizadas.

## IoU (Intersection over Union)
Cajas en formato `[x1, y1, x2, y2]`.
- Intersección: esquina superior izquierda = **máximo** de las `x1, y1`; inferior derecha = **mínimo** de las `x2, y2`. Ancho y alto = `max(0, x2 − x1)`.
- IoU = intersección / (área A + área B − intersección).
- Con broadcasting `(n, 1)` vs `(1, m)` obtienes la matriz `(n, m)` de IoU en una sola expresión.

## NMS (Non-Maximum Suppression)
1. Ordena las cajas por puntaje descendente (`argsort()[::-1]`).
2. Toma la mejor, guárdala, y descarta todas las que tengan IoU > umbral con ella.
3. Repite con las restantes.

El bucle externo es inevitable (cada paso depende del anterior), pero el cálculo de IoU dentro debe ser vectorizado.

## Otras herramientas avanzadas
- `np.einsum("ij,jk->ik", A, B)`: notación de Einstein (lo usaste en PENGWIN).
- `np.lib.stride_tricks.sliding_window_view(a, k)`: ventanas sin copiar memoria.
- `np.argpartition` para top-k sin ordenar todo.
""",
            "ejemplo": r"""
import numpy as np
from numpy.lib.stride_tricks import sliding_window_view

a = np.arange(10)
ventanas = sliding_window_view(a, 3)
print(ventanas)               # (8, 3) sin copiar datos
print(ventanas.mean(axis=1))  # media móvil

A = np.arange(6).reshape(2, 3)
B = np.arange(12).reshape(3, 4)
print(np.allclose(np.einsum("ij,jk->ik", A, B), A @ B))
print(np.einsum("ii->", np.eye(4)))       # traza

puntajes = np.array([0.1, 0.9, 0.4, 0.75, 0.3])
top2 = np.argpartition(puntajes, -2)[-2:]
print(top2, np.sort(puntajes)[-2:])

# área de cajas [x1, y1, x2, y2]
cajas = np.array([[0, 0, 2, 2], [1, 1, 4, 3]])
print((cajas[:, 2] - cajas[:, 0]) * (cajas[:, 3] - cajas[:, 1]))
""",
            "recursos": [
                ["torchvision.ops.nms (para comparar con tu versión)", "https://pytorch.org/vision/stable/generated/torchvision.ops.nms.html"],
                ["Paper: Faster R-CNN (RPN + NMS)", "https://arxiv.org/abs/1506.01497"],
                ["numpy.einsum (referencia)", "https://numpy.org/doc/stable/reference/generated/numpy.einsum.html"],
                ["sliding_window_view (referencia)", "https://numpy.org/doc/stable/reference/generated/numpy.lib.stride_tricks.sliding_window_view.html"],
                ["Intersection over Union explicado (PyImageSearch)", "https://pyimagesearch.com/2016/11/07/intersection-over-union-iou-for-object-detection/"],
            ],
            "ejercicios": [
                {
                    "id": "np-adv-1",
                    "titulo": "Matriz de IoU",
                    "enunciado": r"""
Escribe `iou(A, B)` que reciba cajas `A` de forma `(n, 4)` y `B` de forma `(m, 4)` en formato `[x1, y1, x2, y2]` y devuelva la matriz `(n, m)` de IoU. Sin bucles.
""",
                    "inicial": "import numpy as np\n\ndef iou(A, B):\n    pass\n",
                    "pruebas": [
                        ["Caja consigo misma = 1", "A = np.array([[0, 0, 10, 10]])\nassert np.allclose(iou(A, A), [[1.0]])"],
                        ["Sin intersección = 0", "assert np.allclose(iou(np.array([[0,0,1,1]]), np.array([[2,2,3,3]])), 0)"],
                        ["Caso conocido", "r = iou(np.array([[0, 0, 2, 2]]), np.array([[1, 1, 3, 3], [0, 0, 2, 1]]))\nassert np.allclose(r, [[1/7, 0.5]]), r"],
                        ["Forma (n, m)", "rng = np.random.default_rng(0)\np = rng.random((5, 2)) * 10\nA = np.hstack([p, p + 3])\nassert iou(A, A[:3]).shape == (5, 3)"],
                        ["Simétrica", "rng = np.random.default_rng(1)\np = rng.random((6, 2)) * 10\nA = np.hstack([p, p + rng.random((6, 2)) * 5 + 0.1])\nM = iou(A, A)\nassert np.allclose(M, M.T) and np.allclose(np.diag(M), 1)"],
                    ],
                    "pistas": [
                        "Separa columnas: `A[:, 0]` es x1 de todas las cajas. Con `A[:, None, 0]` obtienes forma `(n, 1)`.",
                        "`np.maximum` y `np.minimum` son elemento a elemento (no confundir con `max`/`min`, que agregan).",
                        "Si las cajas no se tocan, el ancho o alto de la intersección sale negativo. Busca una función de NumPy que recorte valores a un mínimo.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "np-adv-2",
                    "titulo": "Non-Maximum Suppression",
                    "enunciado": r"""
Escribe `nms(cajas, puntajes, umbral=0.5)` que devuelva la **lista de índices** (enteros de Python) de las cajas que se conservan, ordenados por puntaje descendente.

Puedes reutilizar tu idea de IoU (copia tu función `iou` aquí). El único bucle permitido es el `while` externo.
""",
                    "inicial": "import numpy as np\n\ndef nms(cajas, puntajes, umbral=0.5):\n    pass\n",
                    "pruebas": [
                        ["Caso clásico", "c = np.array([[0,0,10,10],[1,1,11,11],[20,20,30,30],[0,0,9,9]], float)\np = np.array([0.9, 0.8, 0.7, 0.6])\nr = nms(c, p, 0.5)\nassert r == [0, 2], f'obtuve {r}'"],
                        ["Umbral alto conserva más", "c = np.array([[0,0,10,10],[1,1,11,11]], float)\nassert nms(c, np.array([0.5, 0.9]), 0.9) == [1, 0]"],
                        ["Devuelve ints de Python", "r = nms(np.array([[0,0,1,1]], float), np.array([1.0]))\nassert r == [0] and type(r[0]) is int"],
                        ["60 cajas aleatorias, umbral 0.3", "rng = np.random.default_rng(4)\np0 = rng.random((60, 2)) * 50\nc = np.hstack([p0, p0 + rng.random((60, 2)) * 20 + 1])\ns = rng.random(60)\nassert nms(c, s, 0.3) == [8, 54, 31, 57, 25, 1, 49, 46, 30, 13, 29, 33, 51, 40, 35, 5, 50, 23, 53, 37, 32, 48, 56, 17, 10, 34, 11, 47, 12, 55, 27, 9, 22, 44, 58, 45, 4, 28, 20, 14]"],
                    ],
                    "pistas": [
                        "Necesitas recorrer los índices de mayor a menor puntaje. Revisa `np.argsort` y cómo invertir un array con slicing.",
                        "En cada vuelta: el primero de `orden` se conserva; calcula su IoU con el resto de una sola vez y filtra con una máscara.",
                        "Detente cuando `orden` quede vacío.",
                    ],
                    "consejos": ["Compara tu resultado con `torchvision.ops.nms` en el notebook de PyTorch: debería coincidir exactamente."],
                },
            ],
        },
    ],
}
