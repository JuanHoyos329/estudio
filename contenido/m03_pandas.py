"""Módulo 3 · Pandas (común a las dos rutas)."""

DATOS_PACIENTES = r'''import pandas as pd
import numpy as np
pacientes = pd.DataFrame({
    "id": [1, 2, 3, 4, 5, 6],
    "nombre": ["Ana", "Luis", "Eva", "Sofía", "Juan", "Marta"],
    "edad": [67, 45, 72, 30, 61, 80],
    "imc": [31.2, 24.0, 29.9, 33.1, 35.4, 30.0],
    "diabetes": [1, 0, 1, 0, 1, 1],
})
'''

DATOS_VENTAS = r'''import pandas as pd
import numpy as np
ventas = pd.DataFrame({
    "fecha": pd.to_datetime(["2024-01-05", "2024-01-20", "2024-02-03", "2024-02-15", "2024-02-28", "2024-03-01", "2024-03-09", "2024-03-30"]),
    "region": ["Norte", "Sur", "Norte", "Norte", "Sur", "Centro", "Sur", "Centro"],
    "producto": ["agua", "agua", "arroz", "agua", "arroz", "agua", "arroz", "arroz"],
    "cantidad": [10, 5, 3, 8, 6, 4, 7, 2],
    "precio": [2.5, 2.5, 3.0, 2.5, 3.0, 2.6, 3.1, 3.0],
})
'''

