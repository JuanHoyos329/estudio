"""Módulo 6 · Ingeniería de datos: calidad, ETL, orquestación y streaming."""

MODULO = {
    "id": "ingenieria",
    "titulo": "Ingeniería de datos",
    "icono": "🛠️",
    "lecciones": [
        {
            "id": "ing-calidad",
            "titulo": "Calidad de datos: expectativas y validación",
            "nivel": "intermedio",
            "repos": ["Data-Quality-ETL-Pipeline", "Healthcare-Data-Warehouse-ETL-Pipeline", "ETL_Class"],
            "concepto": r"""
## Por qué validar
Un dato malo que entra al warehouse contamina todos los reportes. Por eso se valida **en la frontera** (al extraer y antes de cargar) y se **falla rápido** con un mensaje claro.

## Dimensiones de calidad
| Dimensión | Ejemplo de regla |
|---|---|
| Completitud | `id` nunca nulo |
| Unicidad | `id` sin duplicados |
| Validez | `edad` entre 0 y 120; `correo` cumple un patrón |
| Consistencia | `fecha_fin >= fecha_inicio` |
| Integridad referencial | todo `cliente_id` existe en la dimensión |
| Frescura | el dato más reciente tiene menos de 24 h |

## Great Expectations (lo usaste en Data-Quality-ETL)
Expresa reglas como **expectativas** declarativas (`expect_column_values_to_not_be_null`, `expect_column_values_to_be_between`, …) y genera un reporte con el porcentaje de filas que fallan. Alternativas: **pandera** (esquemas para DataFrames), **Pydantic** (registros), **dbt tests** (en SQL), **Soda**.

## Diseño
- Las reglas son **datos** (una lista de dicts o clases), no `if` regados por el código.
- Cada regla devuelve: nombre, si pasó, cuántas filas fallaron y ejemplos.
- Hay reglas **bloqueantes** (detienen el pipeline) y **de advertencia** (solo se registran).
""",
            "ejemplo": r"""
import pandas as pd

df = pd.DataFrame({"id": [1, 2, 2, 4], "edad": [34, -5, 41, 130], "correo": ["a@x.co", "malo", "c@y.com", None]})

reglas = {
    "id único": ~df.id.duplicated(keep=False),
    "edad válida": df.edad.between(0, 120),
    "correo con @": df.correo.str.contains("@", na=False),
}
for nombre, ok in reglas.items():
    fallas = df.index[~ok].tolist()
    print(f"{nombre:14} {'✔' if ok.all() else '✘'}  filas con problema: {fallas}")
""",
            "recursos": [
                ["Great Expectations: Expectations Gallery", "https://greatexpectations.io/expectations/"],
                ["pandera: validación de DataFrames", "https://pandera.readthedocs.io/en/stable/"],
                ["Pydantic: modelos de datos", "https://docs.pydantic.dev/latest/"],
                ["Paper: Automating Large-Scale Data Quality Verification (Amazon Deequ, VLDB 2018)", "https://www.vldb.org/pvldb/vol11/p1781-schelter.pdf"],
                ["dbt: data tests", "https://docs.getdbt.com/docs/build/data-tests"],
            ],
            "ejercicios": [
                {
                    "id": "ing-cal-1",
                    "titulo": "Motor de expectativas",
                    "enunciado": r"""
Construye un mini Great Expectations. Escribe `validar(df, reglas)` donde `reglas` es una lista de dicts como:

```python
{"tipo": "no_nulo", "columna": "id"}
{"tipo": "unico", "columna": "id"}
{"tipo": "rango", "columna": "edad", "min": 0, "max": 120}
{"tipo": "patron", "columna": "correo", "regex": r"^[^@\s]+@[^@\s]+\.\w+$"}
{"tipo": "en_conjunto", "columna": "ciudad", "valores": ["Cali", "Buga"]}
```

Devuelve una **lista de dicts**, uno por regla y en el mismo orden, con: `regla` (el `tipo`), `columna`, `ok` (bool), `fallas` (int: filas que incumplen) e `indices` (lista con los índices de esas filas).

Reglas de los nulos: en `rango`, `patron` y `en_conjunto` los nulos **no cuentan como falla** (eso es trabajo de `no_nulo`). En `unico`, todas las filas con valor repetido son falla (nulos no). Un `tipo` desconocido debe lanzar `ValueError`.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\nclientes = pd.DataFrame({\n    'id': [1, 2, 2, None, 5],\n    'edad': [34, -1, 41, 29, None],\n    'correo': ['ana@x.co', 'luis@', None, 'eva@y.com', 'juan@z.org'],\n    'ciudad': ['Cali', 'Buga', 'Cali', 'Pasto', None],\n})\nREGLAS = [\n    {'tipo': 'no_nulo', 'columna': 'id'},\n    {'tipo': 'unico', 'columna': 'id'},\n    {'tipo': 'rango', 'columna': 'edad', 'min': 0, 'max': 120},\n    {'tipo': 'patron', 'columna': 'correo', 'regex': r'^[^@\\s]+@[^@\\s]+\\.\\w+$'},\n    {'tipo': 'en_conjunto', 'columna': 'ciudad', 'valores': ['Cali', 'Buga']},\n]\n",
                    "inicial": "def validar(df, reglas):\n    pass\n\n\nfor r in validar(clientes, REGLAS):\n    print(r)\n",
                    "pruebas": [
                        ["Resultado de cada regla", "r = validar(clientes, REGLAS)\nresumen = [(x['regla'], x['ok'], x['fallas'], list(x['indices'])) for x in r]\nassert resumen == [('no_nulo', False, 1, [3]), ('unico', False, 2, [1, 2]), ('rango', False, 1, [1]), ('patron', False, 1, [1]), ('en_conjunto', False, 1, [3])], resumen"],
                        ["Campos de cada resultado", "r = validar(clientes, REGLAS[:1])[0]\nassert set(r) == {'regla', 'columna', 'ok', 'fallas', 'indices'}, set(r)\nassert r['columna'] == 'id'"],
                        ["Tipos de Python", "r = validar(clientes, REGLAS)[1]\nassert type(r['ok']) is bool and type(r['fallas']) is int, (type(r['ok']), type(r['fallas']))"],
                        ["DataFrame limpio pasa todo", "limpio = clientes.iloc[[0]]\nassert all(x['ok'] for x in validar(limpio, REGLAS))"],
                        ["Tipo desconocido", "try:\n    validar(clientes, [{'tipo': 'magia', 'columna': 'id'}]); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                    ],
                    "pistas": [
                        "Para cada regla construye una **máscara booleana de fallas** (True = fila mala). Lo demás (ok, conteo, índices) sale de esa máscara.",
                        "Un diccionario `{tipo: función}` evita una cadena larga de `if/elif` y facilita agregar reglas nuevas.",
                        "Para ignorar nulos: `serie.notna() & ~condicion`. Para patrones: `.str.match(regex)`. Para unicidad: `duplicated(keep=False)`.",
                        "Convierte a tipos de Python con `bool(...)`, `int(...)` y `.tolist()`.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "ing-etl",
            "titulo": "ETL robusto: extracción, transformación y carga idempotente",
            "nivel": "intermedio",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Music-Analytics-ETL-Platform", "ODS3_SUICIDIO_Y_CONSUMO", "datalife"],
            "concepto": r"""
## Separar las tres etapas
En tus repos (Healthcare, Music, ODS3) tenías `extract.py`, `transform.py` y `load.py`. La idea clave:
- **Extract**: traer datos tal cual (API, CSV, BD). Guardar el crudo (*raw/bronze*) permite reprocesar.
- **Transform**: funciones **puras** (`DataFrame → DataFrame`), fáciles de probar con pytest.
- **Load**: escribir en el destino con una estrategia clara.

## Idempotencia
Correr el pipeline **dos veces** con los mismos datos debe dejar el destino **igual** que correrlo una vez. Si no, un reintento de Airflow duplica filas. Estrategias:
- **Upsert** (`INSERT … ON CONFLICT (clave) DO UPDATE`), `MERGE` en otros motores.
- **Borrar e insertar la partición** (`DELETE WHERE fecha = :d` + `INSERT`) dentro de una transacción.
- Claves naturales/únicas en el destino.

## Carga incremental
En vez de recargar todo, se procesa lo nuevo desde una **marca de agua** (*watermark*): el máximo `updated_at` ya cargado.

## JSON anidado
Las APIs devuelven JSON anidado: `pd.json_normalize(registros, record_path=..., meta=..., sep="_")` lo aplana.

## Transacciones
Con `sqlite3`, `with conn:` hace commit al final o rollback si hay excepción.
""",
            "ejemplo": r"""
import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE artistas (id INTEGER PRIMARY KEY, nombre TEXT, oyentes INTEGER)")

def upsert(conn, filas):
    with conn:   # transacción
        conn.executemany(
            "INSERT INTO artistas (id, nombre, oyentes) VALUES (?, ?, ?) "
            "ON CONFLICT(id) DO UPDATE SET nombre = excluded.nombre, oyentes = excluded.oyentes",
            filas)

upsert(conn, [(1, "Shakira", 100), (2, "Karol G", 90)])
upsert(conn, [(2, "Karol G", 95), (3, "Feid", 70)])   # actualiza 2, inserta 3
upsert(conn, [(2, "Karol G", 95), (3, "Feid", 70)])   # idempotente: no cambia nada
print(conn.execute("SELECT * FROM artistas").fetchall())

api = [{"id": 1, "artista": {"nombre": "Shakira", "pais": "CO"}, "canciones": [{"t": "A", "s": 10}, {"t": "B", "s": 7}]}]
print(pd.json_normalize(api, record_path="canciones", meta=["id", ["artista", "nombre"]], sep="_"))
""",
            "recursos": [
                ["SQLite: UPSERT (ON CONFLICT)", "https://www.sqlite.org/lang_upsert.html"],
                ["pandas.json_normalize", "https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html"],
                ["Functional Data Engineering (Maxime Beauchemin, creador de Airflow)", "https://maximebeauchemin.medium.com/functional-data-engineering-a-modern-paradigm-for-batch-data-processing-2327ec32c42a"],
                ["Fundamentals of Data Engineering (Reis & Housley)", "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/"],
                ["sqlite3: transacciones con el gestor de contexto", "https://docs.python.org/es/3/library/sqlite3.html#how-to-use-the-connection-context-manager"],
            ],
            "ejercicios": [
                {
                    "id": "ing-etl-1",
                    "titulo": "Aplanar JSON de una API",
                    "enunciado": r"""
La variable `respuesta_api` (ya cargada) es una lista de dicts como los que devolvía la API de tu proyecto de música:

```python
{"id": 7, "artista": {"nombre": " karol g ", "pais": "CO"},
 "fecha": "2024-03-01T10:00:00Z",
 "canciones": [{"titulo": "TQG", "streams": "1.200"}, ...]}
```

Escribe `transformar(respuesta)` que devuelva un DataFrame con **una fila por canción** y columnas `id, artista, pais, fecha, titulo, streams` donde:
- `artista` en formato título y sin espacios extra,
- `fecha` como `datetime` (solo la fecha, sin hora: tipo `datetime64` a medianoche),
- `streams` como entero (`"1.200"` → `1200`),
- artistas sin canciones **no** aparecen,
- ordenado por `streams` descendente con índice reiniciado.
""",
                    "preparacion": "respuesta_api = [\n    {'id': 7, 'artista': {'nombre': ' karol g ', 'pais': 'CO'}, 'fecha': '2024-03-01T10:00:00Z', 'canciones': [{'titulo': 'TQG', 'streams': '1.200'}, {'titulo': 'Provenza', 'streams': '950'}]},\n    {'id': 9, 'artista': {'nombre': 'FEID', 'pais': 'CO'}, 'fecha': '2024-03-02T22:30:00Z', 'canciones': [{'titulo': 'Normal', 'streams': '2.050'}]},\n    {'id': 11, 'artista': {'nombre': 'bad bunny', 'pais': 'PR'}, 'fecha': '2024-03-03T08:00:00Z', 'canciones': []},\n]\n",
                    "inicial": "import pandas as pd\n\ndef transformar(respuesta):\n    pass\n\n\nprint(transformar(respuesta_api))\n",
                    "pruebas": [
                        ["Filas y orden", "r = transformar(respuesta_api)\nassert r['titulo'].tolist() == ['Normal', 'TQG', 'Provenza'], r['titulo'].tolist()"],
                        ["Columnas", "assert list(transformar(respuesta_api).columns) == ['id', 'artista', 'pais', 'fecha', 'titulo', 'streams']"],
                        ["Limpieza", "r = transformar(respuesta_api)\nassert r['artista'].tolist() == ['Feid', 'Karol G', 'Karol G'] and r['streams'].tolist() == [2050, 1200, 950], r"],
                        ["Tipos", "import pandas as pd\nr = transformar(respuesta_api)\nassert pd.api.types.is_integer_dtype(r['streams']) and pd.api.types.is_datetime64_any_dtype(r['fecha']), r.dtypes"],
                        ["Fecha sin hora", "r = transformar(respuesta_api)\nassert [str(d.date()) for d in r['fecha']] == ['2024-03-02', '2024-03-01', '2024-03-01'] and (r['fecha'].dt.hour == 0).all()"],
                    ],
                    "pistas": [
                        "Investiga `pd.json_normalize` y sus parámetros `record_path` y `meta` ([docs](https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html)); los campos anidados de `meta` se piden como rutas.",
                        "Renombra las columnas que genera (`artista.nombre` → `artista`).",
                        "Para la fecha, después de convertirla revisa en el accesor `.dt` cómo quitar la zona horaria y cómo quedarte solo con el día.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "ing-etl-2",
                    "titulo": "Carga incremental idempotente",
                    "enunciado": r"""
Hay una conexión SQLite `conn` con la tabla `pacientes(id INTEGER PRIMARY KEY, nombre TEXT, edad INTEGER, actualizado TEXT)` y una tabla de control `watermark(tabla TEXT PRIMARY KEY, valor TEXT)`.

Escribe `cargar(conn, df)` que:
1. lea el watermark de la tabla `'pacientes'` (si no existe, considera que no se ha cargado nada),
2. tome de `df` solo las filas con `actualizado` **mayor** que el watermark,
3. haga **upsert** de esas filas en `pacientes`,
4. actualice el watermark al máximo `actualizado` cargado,
5. todo dentro de **una transacción**: si algo falla, nada queda a medias,
6. devuelva cuántas filas procesó.

Correr `cargar` dos veces con el mismo `df` no debe cambiar nada la segunda vez (y debe devolver 0).
""",
                    "preparacion": "import sqlite3\nimport pandas as pd\ndef nueva_conexion():\n    c = sqlite3.connect(':memory:')\n    c.execute('CREATE TABLE pacientes (id INTEGER PRIMARY KEY, nombre TEXT, edad INTEGER, actualizado TEXT)')\n    c.execute('CREATE TABLE watermark (tabla TEXT PRIMARY KEY, valor TEXT)')\n    c.commit()\n    return c\nconn = nueva_conexion()\nlote1 = pd.DataFrame({'id': [1, 2, 3], 'nombre': ['Ana', 'Luis', 'Eva'], 'edad': [30, 45, 51], 'actualizado': ['2024-03-01', '2024-03-01', '2024-03-02']})\nlote2 = pd.DataFrame({'id': [2, 3, 4], 'nombre': ['Luis', 'Eva', 'Sofía'], 'edad': [46, 51, 29], 'actualizado': ['2024-03-05', '2024-03-02', '2024-03-05']})\n",
                    "inicial": "def cargar(conn, df):\n    pass\n\n\nprint(cargar(conn, lote1), cargar(conn, lote2))\nprint(conn.execute('SELECT * FROM pacientes').fetchall())\n",
                    "pruebas": [
                        ["Primer lote", "c = nueva_conexion()\nassert cargar(c, lote1) == 3\nassert c.execute('SELECT valor FROM watermark WHERE tabla = \"pacientes\"').fetchone() == ('2024-03-02',)"],
                        ["Segundo lote: solo lo nuevo", "c = nueva_conexion(); cargar(c, lote1)\nn = cargar(c, lote2)\nassert n == 2, f'procesó {n}'\nr = c.execute('SELECT id, edad FROM pacientes ORDER BY id').fetchall()\nassert r == [(1, 30), (2, 46), (3, 51), (4, 29)], r"],
                        ["Idempotente", "c = nueva_conexion(); cargar(c, lote1); cargar(c, lote2)\nantes = c.execute('SELECT * FROM pacientes ORDER BY id').fetchall()\nassert cargar(c, lote2) == 0 and cargar(c, lote1) == 0\nassert c.execute('SELECT * FROM pacientes ORDER BY id').fetchall() == antes"],
                        ["Atómico: si falla, no queda nada a medias", "c = nueva_conexion()\nmalo = pd.DataFrame({'id': [1, None], 'nombre': ['A', 'B'], 'edad': [1, 2], 'actualizado': ['2024-01-01', '2024-01-02']})\nc.execute('CREATE TRIGGER t BEFORE INSERT ON pacientes WHEN NEW.nombre = \"B\" BEGIN SELECT RAISE(ABORT, \"fallo simulado\"); END')\ntry:\n    cargar(c, malo)\nexcept Exception:\n    pass\nassert c.execute('SELECT COUNT(*) FROM pacientes').fetchone() == (0,), 'quedaron filas a medias'\nassert c.execute('SELECT COUNT(*) FROM watermark').fetchone() == (0,), 'el watermark avanzó aunque falló'"],
                    ],
                    "pistas": [
                        "`with conn:` abre una transacción que hace commit al salir o rollback si hay excepción.",
                        "Investiga el *upsert* de SQLite (`ON CONFLICT ... DO UPDATE`, [docs](https://www.sqlite.org/lang_upsert.html)) y `executemany` para enviar todas las filas de una vez.",
                        "Las fechas en formato `YYYY-MM-DD` se pueden comparar como texto.",
                        "Ojo: `int` de NumPy no siempre se guarda bien en sqlite3; convierte las filas a tipos de Python (`.tolist()` lo hace).",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "ing-orquestacion",
            "titulo": "Orquestación: DAGs, dependencias y reintentos (Airflow)",
            "nivel": "avanzado",
            "repos": ["Music-Analytics-ETL-Platform", "ODS3_SUICIDIO_Y_CONSUMO"],
            "concepto": r"""
## ¿Qué hace un orquestador?
Airflow (lo usaste en Music y ODS3) programa y monitorea flujos como un **DAG** (*Directed Acyclic Graph*): nodos = tareas, flechas = dependencias. "Acíclico" = no puede haber ciclos (A→B→A).

## Conceptos clave
- **Task / Operator**: unidad de trabajo (`PythonOperator`, `@task`, `BashOperator`, sensores).
- **Dependencias**: `extraer >> transformar >> cargar`.
- **Schedule** y **data interval**: cada ejecución procesa un intervalo (`{{ ds }}`), lo que permite **backfill** (reprocesar días pasados).
- **Retries** con `retry_delay` y backoff exponencial.
- **Estados**: `success`, `failed`, `upstream_failed`, `skipped`, `up_for_retry`.
- **Trigger rules**: por defecto `all_success`; también `all_done`, `one_failed`…
- **XCom**: pasar valores pequeños entre tareas (no DataFrames grandes: para eso, archivos/tablas).
- **Idempotencia**: imprescindible porque Airflow reintenta.

## Por dentro
Para decidir el orden, el scheduler hace un **orden topológico** del grafo (algoritmo de Kahn o DFS). Si detecta un ciclo, el DAG es inválido. Eso es lo que vas a implementar.
""",
            "ejemplo": r"""
# Así se ve un DAG moderno de Airflow (TaskFlow API). No corre aquí:
# es para que relaciones los conceptos con tu proyecto de Music Analytics.
from datetime import datetime, timedelta
from airflow.decorators import dag, task

@dag(schedule="@daily", start_date=datetime(2024, 1, 1), catchup=False,
     default_args={"retries": 3, "retry_delay": timedelta(minutes=5),
                   "retry_exponential_backoff": True})
def music_etl():

    @task
    def extraer_spotify(ds=None) -> str:
        ruta = f"/datos/raw/spotify/{ds}.csv"
        ...                       # descargar el intervalo del día ds
        return ruta               # va por XCom (solo la ruta, no los datos)

    @task
    def extraer_grammys(ds=None) -> str: ...

    @task
    def transformar(ruta_s: str, ruta_g: str) -> str: ...

    @task
    def cargar(ruta: str):        # upsert idempotente a MySQL
        ...

    cargar(transformar(extraer_spotify(), extraer_grammys()))

music_etl()
""",
            "ejemploTipo": "texto",
            "recursos": [
                ["Airflow: Core Concepts — DAGs", "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"],
                ["Airflow: TaskFlow API", "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/taskflow.html"],
                ["Airflow: Best Practices", "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"],
                ["graphlib.TopologicalSorter (stdlib, para comparar)", "https://docs.python.org/es/3/library/graphlib.html"],
                ["Algoritmo de Kahn (orden topológico)", "https://en.wikipedia.org/wiki/Topological_sorting#Kahn's_algorithm"],
            ],
            "ejercicios": [
                {
                    "id": "ing-orq-1",
                    "titulo": "Orden de ejecución de un DAG",
                    "enunciado": r"""
Escribe `orden_ejecucion(dependencias)` donde `dependencias` es un dict `{tarea: [tareas de las que depende]}` (las tareas que solo aparecen como dependencia también existen).

Devuelve una **lista de "olas"**: cada ola es una lista **ordenada alfabéticamente** de tareas que pueden correr en paralelo porque todas sus dependencias ya corrieron en olas anteriores.

Si hay un ciclo, lanza `ValueError` con un mensaje que contenga la palabra `"ciclo"`.

```python
orden_ejecucion({
    "cargar": ["transformar"],
    "transformar": ["extraer_spotify", "extraer_grammys"],
    "reporte": ["cargar"],
})
-> [["extraer_grammys", "extraer_spotify"], ["transformar"], ["cargar"], ["reporte"]]
```

*No uses `graphlib`: impleméntalo tú (algoritmo de Kahn).*
""",
                    "inicial": "def orden_ejecucion(dependencias):\n    pass\n",
                    "pruebas": [
                        ["Ejemplo del enunciado", "r = orden_ejecucion({'cargar': ['transformar'], 'transformar': ['extraer_spotify', 'extraer_grammys'], 'reporte': ['cargar']})\nassert r == [['extraer_grammys', 'extraer_spotify'], ['transformar'], ['cargar'], ['reporte']], r"],
                        ["Ramas en paralelo", "r = orden_ejecucion({'b': ['a'], 'c': ['a'], 'd': ['b', 'c'], 'e': []})\nassert r == [['a', 'e'], ['b', 'c'], ['d']], r"],
                        ["Ciclo", "try:\n    orden_ejecucion({'a': ['b'], 'b': ['c'], 'c': ['a']}); raise AssertionError('debía lanzar ValueError')\nexcept ValueError as e:\n    assert 'ciclo' in str(e).lower(), str(e)"],
                        ["Ciclo parcial", "try:\n    orden_ejecucion({'x': [], 'a': ['x', 'b'], 'b': ['a']}); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                        ["DAG vacío", "assert orden_ejecucion({}) == []"],
                    ],
                    "pistas": [
                        "Calcula el **grado de entrada** de cada tarea (cuántas dependencias pendientes tiene) y, al revés, quiénes dependen de cada tarea.",
                        "La primera ola son las tareas con grado 0. Al 'ejecutar' una ola, resta 1 al grado de las tareas que dependían de ella.",
                        "Si quedan tareas pero ninguna tiene grado 0, hay un ciclo.",
                    ],
                },
                {
                    "id": "ing-orq-2",
                    "titulo": "Simulador de ejecución con reintentos",
                    "enunciado": r"""
Escribe `ejecutar_dag(tareas, dependencias, reintentos=2)`:

- `tareas`: dict `{nombre: función_sin_argumentos}`.
- `dependencias`: dict como en el ejercicio anterior.
- Ejecuta las tareas respetando el orden (puedes copiar tu `orden_ejecucion`; dentro de una ola, en orden alfabético).
- Si una función lanza una excepción, se **reintenta** hasta `reintentos` veces adicionales. Si se agotan, su estado es `"failed"`.
- Una tarea cuya alguna dependencia no terminó en `"success"` **no se ejecuta** y queda en `"upstream_failed"`.
- Devuelve `(estados, intentos)`: dos dicts `{nombre: estado}` y `{nombre: número de veces que se llamó la función}` (0 si no se ejecutó).
""",
                    "inicial": "def ejecutar_dag(tareas, dependencias, reintentos=2):\n    pass\n",
                    "pruebas": [
                        ["Todo bien", "log = []\nt = {k: (lambda k=k: log.append(k)) for k in ['a', 'b', 'c']}\ne, n = ejecutar_dag(t, {'b': ['a'], 'c': ['b']})\nassert e == {'a': 'success', 'b': 'success', 'c': 'success'} and log == ['a', 'b', 'c'], (e, log)"],
                        ["Falla transitoria se recupera", "c = {'n': 0}\ndef inestable():\n    c['n'] += 1\n    if c['n'] < 3:\n        raise ConnectionError\ne, n = ejecutar_dag({'x': inestable, 'y': lambda: None}, {'y': ['x']}, reintentos=2)\nassert e == {'x': 'success', 'y': 'success'} and n == {'x': 3, 'y': 1}, (e, n)"],
                        ["Falla definitiva propaga upstream_failed", "def malo():\n    raise RuntimeError('caído')\nt = {'extraer': malo, 'transformar': lambda: None, 'cargar': lambda: None, 'otro': lambda: None}\ne, n = ejecutar_dag(t, {'transformar': ['extraer'], 'cargar': ['transformar']}, reintentos=1)\nassert e == {'extraer': 'failed', 'transformar': 'upstream_failed', 'cargar': 'upstream_failed', 'otro': 'success'}, e\nassert n == {'extraer': 2, 'transformar': 0, 'cargar': 0, 'otro': 1}, n"],
                    ],
                    "pistas": [
                        "Recorre las olas; para cada tarea revisa primero si todas sus dependencias están en `success`.",
                        "El bucle de reintentos es el mismo patrón del decorador `reintentar` de la lección de Python avanzado.",
                    ],
                },
            ],
        },
        {
            "id": "ing-streaming",
            "titulo": "Streaming: particiones, offsets y ventanas (Kafka)",
            "nivel": "avanzado",
            "repos": ["Real-Time-Happiness-Prediction-Pipeline", "ODS3_SUICIDIO_Y_CONSUMO"],
            "concepto": r"""
## Kafka en una página
- **Tópico**: log de eventos *append-only*, dividido en **particiones**.
- **Partición**: secuencia ordenada; cada mensaje tiene un **offset** (posición). El orden solo se garantiza **dentro** de una partición.
- **Clave**: los mensajes con la misma clave van a la misma partición (`hash(clave) % n_particiones`) → mismo orden para la misma entidad.
- **Consumer group**: las particiones se reparten entre los consumidores del grupo; cada grupo lleva sus propios offsets.
- **Commit de offset**: el consumidor guarda "hasta dónde procesé". Si se cae y vuelve, sigue desde el último commit.

## Garantías
- *At-most-once*: commit antes de procesar (puede perder).
- *At-least-once*: procesar y luego commit (puede **duplicar** si se cae entre medio) → el procesamiento debe ser **idempotente** o **deduplicar** por id.
- *Exactly-once*: transacciones de Kafka + sumidero transaccional.

## Ventanas de tiempo
- **Tumbling**: bloques fijos sin solapamiento (cada 1 min).
- **Hopping/sliding**: con solapamiento.
- **Tiempo de evento vs tiempo de procesamiento**: los eventos pueden llegar tarde; un **watermark** define cuánto esperar antes de cerrar una ventana.

En tu proyecto Happiness, el productor enviaba filas a un tópico y el consumidor predecía con el modelo y guardaba en MySQL: un pipeline *at-least-once* clásico.
""",
            "ejemplo": r"""
# Simulación en memoria de un tópico con particiones (sin Kafka real)
import zlib
from collections import defaultdict

N = 3
topico = defaultdict(list)          # partición -> lista de mensajes

def producir(clave, valor):
    p = zlib.crc32(clave.encode()) % N      # hash estable (hash() de Python cambia entre ejecuciones)
    topico[p].append((clave, valor))
    return p, len(topico[p]) - 1            # partición y offset

for pais, score in [("CO", 6.0), ("MX", 6.3), ("CO", 6.1), ("AR", 5.9), ("CO", 6.2)]:
    print(pais, "->", producir(pais, score))

for p in sorted(topico):
    print(f"partición {p}:", topico[p])
""",
            "recursos": [
                ["Apache Kafka: Introduction", "https://kafka.apache.org/intro"],
                ["Paper: Kafka: a Distributed Messaging System for Log Processing (Kreps et al., 2011)", "https://notes.stephenholiday.com/Kafka.pdf"],
                ["The Log: What every software engineer should know (Jay Kreps)", "https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying"],
                ["Streaming 101 (Tyler Akidau, O'Reilly)", "https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/"],
                ["kafka-python: KafkaConsumer", "https://kafka-python.readthedocs.io/en/master/apidoc/KafkaConsumer.html"],
            ],
            "ejercicios": [
                {
                    "id": "ing-str-1",
                    "titulo": "Consumidor at-least-once con deduplicación",
                    "enunciado": r"""
Implementa la clase `Consumidor(topico)`, donde `topico` es una lista de mensajes (dicts con `id` y `valor`) que representa **una partición**:

- `poll(max_mensajes)`: devuelve la lista de los siguientes mensajes **desde el último offset confirmado + lo ya entregado en este poll pendiente** (ver abajo) y los marca como "entregados pero no confirmados".
- `commit()`: confirma todo lo entregado hasta ahora.
- `reiniciar()`: simula una caída: olvida lo entregado no confirmado (el siguiente `poll` vuelve a empezar desde el último commit).
- Propiedad `offset_confirmado`: el offset siguiente al último mensaje confirmado (empieza en 0).

Además escribe `procesar(consumidor, sumidero, lote=2, caer_en=None)`:
- repite `poll(lote)` hasta que no haya más mensajes; por cada mensaje agrega `valor` al dict `sumidero` con clave `id` **solo si ese `id` no estaba ya** (deduplicación), y luego hace `commit()`;
- si `caer_en` es un número `k`, la **primera vez** que se hayan procesado `k` mensajes en total (antes del commit de ese lote), llama a `consumidor.reiniciar()` en lugar de hacer commit y continúa.
- devuelve cuántos mensajes se entregaron en total (contando repetidos).
""",
                    "preparacion": "TOPICO = [{'id': f'm{i}', 'valor': i * 10} for i in range(5)]\n",
                    "inicial": "class Consumidor:\n    def __init__(self, topico):\n        pass\n\n\ndef procesar(consumidor, sumidero, lote=2, caer_en=None):\n    pass\n",
                    "pruebas": [
                        ["poll y commit", "c = Consumidor(TOPICO)\nassert [m['id'] for m in c.poll(2)] == ['m0', 'm1']\nassert [m['id'] for m in c.poll(2)] == ['m2', 'm3']\nassert c.offset_confirmado == 0\nc.commit()\nassert c.offset_confirmado == 4"],
                        ["reiniciar vuelve al último commit", "c = Consumidor(TOPICO)\nc.poll(2); c.commit(); c.poll(2); c.reiniciar()\nassert [m['id'] for m in c.poll(3)] == ['m2', 'm3', 'm4']"],
                        ["poll al final devuelve vacío", "c = Consumidor(TOPICO)\nc.poll(10); c.commit()\nassert c.poll(2) == []"],
                        ["procesar sin caídas", "s = {}\nn = procesar(Consumidor(TOPICO), s, lote=2)\nassert n == 5 and s == {f'm{i}': i * 10 for i in range(5)}, (n, s)"],
                        ["procesar con caída: duplica entrega pero no datos", "s = {}\nn = procesar(Consumidor(TOPICO), s, lote=2, caer_en=4)\nassert n == 7, f'entregados {n}'\nassert s == {f'm{i}': i * 10 for i in range(5)}, s"],
                    ],
                    "pistas": [
                        "Guarda dos posiciones: `_confirmado` (último commit) y `_entregado` (hasta dónde entregaste en polls sin confirmar).",
                        "`poll` toma un slice desde `_entregado` y lo avanza; `commit` iguala `_confirmado` a `_entregado`; `reiniciar` hace lo contrario.",
                        "En `procesar`, lleva un contador total y una bandera para caer solo la primera vez.",
                    ],
                },
                {
                    "id": "ing-str-2",
                    "titulo": "Ventanas tumbling con eventos tardíos",
                    "enunciado": r"""
Recibes eventos `(timestamp_segundos, pais, score)` **en orden de llegada** (no necesariamente en orden de tiempo).

Escribe `ventanas(eventos, tamano=60, tolerancia=30)` que agrupe en ventanas **tumbling** de `tamano` segundos según el **tiempo del evento**: la ventana de un evento empieza en `ts - ts % tamano`.

Lleva un **watermark** = (máximo timestamp visto hasta ahora) − `tolerancia`. Cuando llega un evento cuya ventana **ya cerró** (es decir, `inicio_ventana + tamano <= watermark` calculado **antes** de procesar ese evento), se **descarta** como tardío.

Devuelve `(resultado, tardios)`:
- `resultado`: dict `{(inicio_ventana, pais): promedio_score redondeado a 2}`,
- `tardios`: lista de los eventos descartados (tuplas originales) en orden de llegada.
""",
                    "preparacion": "EVENTOS = [\n    (5, 'CO', 6.0), (20, 'MX', 6.4), (61, 'CO', 6.2), (40, 'CO', 5.8),\n    (130, 'MX', 6.6), (50, 'CO', 9.9), (125, 'CO', 6.1), (95, 'MX', 6.0),\n]\n",
                    "inicial": "def ventanas(eventos, tamano=60, tolerancia=30):\n    pass\n",
                    "pruebas": [
                        ["Resultado por ventana", "r, t = ventanas(EVENTOS)\nassert r == {(0, 'CO'): 5.9, (0, 'MX'): 6.4, (60, 'CO'): 6.2, (120, 'MX'): 6.6, (120, 'CO'): 6.1, (60, 'MX'): 6.0}, r"],
                        ["Eventos tardíos", "r, t = ventanas(EVENTOS)\nassert t == [(50, 'CO', 9.9)], t"],
                        ["Sin tolerancia se descartan más", "r, t = ventanas(EVENTOS, tolerancia=0)\nassert t == [(40, 'CO', 5.8), (50, 'CO', 9.9), (95, 'MX', 6.0)], t"],
                        ["Lista vacía", "assert ventanas([]) == ({}, [])"],
                    ],
                    "pistas": [
                        "Recorre los eventos en orden de llegada y actualiza el máximo timestamp **después** de decidir si el evento es tardío.",
                        "Para el promedio, acumula suma y conteo por clave `(inicio, pais)` y al final divide.",
                    ],
                },
            ],
        },
    ],
}
