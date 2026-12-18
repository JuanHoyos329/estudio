"""Módulo 4 · SQL (ruta de datos). Corre con SQLite dentro del navegador."""

BD = r'''import sqlite3
_SCRIPT = """
CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT, segmento TEXT, fecha_registro TEXT);
CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL);
CREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, fecha TEXT, cantidad INTEGER);
INSERT INTO clientes VALUES
 (1, 'Ana Ruiz', 'Cali', 'oro', '2023-01-15'),
 (2, 'Luis Mora', 'Buga', 'plata', '2023-03-02'),
 (3, 'Eva Díaz', 'Cali', 'plata', '2023-06-20'),
 (4, 'Sofía Paz', 'Palmira', 'oro', '2024-01-10'),
 (5, 'Juan Gil', 'Cali', NULL, '2024-02-05'),
 (6, 'Marta Cruz', 'Tuluá', 'bronce', '2024-03-01');
INSERT INTO productos VALUES
 (1, 'Agua 600ml', 'bebidas', 2.5),
 (2, 'Arroz 1kg', 'granos', 3.2),
 (3, 'Manta doble', 'hogar', 40.0),
 (4, 'Jugo 1L', 'bebidas', 4.0),
 (5, 'Fríjol 500g', 'granos', 2.8),
 (6, 'Linterna', 'hogar', 15.0);
INSERT INTO ventas VALUES
 (1, 1, 1, '2024-01-05', 10),
 (2, 1, 3, '2024-01-05', 1),
 (3, 2, 2, '2024-01-12', 5),
 (4, 3, 1, '2024-02-01', 4),
 (5, 3, 4, '2024-02-01', 2),
 (6, 1, 2, '2024-02-14', 3),
 (7, 4, 6, '2024-02-20', 2),
 (8, 2, 5, '2024-03-03', 6),
 (9, 5, 1, '2024-03-10', 12),
 (10, 4, 3, '2024-03-15', 1),
 (11, 1, 4, '2024-03-20', 5),
 (12, 3, 2, '2024-03-28', 2);
"""
def crear_bd():
    c = sqlite3.connect(":memory:")
    c.executescript(_SCRIPT)
    return c
conn = crear_bd()
def filas(sql=None, c=None):
    return [tuple(f) for f in (c or conn).execute(sql if sql is not None else consulta).fetchall()]
def columnas(sql=None, c=None):
    cur = (c or conn).execute(sql if sql is not None else consulta)
    return [d[0] for d in cur.description]
'''

ESQUEMA = r"""
**Tablas disponibles** (puedes explorarlas con `SELECT * FROM clientes;` y el botón Ejecutar):

| clientes | productos | ventas |
|---|---|---|
| id, nombre, ciudad, segmento, fecha_registro | id, nombre, categoria, precio | id, cliente_id, producto_id, fecha, cantidad |
"""