MODULO = {
    "id": "pandas",
    "titulo": "Pandas",
    "icono": "🐼",
    "lecciones": [
        {
            "id": "pd-basico",
            "titulo": "Series, DataFrames y selección",
            "nivel": "basico",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Recruitment-Analytics-Data-Warehouse", "Logistics-Delivery-Prediction-Platform"],
            "concepto": r"""
## Estructuras
- `Series`: array 1D con **índice** (etiquetas).
- `DataFrame`: tabla de columnas (cada una es una Series) que comparten índice.

## Selección (lo que más se confunde)
| Sintaxis | Selecciona por |
|---|---|
| `df["col"]`, `df[["a", "b"]]` | columnas |
| `df.loc[filas, columnas]` | **etiquetas** (incluye el final del rango) |
| `df.iloc[filas, columnas]` | **posiciones** (excluye el final) |
| `df[mascara]` | filas que cumplen una condición |

Condiciones combinadas con `&`, `|`, `~` y **paréntesis**: `df[(df.edad > 60) & (df.imc >= 30)]`. También `df.query("edad > 60 and imc >= 30")` y `isin([...])`, `between(a, b)`.

## Crear y transformar columnas
- `df["total"] = df.cantidad * df.precio` (vectorizado).
- `df.assign(total=lambda d: d.cantidad * d.precio)` devuelve un DataFrame **nuevo** (ideal para encadenar).
- `pd.cut(serie, bins, labels)` discretiza en rangos; `np.where` para dos opciones.

## Ordenar e inspeccionar
`head`, `info`, `describe`, `shape`, `dtypes`, `value_counts`, `sort_values(["a", "b"], ascending=[True, False])`, `reset_index(drop=True)`, `nlargest`.

## Pandas 3.0 (lo que corre aquí)
**Copy-on-Write** está activo: modificar un subconjunto nunca cambia el original y desaparece el famoso `SettingWithCopyWarning`. Las columnas de texto usan el tipo `str` por defecto.
""",
            "ejemplo": r"""
import pandas as pd

df = pd.DataFrame({
    "ciudad": ["Cali", "Buga", "Palmira", "Tuluá"],
    "poblacion": [2_280_000, 128_000, 312_000, 220_000],
    "altitud": [1018, 969, 1001, 973],
})
print(df.dtypes, "\n")
print(df.loc[1:2, ["ciudad", "altitud"]])     # etiquetas, incluye 2
print(df.iloc[1:2, 0:2])                       # posiciones, excluye 2
print(df[(df.poblacion > 200_000) & (df.altitud < 1010)])
print(df.query("altitud > 1000"))

df2 = df.assign(miles=lambda d: d.poblacion / 1000)
df2["tamano"] = pd.cut(df2.poblacion, bins=[0, 200_000, 1_000_000, float("inf")], labels=["pequeña", "mediana", "grande"])
print(df2.sort_values("poblacion", ascending=False))
""",
            "recursos": [
                ["10 minutes to pandas (guía oficial)", "https://pandas.pydata.org/docs/user_guide/10min.html"],
                ["Indexing and selecting data", "https://pandas.pydata.org/docs/user_guide/indexing.html"],
                ["Copy-on-Write en pandas", "https://pandas.pydata.org/docs/user_guide/copy_on_write.html"],
                ["Kaggle Learn: Pandas (curso corto)", "https://www.kaggle.com/learn/pandas"],
                ["Python for Data Analysis, 3ª ed. (Wes McKinney, libro libre)", "https://wesmckinney.com/book/"],
            ],
            "ejercicios": [
                {
                    "id": "pd-bas-1",
                    "titulo": "Pacientes en riesgo",
                    "enunciado": r"""
Tienes el DataFrame `pacientes` (ya cargado) con columnas `id, nombre, edad, imc, diabetes`.

Escribe `pacientes_riesgo(df)` que devuelva un **nuevo** DataFrame con los pacientes de **60 años o más** y **IMC ≥ 30**, solo con las columnas `id, edad, imc`, ordenado por `imc` de mayor a menor y con el índice reiniciado (0, 1, 2…).

Prueba tu función con `print(pacientes_riesgo(pacientes))`.
""",
                    "preparacion": DATOS_PACIENTES,
                    "inicial": "def pacientes_riesgo(df):\n    pass\n\n\nprint(pacientes_riesgo(pacientes))\n",
                    "pruebas": [
                        ["Filas y orden correctos", "r = pacientes_riesgo(pacientes)\nassert r['id'].tolist() == [5, 1, 6], f'ids: {r[\"id\"].tolist()}'"],
                        ["Solo las columnas pedidas", "r = pacientes_riesgo(pacientes)\nassert list(r.columns) == ['id', 'edad', 'imc'], list(r.columns)"],
                        ["Índice reiniciado", "assert pacientes_riesgo(pacientes).index.tolist() == [0, 1, 2]"],
                        ["No modifica el original", "pacientes_riesgo(pacientes)\nassert pacientes.shape == (6, 5)"],
                    ],
                    "pistas": [
                        "Construye una máscara con dos condiciones unidas con `&`. Cada condición entre paréntesis.",
                        "Después de filtrar: selecciona columnas con doble corchete, ordena con `sort_values` y reinicia con `reset_index`.",
                        "Puedes encadenar todo en una sola expresión con paréntesis alrededor.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-bas-2",
                    "titulo": "Columnas derivadas",
                    "enunciado": r"""
Con el DataFrame `ventas` (ya cargado: `fecha, region, producto, cantidad, precio`), escribe `enriquecer(df)` que devuelva un **nuevo** DataFrame con dos columnas extra:

- `total` = cantidad × precio
- `segmento`: `"bajo"` si total < 10, `"medio"` si 10 ≤ total < 20, `"alto"` si total ≥ 20.

Sin bucles ni `apply`.
""",
                    "preparacion": DATOS_VENTAS,
                    "inicial": "def enriquecer(df):\n    pass\n\n\nprint(enriquecer(ventas))\n",
                    "pruebas": [
                        ["Columna total", "r = enriquecer(ventas)\nassert np.allclose(r['total'], [25.0, 12.5, 9.0, 20.0, 18.0, 10.4, 21.7, 6.0]), r['total'].tolist()"],
                        ["Columna segmento", "r = enriquecer(ventas)\nassert [str(x) for x in r['segmento']] == ['alto', 'medio', 'bajo', 'alto', 'medio', 'medio', 'alto', 'bajo'], r['segmento'].tolist()"],
                        ["No modifica el original", "enriquecer(ventas)\nassert 'total' not in ventas.columns"],
                    ],
                    "pistas": [
                        "`assign` crea columnas y devuelve un DataFrame nuevo.",
                        "Para los segmentos mira `pd.cut` con `right=False` (intervalos cerrados a la izquierda), o `np.select`.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "pd-limpieza",
            "titulo": "Limpieza: nulos, tipos, duplicados y texto",
            "nivel": "basico",
            "repos": ["Data-Quality-ETL-Pipeline", "Healthcare-Data-Warehouse-ETL-Pipeline", "ODS3_SUICIDIO_Y_CONSUMO"],
            "concepto": r"""
## Nulos
- Detectar: `isna()`, `notna()`, `df.isna().sum()`, `df.isna().mean()` (proporción).
- Eliminar: `dropna(subset=[...], how="any"/"all", thresh=n)`.
- Imputar: `fillna(valor)`, `fillna(df.median(numeric_only=True))`, `ffill()`, `bfill()`, `interpolate()`.

## Tipos
- `astype("int64")`, `astype("category")`, `astype("string")`.
- `pd.to_numeric(s, errors="coerce")` convierte y deja `NaN` lo que no se puede (en tus ETL lo usaste muchísimo).
- `pd.to_datetime(s, format="%Y-%m-%d", errors="coerce")`.
- Enteros con nulos: `"Int64"` (con mayúscula) es el entero *nullable*.

## Duplicados
`duplicated(subset, keep="first"/"last"/False)`, `drop_duplicates(...)`.

## Texto vectorizado: el accesor `.str`
`.str.strip()`, `.str.lower()`, `.str.replace(patron, rep, regex=True)`, `.str.contains`, `.str.extract(r"(\d+)")`, `.str.split(expand=True)`, `.str.normalize("NFKD")`.

## Valores fuera de dominio
`clip(lower, upper)`, `between`, `where(cond, otro)`, `mask(cond, otro)`, `replace({...})`.
""",
            "ejemplo": r"""
import pandas as pd
import numpy as np

crudo = pd.DataFrame({
    "codigo": ["A1", "A2", "A2", "A3", None],
    "ciudad": ["  CALI", "buga ", "buga ", "Palmira", "cali"],
    "valor": ["10", "x", "x", "7.5", "3"],
})
print(crudo.isna().sum(), "\n")
limpio = (crudo
    .dropna(subset=["codigo"])
    .drop_duplicates()
    .assign(ciudad=lambda d: d.ciudad.str.strip().str.title(),
            valor=lambda d: pd.to_numeric(d.valor, errors="coerce")))
print(limpio)
print(limpio.valor.fillna(limpio.valor.median()))
print(pd.Series(["Tel: 300-123", "sin dato"]).str.extract(r"(\d{3})-(\d{3})"))
""",
            "recursos": [
                ["Working with missing data", "https://pandas.pydata.org/docs/user_guide/missing_data.html"],
                ["Working with text data (.str)", "https://pandas.pydata.org/docs/user_guide/text.html"],
                ["Paper: Tidy Data (Hadley Wickham, JSS 2014)", "https://www.jstatsoft.org/article/view/v059i10"],
                ["Kaggle Learn: Data Cleaning", "https://www.kaggle.com/learn/data-cleaning"],
            ],
            "ejercicios": [
                {
                    "id": "pd-lim-1",
                    "titulo": "Limpiar un extracto sucio",
                    "enunciado": r"""
El DataFrame `crudo` (ya cargado) viene de un CSV con problemas. Escribe `limpiar(df)` que devuelva un DataFrame nuevo aplicando, en este orden:

1. `nombre`: sin espacios en los extremos y en formato título (`"ana maría"` → `"Ana María"`).
2. `edad`: numérica; lo que no se pueda convertir queda nulo.
3. Eliminar filas **duplicadas por `id`**, conservando la **última** aparición.
4. Rellenar las edades nulas con la **mediana** de las edades (calculada después de quitar duplicados) y dejar la columna como entero (`int64`).
5. Índice reiniciado.

Ejecuta primero `print(crudo)` para ver los datos.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\ncrudo = pd.DataFrame({\n    'id': [1, 2, 2, 3, 4, 5],\n    'nombre': ['  ana maría', 'LUIS ', 'luis', 'eva', ' sofía', 'juan  '],\n    'edad': ['34', 'cuarenta', '41', None, '29', 'n/a'],\n})\n",
                    "inicial": "def limpiar(df):\n    pass\n\n\nprint(crudo)\n",
                    "pruebas": [
                        ["Nombres limpios", "r = limpiar(crudo)\nassert r['nombre'].tolist() == ['Ana María', 'Luis', 'Eva', 'Sofía', 'Juan'], r['nombre'].tolist()"],
                        ["Duplicado: se conserva el último", "r = limpiar(crudo)\nassert r['id'].tolist() == [1, 2, 3, 4, 5] and r.loc[1, 'edad'] == 41, r"],
                        ["Edades imputadas con la mediana", "r = limpiar(crudo)\nassert r['edad'].tolist() == [34, 41, 34, 29, 34], r['edad'].tolist()"],
                        ["Tipo entero", "assert limpiar(crudo)['edad'].dtype == 'int64', limpiar(crudo)['edad'].dtype"],
                        ["No modifica el original", "limpiar(crudo)\nassert crudo.shape == (6, 3) and crudo.loc[0, 'nombre'] == '  ana maría'"],
                    ],
                    "pistas": [
                        "Encadena `.assign(...)` para transformar columnas con `.str` y `pd.to_numeric(..., errors='coerce')`.",
                        "`drop_duplicates` tiene los parámetros `subset` y `keep`.",
                        "La mediana debe calcularse sobre el DataFrame ya sin duplicados: un `lambda d:` dentro de `assign` recibe el DataFrame en ese punto de la cadena.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-lim-2",
                    "titulo": "Reporte de calidad",
                    "enunciado": r"""
Escribe `reporte_calidad(df)` que devuelva un DataFrame con **una fila por columna** de `df` (el índice es el nombre de la columna) y estas columnas:

- `nulos`: cantidad de nulos,
- `pct_nulos`: porcentaje de nulos redondeado a 1 decimal (0–100),
- `unicos`: cantidad de valores distintos (sin contar nulos),
- `tipo`: el dtype como texto (`str(dtype)`).

Ordenado por `pct_nulos` descendente (en empate, conserva el orden original de las columnas).
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\ndatos = pd.DataFrame({\n    'a': [1, 2, None, 4],\n    'b': ['x', None, None, 'x'],\n    'c': [1.5, 1.5, 1.5, 1.5],\n    'd': [None, None, None, 1],\n})\n",
                    "inicial": "def reporte_calidad(df):\n    pass\n\n\nprint(reporte_calidad(datos))\n",
                    "pruebas": [
                        ["Orden por % de nulos", "r = reporte_calidad(datos)\nassert r.index.tolist() == ['d', 'b', 'a', 'c'], r.index.tolist()"],
                        ["Conteos", "r = reporte_calidad(datos)\nassert r.loc['d', 'nulos'] == 3 and r.loc['b', 'pct_nulos'] == 50.0 and r.loc['c', 'unicos'] == 1, r"],
                        ["Columnas del reporte", "assert list(reporte_calidad(datos).columns) == ['nulos', 'pct_nulos', 'unicos', 'tipo']"],
                        ["Tipo como texto", "r = reporte_calidad(datos)\nassert r.loc['c', 'tipo'] == 'float64', r.loc['c', 'tipo']"],
                    ],
                    "pistas": [
                        "`df.isna().sum()`, `df.isna().mean()` y `df.nunique()` devuelven Series indexadas por columna.",
                        "Puedes construir el reporte con `pd.DataFrame({...})` a partir de esas Series.",
                        "`df.dtypes.astype(str)` convierte los tipos a texto. Para orden estable: `sort_values(..., kind='stable')`.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "pd-groupby",
            "titulo": "Agrupar: groupby, agg y transform",
            "nivel": "intermedio",
            "repos": ["Music-Analytics-ETL-Platform", "Recruitment-Analytics-Data-Warehouse", "Logistics-Delivery-Prediction-Platform"],
            "concepto": r"""
## Split → Apply → Combine
`df.groupby(claves)` **divide** en grupos, **aplica** una función a cada uno y **combina** los resultados.

## Tres verbos distintos
| Método | Devuelve | Ejemplo |
|---|---|---|
| `agg` | una fila por grupo | total de ventas por región |
| `transform` | misma forma que el original | % de cada venta dentro de su región |
| `filter` | filas de los grupos que cumplen | regiones con más de 3 ventas |

## Agregación con nombre (*named aggregation*)
```python
df.groupby("region").agg(
    total=("monto", "sum"),
    ventas=("monto", "size"),
    ticket_medio=("monto", "mean"),
)
```
Produce nombres de columnas limpios, sin MultiIndex.

## Detalles útiles
- `as_index=False` o `.reset_index()` para tener las claves como columnas.
- `observed=True` con categóricas (evita grupos vacíos).
- `size()` cuenta filas; `count()` cuenta no-nulos.
- Top-N por grupo: ordenar y luego `groupby(...).head(n)`, o `nlargest`.
- `cumsum`, `rank`, `shift`, `diff` también funcionan por grupo.
""",
            "ejemplo": r"""
import pandas as pd

df = pd.DataFrame({
    "artista": ["A", "A", "B", "B", "B", "C"],
    "genero": ["pop", "pop", "rock", "rock", "rock", "pop"],
    "streams": [100, 300, 50, 70, 80, 500],
})
print(df.groupby("genero").agg(total=("streams", "sum"), canciones=("streams", "size"), media=("streams", "mean")))
df["pct_genero"] = df.streams / df.groupby("genero").streams.transform("sum")
df["rank_en_genero"] = df.groupby("genero").streams.rank(ascending=False)
print(df)
print(df.groupby("artista").filter(lambda g: len(g) >= 2))
""",
            "recursos": [
                ["Group by: split-apply-combine (guía oficial)", "https://pandas.pydata.org/docs/user_guide/groupby.html"],
                ["Paper: The Split-Apply-Combine Strategy (Wickham, JSS 2011)", "https://www.jstatsoft.org/article/view/v040i01"],
                ["Real Python: pandas GroupBy", "https://realpython.com/pandas-groupby/"],
                ["Kaggle Learn: Grouping and Sorting", "https://www.kaggle.com/code/residentmario/grouping-and-sorting"],
            ],
            "ejercicios": [
                {
                    "id": "pd-grp-1",
                    "titulo": "Resumen por región",
                    "enunciado": r"""
Con `ventas` (ya cargado), escribe `resumen_region(df)` que devuelva un DataFrame con **una fila por región** (la región como **columna**, no índice) y columnas:

`region, unidades` (suma de cantidad), `ingresos` (suma de cantidad × precio, redondeado a 2), `n_ventas` (número de filas), `producto_top` (el producto con más **unidades** en esa región).

Ordenado por `ingresos` descendente.
""",
                    "preparacion": DATOS_VENTAS,
                    "inicial": "def resumen_region(df):\n    pass\n\n\nprint(resumen_region(ventas))\n",
                    "pruebas": [
                        ["Orden y regiones", "r = resumen_region(ventas)\nassert r['region'].tolist() == ['Norte', 'Sur', 'Centro'], r['region'].tolist()"],
                        ["Unidades e ingresos", "r = resumen_region(ventas).set_index('region')\nassert r.loc['Norte', 'unidades'] == 21 and r.loc['Sur', 'ingresos'] == 52.2, r"],
                        ["n_ventas", "r = resumen_region(ventas).set_index('region')\nassert r['n_ventas'].to_dict() == {'Norte': 3, 'Sur': 3, 'Centro': 2}"],
                        ["producto_top", "r = resumen_region(ventas).set_index('region')\nassert r['producto_top'].to_dict() == {'Norte': 'agua', 'Sur': 'arroz', 'Centro': 'agua'}, r['producto_top'].to_dict()"],
                        ["Columnas", "assert list(resumen_region(ventas).columns) == ['region', 'unidades', 'ingresos', 'n_ventas', 'producto_top']"],
                    ],
                    "pistas": [
                        "Crea primero la columna de ingresos con `assign` y luego agrupa con *named aggregation*.",
                        "Para `producto_top` necesitas otro agrupamiento: unidades por (región, producto) y luego, por región, el producto con el máximo (`idxmax` es útil).",
                        "Une ambos resultados (por ejemplo con `join` o `map`) y termina con `sort_values` y `reset_index`.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-grp-2",
                    "titulo": "Participación y ranking dentro del grupo",
                    "enunciado": r"""
Escribe `participacion(df)` que devuelva una **copia** de `ventas` con dos columnas nuevas:

- `pct_region`: porcentaje (0–100, redondeado a 1 decimal) que representa la **cantidad** de esa venta sobre el total de cantidad de su región.
- `es_mayor`: `True` si es la venta con mayor cantidad de su región.

Sin bucles ni `apply`: usa `transform`.
""",
                    "preparacion": DATOS_VENTAS,
                    "inicial": "def participacion(df):\n    pass\n\n\nprint(participacion(ventas))\n",
                    "pruebas": [
                        ["pct_region", "r = participacion(ventas)\nassert r['pct_region'].tolist() == [47.6, 27.8, 14.3, 38.1, 33.3, 66.7, 38.9, 33.3], r['pct_region'].tolist()"],
                        ["es_mayor", "r = participacion(ventas)\nassert r['es_mayor'].tolist() == [True, False, False, False, False, True, True, False], r['es_mayor'].tolist()"],
                        ["Misma cantidad de filas", "assert len(participacion(ventas)) == len(ventas)"],
                    ],
                    "pistas": [
                        "`agg` devuelve una fila por grupo; necesitas un valor por fila original. Investiga la diferencia entre `agg` y `transform` en la [guía de groupby](https://pandas.pydata.org/docs/user_guide/groupby.html#transformation).",
                        "Para `es_mayor`, piensa qué estadístico del grupo necesitas comparar contra cada fila, con la misma técnica de la pista anterior.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "pd-merge",
            "titulo": "Combinar y remodelar: merge, concat, pivot y melt",
            "nivel": "intermedio",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "Recruitment-Analytics-Data-Warehouse", "Music-Analytics-ETL-Platform"],
            "concepto": r"""
## `merge` (joins)
```python
pd.merge(hechos, dim_producto, on="producto_id", how="left", validate="many_to_one", indicator=True)
```
- `how`: `inner`, `left`, `right`, `outer`, `cross`.
- `left_on`/`right_on` si las columnas se llaman distinto; `suffixes` para columnas repetidas.
- **`validate`** detecta duplicados inesperados en las dimensiones (un clásico bug de data warehouse que multiplica filas).
- `indicator=True` agrega `_merge` para saber qué filas no encontraron pareja.

## `concat`
Apilar DataFrames: `pd.concat([df1, df2], ignore_index=True)` (filas) o `axis=1` (columnas).

## Remodelar
- **Ancho → largo**: `melt(id_vars, value_vars, var_name, value_name)`.
- **Largo → ancho**: `pivot(index, columns, values)` (sin duplicados) o `pivot_table(..., aggfunc="sum", fill_value=0)` (agrega duplicados).
- `stack`/`unstack` mueven niveles entre índice y columnas.
- `pd.crosstab` para tablas de frecuencia.

En tus data warehouses (Healthcare, Recruitment) construiste **esquemas estrella**: una tabla de hechos con claves foráneas a dimensiones. Eso en pandas es una cadena de `merge`.
""",
            "ejemplo": r"""
import pandas as pd

hechos = pd.DataFrame({"cliente_id": [1, 2, 1, 4], "monto": [100, 50, 30, 80]})
dim_cliente = pd.DataFrame({"cliente_id": [1, 2, 3], "segmento": ["oro", "plata", "oro"]})

m = hechos.merge(dim_cliente, on="cliente_id", how="left", validate="many_to_one", indicator=True)
print(m)
print("sin dimensión:", m.loc[m._merge == "left_only", "cliente_id"].tolist())

ancho = pd.DataFrame({"estacion": ["Buga", "Cali"], "ene": [80, 60], "feb": [95, 70]})
largo = ancho.melt(id_vars="estacion", var_name="mes", value_name="mm")
print(largo)
print(largo.pivot(index="estacion", columns="mes", values="mm"))
""",
            "recursos": [
                ["Merge, join, concatenate and compare (guía oficial)", "https://pandas.pydata.org/docs/user_guide/merging.html"],
                ["Reshaping and pivot tables (guía oficial)", "https://pandas.pydata.org/docs/user_guide/reshaping.html"],
                ["Kimball Group: Dimensional Modeling Techniques", "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"],
                ["Visual guide to SQL joins (para relacionar con merge)", "https://blog.codinghorror.com/a-visual-explanation-of-sql-joins/"],
            ],
            "ejercicios": [
                {
                    "id": "pd-mrg-1",
                    "titulo": "Armar la tabla de hechos",
                    "enunciado": r"""
Tienes `hechos` (ventas con `producto_id`, `tienda_id`, `cantidad`), `dim_producto` (`producto_id`, `nombre`, `precio`) y `dim_tienda` (`tienda_id`, `ciudad`).

Escribe `construir(hechos, dim_producto, dim_tienda)` que devuelva una tupla `(tabla, huerfanos)`:
- `tabla`: los hechos **que sí tienen producto y tienda**, con columnas `producto_id, tienda_id, cantidad, nombre, precio, ciudad, total` (total = cantidad × precio), en el orden original de `hechos` y con índice reiniciado.
- `huerfanos`: lista de los `producto_id` (en orden, puede repetir) de los hechos cuyo producto **no existe** en `dim_producto`.

Además, si `dim_producto` tuviera `producto_id` duplicados, tu función debe **fallar** (lanzar un error) en lugar de duplicar filas en silencio.
""",
                    "preparacion": "import pandas as pd\nhechos = pd.DataFrame({'producto_id': [10, 20, 99, 10, 30], 'tienda_id': [1, 2, 1, 3, 2], 'cantidad': [3, 1, 5, 2, 4]})\ndim_producto = pd.DataFrame({'producto_id': [10, 20, 30], 'nombre': ['agua', 'arroz', 'manta'], 'precio': [2.5, 3.0, 40.0]})\ndim_tienda = pd.DataFrame({'tienda_id': [1, 2], 'ciudad': ['Cali', 'Buga']})\n",
                    "inicial": "import pandas as pd\n\ndef construir(hechos, dim_producto, dim_tienda):\n    pass\n\n\ntabla, huerfanos = construir(hechos, dim_producto, dim_tienda)\nprint(tabla, huerfanos)\n",
                    "pruebas": [
                        ["Filas válidas", "t, h = construir(hechos, dim_producto, dim_tienda)\nassert t['producto_id'].tolist() == [10, 20, 30] and t['tienda_id'].tolist() == [1, 2, 2], t"],
                        ["Columnas y total", "t, h = construir(hechos, dim_producto, dim_tienda)\nassert list(t.columns) == ['producto_id', 'tienda_id', 'cantidad', 'nombre', 'precio', 'ciudad', 'total'], list(t.columns)\nassert t['total'].tolist() == [7.5, 3.0, 160.0]"],
                        ["Huérfanos", "t, h = construir(hechos, dim_producto, dim_tienda)\nassert list(h) == [99], h"],
                        ["Índice reiniciado", "t, _ = construir(hechos, dim_producto, dim_tienda)\nassert t.index.tolist() == [0, 1, 2]"],
                        ["Falla con dimensión duplicada", "dup = pd.concat([dim_producto, dim_producto.iloc[[0]]])\ntry:\n    construir(hechos, dup, dim_tienda)\n    raise AssertionError('debía fallar: la dimensión tiene claves duplicadas')\nexcept AssertionError:\n    raise\nexcept Exception:\n    pass"],
                    ],
                    "pistas": [
                        "Revisa los parámetros `how`, `indicator` y `validate` de [DataFrame.merge](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html): uno conserva filas, otro marca su origen y otro protege contra duplicados.",
                        "La columna que agrega `indicator` dice de qué tabla vino cada fila. ¿Qué valor tienen las que no encontraron pareja?",
                        "Para quedarte solo con los que tienen ambas dimensiones, un `inner` join en el segundo merge filtra solo.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-mrg-2",
                    "titulo": "Pivot y melt",
                    "enunciado": r"""
1. `tabla_mensual(df)`: con `ventas`, devuelve una tabla con **meses** (`"2024-01"`, …) como índice, **regiones** como columnas (en orden alfabético) y la suma de `cantidad` como valores, con `0` donde no hubo ventas. Los valores deben ser enteros.

2. `a_largo(tabla)`: recibe una tabla con ese formato y la convierte de nuevo a formato largo con columnas `mes, region, cantidad`, **sin** las filas con cantidad 0, ordenada por `mes` y `region`, con índice reiniciado.
""",
                    "preparacion": DATOS_VENTAS,
                    "inicial": "def tabla_mensual(df):\n    pass\n\n\ndef a_largo(tabla):\n    pass\n\n\nt = tabla_mensual(ventas)\nprint(t)\nprint(a_largo(t))\n",
                    "pruebas": [
                        ["Forma de la tabla", "t = tabla_mensual(ventas)\nassert t.index.tolist() == ['2024-01', '2024-02', '2024-03'], t.index.tolist()\nassert t.columns.tolist() == ['Centro', 'Norte', 'Sur'], t.columns.tolist()"],
                        ["Valores", "t = tabla_mensual(ventas)\nassert t.values.tolist() == [[0, 10, 5], [0, 11, 6], [6, 0, 7]], t.values.tolist()"],
                        ["a_largo", "l = a_largo(tabla_mensual(ventas))\nassert list(l.columns) == ['mes', 'region', 'cantidad'], list(l.columns)\nassert len(l) == 6 and l.iloc[0].tolist() == ['2024-01', 'Norte', 10], l"],
                    ],
                    "pistas": [
                        "Para obtener el mes como texto, revisa el accesor `.dt` (formatear fechas o convertirlas a periodos).",
                        "Investiga `pivot_table`: qué parámetros definen la función de agregación y el valor para celdas vacías. Las pruebas solo miran los valores, no los nombres de los ejes.",
                        "Para volver a largo: `reset_index` + `melt`, luego filtra, ordena y reinicia el índice.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "pd-fechas",
            "titulo": "Fechas y series de tiempo",
            "nivel": "intermedio",
            "repos": ["lluvia-valle-kan", "Logistics-Delivery-Prediction-Platform", "Proyecto-3"],
            "concepto": r"""
## Convertir
`pd.to_datetime(serie, format=..., errors="coerce")`. Con el formato explícito es más rápido y evita ambigüedades día/mes.

## El accesor `.dt`
`.dt.year`, `.dt.month`, `.dt.day`, `.dt.hour`, `.dt.dayofweek` (lunes = 0), `.dt.day_name()`, `.dt.to_period("M")`, `.dt.strftime(...)`, `.dt.total_seconds()` (en diferencias). En Logistics creaste justo estas features.

## Índice de tiempo
Con un `DatetimeIndex` (`set_index("fecha")`) se habilitan:
- `resample("ME")` (fin de mes), `"W"`, `"D"`, `"h"`: agrupar por periodos → `.sum()`, `.mean()`.
- `asfreq("D")` para insertar fechas faltantes.
- Selección por texto: `df.loc["2024-03"]`.

## Ventanas
- `rolling(7).mean()` (media móvil de 7 observaciones), `rolling("7D")` (7 días calendario), `min_periods`.
- `expanding()` acumulado, `ewm(span=...)` exponencial.
- `shift(1)` desfasa (lags para modelos), `diff()`, `pct_change()`.

## Huecos
`interpolate(method="time")`, `ffill(limit=...)`.
""",
            "ejemplo": r"""
import pandas as pd
import numpy as np

fechas = pd.date_range("2024-01-01", periods=60, freq="D")
rng = np.random.default_rng(0)
serie = pd.Series(rng.gamma(1.5, 4, 60).round(1), index=fechas, name="mm")

print(serie.resample("ME").agg(["sum", "mean", "max"]))
print(serie.rolling(7).mean().tail(3))
print(serie.loc["2024-02-10":"2024-02-12"])

df = pd.DataFrame({"inicio": pd.to_datetime(["2024-03-01 08:15", "2024-03-02 17:40"]),
                   "fin": pd.to_datetime(["2024-03-01 09:00", "2024-03-02 19:10"])})
df["duracion_min"] = (df.fin - df.inicio).dt.total_seconds() / 60
df["hora"] = df.inicio.dt.hour
df["dia"] = df.inicio.dt.day_name()
print(df)
""",
            "recursos": [
                ["Time series / date functionality (guía oficial)", "https://pandas.pydata.org/docs/user_guide/timeseries.html"],
                ["Windowing operations (rolling, expanding, ewm)", "https://pandas.pydata.org/docs/user_guide/window.html"],
                ["Offset aliases (frecuencias)", "https://pandas.pydata.org/docs/user_guide/timeseries.html#offset-aliases"],
                ["Forecasting: Principles and Practice (Hyndman, libro libre)", "https://otexts.com/fpp3/"],
            ],
            "ejercicios": [
                {
                    "id": "pd-fec-1",
                    "titulo": "Lluvia mensual y anomalías",
                    "enunciado": r"""
`lluvia` es un DataFrame con columnas `fecha` (texto `"DD/MM/YYYY"`) y `mm` para una estación. Puede haber días faltantes.

1. `mensual(df)`: devuelve una **Series** con el total de lluvia por mes, con índice de fechas de **fin de mes**.
2. `anomalias(df, ventana=7, k=2)`: devuelve una lista de fechas (texto `"YYYY-MM-DD"`) de los días cuya lluvia supera la **media móvil** de los `ventana` días **anteriores** (sin incluir el día actual) en más de `k` desviaciones estándar móviles de esos mismos días. Usa ventana por número de observaciones.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\n_f = pd.date_range('2024-01-01', '2024-03-31', freq='D')\n_mm = np.tile([0.0, 2.0, 1.0, 3.0, 0.0, 1.5, 2.5], 13)[:len(_f)]\n_mm[20] = 40.0\n_mm[70] = 35.0\nlluvia = pd.DataFrame({'fecha': _f.strftime('%d/%m/%Y'), 'mm': _mm}).drop(index=[5, 40]).reset_index(drop=True)\n",
                    "inicial": "import pandas as pd\n\ndef mensual(df):\n    pass\n\n\ndef anomalias(df, ventana=7, k=2):\n    pass\n\n\nprint(mensual(lluvia))\nprint(anomalias(lluvia))\n",
                    "pruebas": [
                        ["Totales mensuales", "m = mensual(lluvia)\nassert [round(v, 1) for v in m.tolist()] == [79.0, 41.5, 79.0], m.tolist()"],
                        ["Índice fin de mes", "m = mensual(lluvia)\nassert [d.strftime('%Y-%m-%d') for d in m.index] == ['2024-01-31', '2024-02-29', '2024-03-31'], m.index"],
                        ["Anomalías detectadas", "r = anomalias(lluvia)\nassert r == ['2024-01-21', '2024-03-11'], r"],
                        ["No usa el día actual en la ventana", "r = anomalias(lluvia, ventana=3, k=1)\nassert '2024-01-21' in r"],
                    ],
                    "pistas": [
                        "Las fechas vienen como texto día/mes/año. Revisa el parámetro `format` de `pd.to_datetime` y luego usa la fecha como índice.",
                        "Con un índice de fechas, investiga `resample` y los [alias de frecuencia](https://pandas.pydata.org/docs/user_guide/timeseries.html#offset-aliases) (en pandas 3 el de fin de mes cambió).",
                        "Para que la ventana no incluya el día actual, combina `rolling` con un desplazamiento de la serie (busca `shift`).",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-fec-2",
                    "titulo": "Features de tiempo para un modelo",
                    "enunciado": r"""
Como en tu proyecto de Logistics, escribe `features_tiempo(df)` que reciba un DataFrame con `pedido` (datetime) y `entrega` (datetime) y devuelva una **copia** con estas columnas nuevas:

- `minutos`: duración de la entrega en minutos (float),
- `hora`: hora del pedido (0–23),
- `dia_semana`: 0 = lunes … 6 = domingo,
- `fin_de_semana`: `True` si es sábado o domingo,
- `franja`: `"madrugada"` (0–5), `"mañana"` (6–11), `"tarde"` (12–17), `"noche"` (18–23) según la hora del pedido,
- `retraso_vs_media_dia`: minutos menos la media de minutos de los pedidos del **mismo día de la semana**.
""",
                    "preparacion": "import pandas as pd\npedidos = pd.DataFrame({\n    'pedido': pd.to_datetime(['2024-03-01 08:10', '2024-03-02 13:00', '2024-03-08 19:30', '2024-03-03 02:15', '2024-03-08 10:00']),\n    'entrega': pd.to_datetime(['2024-03-01 08:55', '2024-03-02 14:30', '2024-03-08 20:00', '2024-03-03 03:15', '2024-03-08 11:00']),\n})\n",
                    "inicial": "import pandas as pd\n\ndef features_tiempo(df):\n    pass\n\n\nprint(features_tiempo(pedidos))\n",
                    "pruebas": [
                        ["minutos, hora y día", "r = features_tiempo(pedidos)\nassert r['minutos'].tolist() == [45.0, 90.0, 30.0, 60.0, 60.0], r['minutos'].tolist()\nassert r['hora'].tolist() == [8, 13, 19, 2, 10] and r['dia_semana'].tolist() == [4, 5, 4, 6, 4]"],
                        ["fin_de_semana", "assert features_tiempo(pedidos)['fin_de_semana'].tolist() == [False, True, False, True, False]"],
                        ["franja", "r = features_tiempo(pedidos)\nassert [str(x) for x in r['franja']] == ['mañana', 'tarde', 'noche', 'madrugada', 'mañana'], r['franja'].tolist()"],
                        ["retraso_vs_media_dia", "r = features_tiempo(pedidos)\nassert [round(x, 2) for x in r['retraso_vs_media_dia']] == [0.0, 0.0, -15.0, 0.0, 15.0], r['retraso_vs_media_dia'].tolist()"],
                        ["No modifica el original", "features_tiempo(pedidos)\nassert list(pedidos.columns) == ['pedido', 'entrega']"],
                    ],
                    "pistas": [
                        "Restar dos columnas datetime da un `timedelta`; `.dt.total_seconds()` lo convierte a número.",
                        "Para convertir horas en franjas, investiga `pd.cut`. Ojo con qué borde de cada intervalo es inclusivo.",
                        "Necesitas la media del grupo repetida en cada fila: mira `transform` en la guía de groupby.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "pd-rendimiento",
            "titulo": "Pandas profesional: method chaining, apply vs vectorizado y memoria",
            "nivel": "avanzado",
            "repos": ["Healthcare-Data-Warehouse-ETL-Pipeline", "ODS3_SUICIDIO_Y_CONSUMO", "Music-Analytics-ETL-Platform"],
            "concepto": r"""
## Method chaining
Encadenar transformaciones en una sola expresión, sin variables intermedias ni `inplace`:
```python
resultado = (df
    .query("monto > 0")
    .assign(mes=lambda d: d.fecha.dt.to_period("M"))
    .groupby("mes", as_index=False)
    .agg(total=("monto", "sum"))
    .pipe(validar_no_vacio))      # .pipe llama a tu propia función
```
Se lee de arriba a abajo como una receta y cada paso es fácil de comentar o probar.

## `apply` vs vectorizado
`apply(axis=1)` ejecuta una función de Python **por fila**: puede ser 100× más lento. Alternativas en orden de preferencia:
1. Operaciones aritméticas entre columnas.
2. Métodos `.str`, `.dt`, `.map(dict)`, `isin`, `between`, `clip`.
3. `np.where` / `np.select` para condiciones.
4. `merge` con una tabla de búsqueda en vez de un `if` gigante.

## Memoria
- `df.memory_usage(deep=True)` mide de verdad (incluye texto).
- Enteros/floats más pequeños: `pd.to_numeric(s, downcast="integer")`.
- Columnas de texto con pocos valores distintos → `category` (ahorro enorme).
- Leer solo lo necesario: `read_csv(usecols=..., dtype=...)` o formato Parquet.
""",
            "ejemplo": r"""
import pandas as pd
import numpy as np
import time

n = 200_000
rng = np.random.default_rng(0)
df = pd.DataFrame({"precio": rng.uniform(1, 100, n), "cantidad": rng.integers(1, 10, n),
                   "ciudad": rng.choice(["Cali", "Buga", "Palmira", "Tuluá"], n)})

t = time.perf_counter()
lento = df.apply(lambda f: f.precio * f.cantidad if f.cantidad > 5 else 0, axis=1)
print(f"apply:        {time.perf_counter() - t:.3f}s")
t = time.perf_counter()
rapido = np.where(df.cantidad > 5, df.precio * df.cantidad, 0)
print(f"vectorizado:  {time.perf_counter() - t:.4f}s", np.allclose(lento, rapido))

antes = df.memory_usage(deep=True).sum()
df2 = df.astype({"ciudad": "category"})
print(f"memoria: {antes/1e6:.1f} MB -> {df2.memory_usage(deep=True).sum()/1e6:.1f} MB")
""",
            "recursos": [
                ["Enhancing performance (guía oficial)", "https://pandas.pydata.org/docs/user_guide/enhancingperf.html"],
                ["Scaling to large datasets (guía oficial)", "https://pandas.pydata.org/docs/user_guide/scale.html"],
                ["Modern Pandas (Tom Augspurger): method chaining", "https://tomaugspurger.net/posts/method-chaining/"],
                ["Effective Pandas (Matt Harrison, repo de ejemplos)", "https://github.com/mattharrison/effective_pandas_book"],
                ["Categorical data (guía oficial)", "https://pandas.pydata.org/docs/user_guide/categorical.html"],
            ],
            "ejercicios": [
                {
                    "id": "pd-ren-1",
                    "titulo": "Reescribir sin apply",
                    "enunciado": r"""
Un compañero escribió una transformación con `apply(axis=1)` que tarda minutos con millones de filas. Implementa `tarifa(df)` **sin `apply`, sin bucles y sin `iterrows`**, que devuelva una **Series** con la tarifa de envío de cada fila según estas reglas (en este orden de prioridad):

1. Si `peso_kg` es nulo → tarifa `NaN`.
2. Si `express` es `True` → `15 + 4 × peso_kg`.
3. Si `zona` es `"rural"` → `10 + 3 × peso_kg`.
4. En otro caso → `5 + 2 × peso_kg`.
5. Aplica un **descuento del 10 %** si `cliente` está en la lista `clientes_vip`.

Redondea a 2 decimales. Debe procesar 500 000 filas en menos de 2 s.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\nclientes_vip = ['C1', 'C7']\nenvios = pd.DataFrame({\n    'cliente': ['C1', 'C2', 'C3', 'C7', 'C4'],\n    'peso_kg': [2.0, 1.0, np.nan, 3.0, 5.0],\n    'zona': ['urbana', 'rural', 'urbana', 'rural', 'urbana'],\n    'express': [False, False, True, True, False],\n})\n",
                    "inicial": "import numpy as np\nimport pandas as pd\n\ndef tarifa(df):\n    pass\n\n\nprint(tarifa(envios))\n",
                    "pruebas": [
                        ["Valores", "r = tarifa(envios)\nassert np.allclose(r.values, [8.1, 13.0, np.nan, 24.3, 15.0], equal_nan=True), r.tolist()"],
                        ["Devuelve Series alineada", "r = tarifa(envios)\nassert isinstance(r, pd.Series) and r.index.equals(envios.index)"],
                        ["Rendimiento 500 000 filas", "import time\nrng = np.random.default_rng(0)\nn = 500_000\ngrande = pd.DataFrame({'cliente': rng.choice(['C1', 'C2', 'C7', 'C9'], n), 'peso_kg': rng.uniform(0, 10, n), 'zona': rng.choice(['urbana', 'rural'], n), 'express': rng.random(n) < 0.2})\nt = time.time(); r = tarifa(grande)\nassert len(r) == n and time.time() - t < 2, 'demasiado lento'"],
                    ],
                    "pistas": [
                        "Para varias condiciones en orden investiga `np.select`: la primera condición que se cumple gana.",
                        "El caso nulo se resuelve solo: cualquier operación con `NaN` da `NaN`.",
                        "Para el descuento, busca cómo saber si un valor pertenece a una lista (`isin`) y cómo elegir entre dos valores según una condición.",
                    ],
                    "etiquetas": ["print"],
                },
                {
                    "id": "pd-ren-2",
                    "titulo": "Pipeline encadenado y optimización de memoria",
                    "enunciado": r"""
1. `optimizar(df)`: devuelve una copia donde las columnas enteras usen el tipo entero **más pequeño** posible, las float usen `float32` y las columnas de texto con **menos del 50 %** de valores únicos se conviertan a `category`. Las demás de texto quedan igual.

2. `pipeline(df)`: con **una sola expresión encadenada** (un `return (df ... )`), sobre el mismo DataFrame: filtra `monto > 0`, crea `mes` (texto `"YYYY-MM"` desde `fecha`), agrupa por `ciudad` y `mes` sumando `monto` en una columna `total` (claves como columnas), y ordena por `total` descendente con índice reiniciado.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\n_rng = np.random.default_rng(1)\n_n = 20000\ntransacciones = pd.DataFrame({\n    'id': np.arange(_n, dtype='int64'),\n    'ciudad': _rng.choice(['Cali', 'Buga', 'Palmira'], _n),\n    'codigo': [f'TX{i:06d}' for i in range(_n)],\n    'monto': _rng.normal(50, 30, _n).round(2),\n    'fecha': pd.Timestamp('2024-01-01') + pd.to_timedelta(_rng.integers(0, 90, _n), unit='D'),\n    'unidades': _rng.integers(1, 100, _n).astype('int64'),\n})\n",
                    "inicial": "import pandas as pd\n\ndef optimizar(df):\n    pass\n\n\ndef pipeline(df):\n    pass\n\n\nprint(transacciones.memory_usage(deep=True).sum(), optimizar(transacciones).memory_usage(deep=True).sum())\nprint(pipeline(transacciones).head())\n",
                    "pruebas": [
                        ["Tipos optimizados", "o = optimizar(transacciones)\nassert str(o['unidades'].dtype) == 'int8', o.dtypes\nassert str(o['id'].dtype) == 'int16', o.dtypes\nassert str(o['monto'].dtype) == 'float32' and str(o['ciudad'].dtype) == 'category'"],
                        ["Texto de alta cardinalidad no cambia", "o = optimizar(transacciones)\nassert str(o['codigo'].dtype) != 'category'"],
                        ["Ahorro de memoria > 40 %", "a = transacciones.memory_usage(deep=True).sum(); b = optimizar(transacciones).memory_usage(deep=True).sum()\nassert b < 0.6 * a, f'{a} -> {b}'"],
                        ["Mismos valores", "o = optimizar(transacciones)\nassert (o['unidades'] == transacciones['unidades']).all() and (o['ciudad'].astype(str) == transacciones['ciudad']).all()"],
                        ["pipeline", "p = pipeline(transacciones)\nassert list(p.columns) == ['ciudad', 'mes', 'total'], list(p.columns)\nassert len(p) == 9 and p['total'].is_monotonic_decreasing and p.index.tolist() == list(range(9))"],
                        ["pipeline: totales", "p = pipeline(transacciones)\nt = transacciones[transacciones.monto > 0]\nassert np.isclose(p['total'].sum(), t['monto'].sum())"],
                    ],
                    "pistas": [
                        "Revisa `select_dtypes` para elegir columnas por tipo y el parámetro `downcast` de `pd.to_numeric`.",
                        "Para decidir `category`: compara `nunique()` con la longitud de la columna.",
                        "Para encadenar, investiga `assign` con funciones `lambda` y la *named aggregation* de `agg` ([guía](https://pandas.pydata.org/docs/user_guide/groupby.html#named-aggregation)).",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
    ],
}