MODULO = {
    "id": "sql",
    "titulo": "SQL",
    "icono": "🗄️",
    "lecciones": [
        {
            "id": "sql-basico",
            "titulo": "SELECT, WHERE y ORDER BY",
            "nivel": "basico",
            "repos": ["uao_tec", "Recruitment-Analytics-Data-Warehouse"],
            "concepto": r"""
## Orden lógico de ejecución
Se escribe `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`, pero se **ejecuta**:

`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`

Por eso un alias del `SELECT` no existe todavía en el `WHERE` (pero sí en el `ORDER BY`).

## Filtros
- `=`, `<>`, `<`, `>=`, `BETWEEN a AND b` (incluye extremos), `IN (...)`, `LIKE 'Ca%'` (`%` = cualquier texto, `_` = un carácter).
- **NULL** no es igual a nada, ni a sí mismo: usa `IS NULL` / `IS NOT NULL`. `COALESCE(col, 'sin dato')` reemplaza nulos.
- `AND` tiene prioridad sobre `OR`: usa paréntesis.

## Proyección
- Expresiones y alias: `precio * 1.19 AS precio_iva`.
- `DISTINCT` elimina filas repetidas.
- `CASE WHEN cond THEN x ELSE y END` es el `if` de SQL.
- Funciones de texto en SQLite: `UPPER`, `LOWER`, `SUBSTR`, `LENGTH`, `||` concatena. Fechas: `strftime('%Y-%m', fecha)`.

## Orden
`ORDER BY col1 DESC, col2 ASC`. Sin `ORDER BY`, el orden del resultado **no está garantizado**.
""",
            "ejemplo": r"""
-- El ejemplo de SQL se ejecuta en las prácticas (botón Ejecutar).
-- Pruébalo allí: copia estas consultas y observa los resultados.

SELECT nombre, ciudad, COALESCE(segmento, 'sin segmento') AS segmento
FROM clientes
WHERE ciudad IN ('Cali', 'Palmira')
ORDER BY nombre;

SELECT nombre,
       precio,
       CASE WHEN precio >= 10 THEN 'caro' ELSE 'económico' END AS rango
FROM productos
WHERE nombre LIKE '%1%'
ORDER BY precio DESC
LIMIT 3;
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-sqlite",
            "recursos": [
                ["SQLBolt: lecciones interactivas", "https://sqlbolt.com/"],
                ["SQLite: SELECT (documentación oficial)", "https://www.sqlite.org/lang_select.html"],
                ["SQLite: funciones de fecha y hora", "https://www.sqlite.org/lang_datefunc.html"],
                ["Mode: SQL Tutorial for Data Analysis", "https://mode.com/sql-tutorial/"],
                ["Select Star SQL (libro interactivo)", "https://selectstarsql.com/"],
            ],
            "ejercicios": [
                {
                    "id": "sql-bas-1",
                    "titulo": "Clientes de Cali",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Escribe **una consulta** que devuelva `nombre` y `segmento` de los clientes de **Cali**, mostrando `'sin segmento'` cuando el segmento sea nulo, ordenados por `nombre` alfabéticamente.

Columnas del resultado: `nombre, segmento`.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('Ana Ruiz', 'oro'), ('Eva Díaz', 'plata'), ('Juan Gil', 'sin segmento')], r"],
                        ["Columnas con el nombre pedido", "assert columnas() == ['nombre', 'segmento'], columnas()"],
                    ],
                    "pistas": [
                        "Filtra con `WHERE` y ordena con `ORDER BY`.",
                        "Hay una función que devuelve el primer valor no nulo de su lista de argumentos.",
                        "Recuerda ponerle alias a la columna calculada para que se llame `segmento`.",
                    ],
                },
                {
                    "id": "sql-bas-2",
                    "titulo": "Productos con precio con IVA",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Devuelve los productos de las categorías `bebidas` y `granos` con precio entre 2.6 y 4.0 (incluidos). Columnas:

- `nombre`
- `precio_iva`: precio × 1.19 redondeado a 2 decimales
- `tamano`: `'grande'` si el nombre contiene `'1kg'` o `'1L'`, si no `'pequeño'`

Ordena por `precio_iva` de mayor a menor.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('Jugo 1L', 4.76, 'grande'), ('Arroz 1kg', 3.81, 'grande'), ('Fríjol 500g', 3.33, 'pequeño')], r"],
                        ["Columnas", "assert columnas() == ['nombre', 'precio_iva', 'tamano'], columnas()"],
                    ],
                    "pistas": [
                        "`IN (...)` para las categorías y `BETWEEN` para el rango.",
                        "`ROUND(x, 2)` redondea; `CASE WHEN ... LIKE ... OR ... LIKE ... THEN ... ELSE ... END` para el tamaño.",
                    ],
                },
            ],
        },
        {
            "id": "sql-agregacion",
            "titulo": "GROUP BY, HAVING y CASE",
            "nivel": "basico",
            "repos": ["Recruitment-Analytics-Data-Warehouse", "Healthcare-Data-Warehouse-ETL-Pipeline"],
            "concepto": r"""
## Agregar
`COUNT(*)`, `COUNT(col)` (no cuenta nulos), `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN`, `MAX`.

## GROUP BY
Cada columna del `SELECT` que **no** esté agregada debe estar en el `GROUP BY`. (SQLite es permisivo con esto; PostgreSQL y MySQL estricto no, así que acostúmbrate a hacerlo bien.)

## WHERE vs HAVING
- `WHERE` filtra **filas** antes de agrupar.
- `HAVING` filtra **grupos** después de agrupar (puede usar agregados).

## Agregación condicional
```sql
SUM(CASE WHEN categoria = 'bebidas' THEN cantidad ELSE 0 END) AS unidades_bebidas
```
Es la forma de hacer un *pivot* en SQL, y es la base de los KPIs de tus dashboards de Power BI.
""",
            "ejemplo": r"""
-- Cópialo en una práctica y ejecútalo
SELECT strftime('%Y-%m', fecha) AS mes,
       COUNT(*) AS n_ventas,
       SUM(cantidad) AS unidades,
       SUM(CASE WHEN cantidad >= 5 THEN 1 ELSE 0 END) AS ventas_grandes
FROM ventas
GROUP BY mes
HAVING COUNT(*) >= 3
ORDER BY mes;
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-sqlite",
            "recursos": [
                ["SQLBolt: Queries with aggregates", "https://sqlbolt.com/lesson/select_queries_with_aggregates"],
                ["SQLite: funciones de agregación", "https://www.sqlite.org/lang_aggfunc.html"],
                ["Mode: SQL GROUP BY", "https://mode.com/sql-tutorial/sql-group-by/"],
            ],
            "ejercicios": [
                {
                    "id": "sql-agg-1",
                    "titulo": "Unidades por mes",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Para cada mes (`'YYYY-MM'`) devuelve: `mes`, `n_ventas` (número de filas), `unidades` (suma de cantidad) y `clientes` (clientes **distintos**). Solo meses con **más de 3 ventas**. Ordena por `mes`.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('2024-02', 4, 11, 3), ('2024-03', 5, 26, 5)], r"],
                        ["Columnas", "assert columnas() == ['mes', 'n_ventas', 'unidades', 'clientes'], columnas()"],
                    ],
                    "pistas": [
                        "SQLite guarda las fechas como texto. Revisa las [funciones de fecha de SQLite](https://www.sqlite.org/lang_datefunc.html) para obtener año-mes.",
                        "`COUNT(DISTINCT ...)` cuenta valores distintos.",
                        "El filtro sobre el conteo va en `HAVING`, no en `WHERE`.",
                    ],
                },
                {
                    "id": "sql-agg-2",
                    "titulo": "Pivot con agregación condicional",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Para cada `cliente_id` que tenga ventas, devuelve cuántas **unidades** compró de cada uno de los productos 1, 2 y 3, en columnas `p1, p2, p3` (0 si no compró), y el total de unidades en `total`. Ordena por `total` descendente y luego por `cliente_id`.

Columnas: `cliente_id, p1, p2, p3, total`.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [(1, 10, 3, 1, 19), (5, 12, 0, 0, 12), (2, 0, 5, 0, 11), (3, 4, 2, 0, 8), (4, 0, 0, 1, 3)], r"],
                        ["Columnas", "assert columnas() == ['cliente_id', 'p1', 'p2', 'p3', 'total'], columnas()"],
                    ],
                    "pistas": [
                        "Para pivotar en SQL se combina una función de agregación con una expresión `CASE` dentro de ella. Busca \"conditional aggregation\".",
                        "El total es la suma de todas sus cantidades, no solo de los productos 1–3.",
                    ],
                },
            ],
        },
        {
            "id": "sql-joins",
            "titulo": "JOINs y subconsultas",
            "nivel": "intermedio",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Recruitment-Analytics-Data-Warehouse", "uao_tec"],
            "concepto": r"""
## Tipos de JOIN
| JOIN | Devuelve |
|---|---|
| `INNER JOIN` | solo filas con pareja en ambas tablas |
| `LEFT JOIN` | todas las de la izquierda; columnas de la derecha en `NULL` si no hay pareja |
| `FULL OUTER JOIN` | todas de ambos lados (SQLite ≥ 3.39) |
| `CROSS JOIN` | producto cartesiano |

## Patrones clásicos
- **Anti-join** ("los que NO tienen"): `LEFT JOIN … WHERE derecha.id IS NULL`, o `NOT EXISTS (subconsulta)`.
- **Semi-join** ("los que sí tienen", sin duplicar): `EXISTS` o `IN (subconsulta)`.
- Un `LEFT JOIN` seguido de un `WHERE` sobre la tabla derecha lo convierte en `INNER` sin querer. Esa condición va en el `ON`.
- Cuidado con la **explosión de filas**: si la dimensión tiene claves repetidas, el join multiplica los hechos.

## Subconsultas
- Escalares en el `SELECT` o `WHERE`: `WHERE precio > (SELECT AVG(precio) FROM productos)`.
- En el `FROM` como tabla derivada (mejor con CTE, siguiente lección).
""",
            "ejemplo": r"""
-- Cópialo en una práctica y ejecútalo
-- Productos que nunca se han vendido (anti-join)
SELECT p.nombre
FROM productos AS p
LEFT JOIN ventas AS v ON v.producto_id = p.id
WHERE v.id IS NULL;

-- Ventas con nombre de cliente y producto
SELECT v.fecha, c.nombre AS cliente, p.nombre AS producto, v.cantidad * p.precio AS monto
FROM ventas AS v
INNER JOIN clientes AS c ON c.id = v.cliente_id
INNER JOIN productos AS p ON p.id = v.producto_id
ORDER BY monto DESC
LIMIT 5;
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-sqlite",
            "recursos": [
                ["SQLBolt: Multi-table queries with JOINs", "https://sqlbolt.com/lesson/select_queries_with_joins"],
                ["SQLite: sintaxis de JOIN", "https://www.sqlite.org/syntax/join-clause.html"],
                ["A Visual Explanation of SQL Joins (Coding Horror)", "https://blog.codinghorror.com/a-visual-explanation-of-sql-joins/"],
                ["Use The Index, Luke: rendimiento de joins", "https://use-the-index-luke.com/sql/join"],
            ],
            "ejercicios": [
                {
                    "id": "sql-join-1",
                    "titulo": "Ingresos por ciudad y categoría",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Devuelve los ingresos (cantidad × precio, redondeado a 2 decimales) por `ciudad` del cliente y `categoria` del producto. Columnas: `ciudad, categoria, ingresos`. Ordena por `ingresos` descendente.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('Cali', 'bebidas', 93.0), ('Palmira', 'hogar', 70.0), ('Cali', 'hogar', 40.0), ('Buga', 'granos', 32.8), ('Cali', 'granos', 16.0)], r"],
                        ["Columnas", "assert columnas() == ['ciudad', 'categoria', 'ingresos'], columnas()"],
                    ],
                    "pistas": [
                        "Necesitas unir `ventas` con `clientes` y con `productos`. Usa alias cortos (`v`, `c`, `p`).",
                        "Agrupa por las dos columnas descriptivas.",
                    ],
                },
                {
                    "id": "sql-join-2",
                    "titulo": "Clientes sin compras y productos sin ventas",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Escribe una consulta que devuelva una lista de **todo lo que no tiene ventas**: los clientes sin ninguna compra y los productos que nunca se vendieron.

Columnas: `tipo` (`'cliente'` o `'producto'`) y `nombre`. Ordena por `tipo` y luego `nombre`.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('cliente', 'Marta Cruz')], r"],
                        ["Funciona si cambian los datos", "conn.execute(\"INSERT INTO productos VALUES (7, 'Vela', 'hogar', 1.0)\")\nconn.execute(\"INSERT INTO clientes VALUES (7, 'Abel Ríos', 'Cali', 'oro', '2024-04-01')\")\nr = filas()\nconn.execute('DELETE FROM productos WHERE id = 7'); conn.execute('DELETE FROM clientes WHERE id = 7')\nassert r == [('cliente', 'Abel Ríos'), ('cliente', 'Marta Cruz'), ('producto', 'Vela')], r"],
                        ["Columnas", "assert columnas() == ['tipo', 'nombre'], columnas()"],
                    ],
                    "pistas": [
                        "Cada mitad es un anti-join (`LEFT JOIN … IS NULL` o `NOT EXISTS`).",
                        "`UNION ALL` apila dos consultas con las mismas columnas.",
                        "El `ORDER BY` va una sola vez, al final de todo.",
                    ],
                },
            ],
        },
        {
            "id": "sql-ventanas",
            "titulo": "CTEs y funciones de ventana",
            "nivel": "avanzado",
            "repos": ["Recruitment-Analytics-Data-Warehouse", "Music-Analytics-ETL-Platform"],
            "concepto": r"""
## CTE (`WITH`)
Nombra subconsultas para leer de arriba a abajo:
```sql
WITH ventas_mes AS (
    SELECT ... GROUP BY ...
),
ranking AS (
    SELECT ..., RANK() OVER (...) AS r FROM ventas_mes
)
SELECT * FROM ranking WHERE r = 1;
```

## Funciones de ventana
Calculan sobre un conjunto de filas **sin colapsarlas** (a diferencia de `GROUP BY`):
```sql
funcion() OVER (PARTITION BY grupo ORDER BY orden ROWS BETWEEN ... )
```
- Ranking: `ROW_NUMBER()`, `RANK()` (deja huecos en empates), `DENSE_RANK()`, `NTILE(n)`.
- Desplazamiento: `LAG(col, 1)`, `LEAD(col)`, `FIRST_VALUE`, `LAST_VALUE`.
- Agregados acumulados: `SUM(x) OVER (PARTITION BY c ORDER BY fecha)` → total acumulado.
- Medias móviles: `AVG(x) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`.

Las ventanas se evalúan **después** del `WHERE` y `GROUP BY`; para filtrar por ellas, envuelve en una CTE.

## Top-N por grupo
El patrón más preguntado en entrevistas de ingeniería de datos: `ROW_NUMBER() OVER (PARTITION BY grupo ORDER BY métrica DESC)` y luego `WHERE rn <= N`.
""",
            "ejemplo": r"""
-- Cópialo en una práctica y ejecútalo
WITH diario AS (
    SELECT fecha, SUM(cantidad) AS unidades
    FROM ventas
    GROUP BY fecha
)
SELECT fecha,
       unidades,
       SUM(unidades) OVER (ORDER BY fecha) AS acumulado,
       LAG(unidades) OVER (ORDER BY fecha) AS anterior,
       ROUND(AVG(unidades) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS media_movil_3
FROM diario
ORDER BY fecha;
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-sqlite",
            "recursos": [
                ["SQLite: Window Functions (documentación oficial)", "https://www.sqlite.org/windowfunctions.html"],
                ["SQLite: WITH clause (CTE)", "https://www.sqlite.org/lang_with.html"],
                ["Mode: SQL Window Functions", "https://mode.com/sql-tutorial/sql-window-functions/"],
                ["PostgreSQL tutorial: Window Functions", "https://www.postgresql.org/docs/current/tutorial-window.html"],
            ],
            "ejercicios": [
                {
                    "id": "sql-win-1",
                    "titulo": "Producto más vendido por categoría",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Para cada `categoria`, devuelve el producto con más **unidades** vendidas. Si hay empate, el de menor `id`. Columnas: `categoria, producto, unidades`. Ordena por `categoria`.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [('bebidas', 'Agua 600ml', 26), ('granos', 'Arroz 1kg', 10), ('hogar', 'Manta doble', 2)], r"],
                        ["Columnas", "assert columnas() == ['categoria', 'producto', 'unidades'], columnas()"],
                    ],
                    "pistas": [
                        "Primero una CTE con las unidades por producto (incluyendo su categoría).",
                        "Luego numera las filas dentro de cada categoría con una función de ventana. Revisa `PARTITION BY` y cómo desempatar en el `ORDER BY` ([ventanas en SQLite](https://www.sqlite.org/windowfunctions.html)).",
                        "Filtra `rn = 1` en una consulta externa.",
                    ],
                },
                {
                    "id": "sql-win-2",
                    "titulo": "Recompra y acumulado por cliente",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Para cada venta devuelve:
- `cliente_id`, `fecha`,
- `monto`: cantidad × precio (redondeado a 2),
- `acumulado`: monto acumulado del cliente hasta esa venta (inclusive) por orden de `fecha` y luego `id` de venta, redondeado a 2,
- `dias_desde_anterior`: días desde la compra anterior **del mismo cliente** (entero, `NULL` en la primera).

Solo clientes con **3 o más** ventas. Ordena por `cliente_id`, `fecha` e `id` de venta.
""",
                    "preparacion": BD,
                    "inicial": "-- Escribe tu consulta aquí\n",
                    "pruebas": [
                        ["Resultado correcto", "r = filas()\nassert r == [(1, '2024-01-05', 25.0, 25.0, None), (1, '2024-01-05', 40.0, 65.0, 0), (1, '2024-02-14', 9.6, 74.6, 40), (1, '2024-03-20', 20.0, 94.6, 35), (3, '2024-02-01', 10.0, 10.0, None), (3, '2024-02-01', 8.0, 18.0, 0), (3, '2024-03-28', 6.4, 24.4, 56)], r"],
                        ["Columnas", "assert columnas() == ['cliente_id', 'fecha', 'monto', 'acumulado', 'dias_desde_anterior'], columnas()"],
                    ],
                    "pistas": [
                        "Una CTE con el monto de cada venta y otra (o una subconsulta) con el número de ventas por cliente para filtrar.",
                        "Un acumulado es una agregación de ventana con `ORDER BY` dentro del `OVER`. Piensa por qué columna particionar y cómo desempatar.",
                        "Para la fecha anterior investiga `LAG`. Para restar fechas en SQLite revisa `julianday` en las funciones de fecha y convierte el resultado a entero.",
                    ],
                },
            ],
        },
        {
            "id": "sql-modelado",
            "titulo": "Modelado dimensional: crear un esquema estrella",
            "nivel": "avanzado",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Recruitment-Analytics-Data-Warehouse", "ProyectoAlmacenamiento"],
            "concepto": r"""
## OLTP vs OLAP
Las tablas transaccionales (normalizadas) son buenas para escribir; para analizar se usa un **modelo dimensional** (Kimball):
- **Tabla de hechos**: eventos medibles (ventas, consultas médicas, postulaciones). Columnas: claves foráneas + métricas numéricas. Define siempre su **grano** ("una fila = una línea de venta").
- **Dimensiones**: contexto descriptivo (cliente, producto, fecha, lugar). Tienen una **clave sustituta** (*surrogate key*) entera propia del warehouse.
- **Dimensión fecha**: una fila por día con año, mes, trimestre, día de la semana, festivo… evita cálculos repetidos.

## DDL
```sql
CREATE TABLE dim_x (x_key INTEGER PRIMARY KEY, codigo_origen TEXT UNIQUE, ...);
CREATE TABLE fact_y (..., x_key INTEGER REFERENCES dim_x(x_key), metrica REAL);
```

## Cargar con `INSERT … SELECT`
Se pobla cada dimensión con `SELECT DISTINCT` desde el origen y luego los hechos haciendo `JOIN` contra las dimensiones para traer las claves sustitutas.

## SCD (Slowly Changing Dimensions)
Tipo 1: sobrescribir. Tipo 2: nueva fila con vigencia (`valido_desde`, `valido_hasta`, `es_actual`). Tipo 2 guarda la historia.
""",
            "ejemplo": r"""
-- Ejemplo de DDL (puedes ejecutarlo en la práctica de esta lección)
CREATE TABLE dim_fecha (
    fecha_key INTEGER PRIMARY KEY,      -- 20240105
    fecha TEXT UNIQUE,
    anio INTEGER, mes INTEGER, dia_semana INTEGER
);
INSERT INTO dim_fecha
SELECT DISTINCT CAST(strftime('%Y%m%d', fecha) AS INTEGER),
       fecha,
       CAST(strftime('%Y', fecha) AS INTEGER),
       CAST(strftime('%m', fecha) AS INTEGER),
       CAST(strftime('%w', fecha) AS INTEGER)
FROM ventas;
SELECT * FROM dim_fecha;
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-sqlite",
            "recursos": [
                ["Kimball Group: Dimensional Modeling Techniques", "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"],
                ["SQLite: CREATE TABLE", "https://www.sqlite.org/lang_createtable.html"],
                ["SQLite: INSERT", "https://www.sqlite.org/lang_insert.html"],
                ["Fundamentals of Data Engineering (Reis & Housley), cap. 8: Data Modeling", "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/"],
            ],
            "ejercicios": [
                {
                    "id": "sql-mod-1",
                    "titulo": "Construye el esquema estrella",
                    "tipo": "sql",
                    "enunciado": ESQUEMA + r"""
Escribe un **script** (varias sentencias separadas por `;`) que cree y llene:

1. `dim_cliente(cliente_key INTEGER PRIMARY KEY, cliente_id INTEGER UNIQUE, nombre TEXT, ciudad TEXT, segmento TEXT)` con todos los clientes; el segmento nulo debe quedar como `'sin segmento'`.
2. `dim_producto(producto_key INTEGER PRIMARY KEY, producto_id INTEGER UNIQUE, nombre TEXT, categoria TEXT)`.
3. `dim_fecha(fecha_key INTEGER PRIMARY KEY, fecha TEXT, anio INTEGER, mes INTEGER)` con una fila por **fecha distinta de ventas**, donde `fecha_key` es `YYYYMMDD` como entero.
4. `fact_ventas(venta_id INTEGER PRIMARY KEY, cliente_key INTEGER, producto_key INTEGER, fecha_key INTEGER, cantidad INTEGER, monto REAL)` con una fila por venta; `monto` = cantidad × precio.

Las claves sustitutas `cliente_key` y `producto_key` las genera SQLite (no copies los id de origen en ellas).

*Ejecutar corre el script y muestra lo que devuelva la última sentencia. Verificar consulta tus tablas.*
""",
                    "preparacion": BD + "def _desplazar(c):\n    c.execute('UPDATE clientes SET id = id + 100')\n    c.execute('UPDATE ventas SET cliente_id = cliente_id + 100')\n    return c\n_desplazar(conn)\ndef preparar():\n    c = _desplazar(crear_bd())\n    c.executescript(consulta)\n    return c\n",
                    "inicial": "-- Script DDL + carga\nCREATE TABLE dim_cliente (\n    cliente_key INTEGER PRIMARY KEY\n    -- completa\n);\n",
                    "pruebas": [
                        ["El script corre", "preparar()"],
                        ["dim_cliente", "c = preparar()\nr = filas('SELECT cliente_id, nombre, segmento FROM dim_cliente ORDER BY cliente_id', c)\nassert len(r) == 6 and r[4] == (105, 'Juan Gil', 'sin segmento'), r"],
                        ["Claves sustitutas propias", "c = preparar()\nr = filas('SELECT COUNT(*) FROM dim_cliente WHERE cliente_key = cliente_id', c)\nassert r == [(0,)], 'cliente_key no debe ser el id de origen'"],
                        ["dim_fecha", "c = preparar()\nr = filas('SELECT fecha_key, fecha, anio, mes FROM dim_fecha ORDER BY fecha_key', c)\nassert len(r) == 10 and r[0] == (20240105, '2024-01-05', 2024, 1), r[:2]"],
                        ["fact_ventas completa", "c = preparar()\nr = filas('SELECT COUNT(*), ROUND(SUM(monto), 2) FROM fact_ventas', c)\nassert r == [(12, 251.8)], r"],
                        ["Las claves de hechos resuelven a las dimensiones", "c = preparar()\nr = filas(\'\'\'SELECT c.ciudad, ROUND(SUM(f.monto), 2) FROM fact_ventas f JOIN dim_cliente c ON c.cliente_key = f.cliente_key JOIN dim_producto p ON p.producto_key = f.producto_key JOIN dim_fecha d ON d.fecha_key = f.fecha_key WHERE d.mes = 3 GROUP BY c.ciudad ORDER BY c.ciudad\'\'\', c)\nassert r == [('Buga', 16.8), ('Cali', 56.4), ('Palmira', 40.0)], r"],
                    ],
                    "pistas": [
                        "Una columna `INTEGER PRIMARY KEY` se autonumera en SQLite si no le das valor: inserta solo las demás columnas.",
                        "`INSERT INTO tabla (col1, col2) SELECT ... FROM origen;` llena una tabla desde otra.",
                        "Para la tabla de hechos haz JOIN de `ventas` con las dimensiones **por el id de origen** para obtener las claves sustitutas, y con `productos` para el precio.",
                    ],
                },
            ],
        },
    ],
}
