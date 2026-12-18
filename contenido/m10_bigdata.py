"""Módulo 10 · Big Data: MapReduce, Java y Spark (ruta de datos)."""

MODULO = {
    "id": "bigdata",
    "titulo": "Big Data",
    "icono": "🐘",
    "lecciones": [
        {
            "id": "bd-mapreduce",
            "titulo": "MapReduce: pensar en map, shuffle y reduce",
            "nivel": "intermedio",
            "repos": ["Vehicle-Marketplace-Platform"],
            "concepto": r"""
## El modelo
Cuando los datos no caben en una máquina, se divide el trabajo en tres fases que se pueden paralelizar en un clúster:

1. **Map**: cada registro → cero o más pares `(clave, valor)`. Corre en paralelo sobre bloques del archivo.
2. **Shuffle** (y sort): el sistema agrupa todos los valores de la misma clave y los envía al mismo nodo. Es la fase **cara** (viaja por la red).
3. **Reduce**: para cada clave, combina su lista de valores en un resultado.

Un **combiner** es un mini-reduce local después del map que reduce lo que viaja en el shuffle (solo sirve si la operación es asociativa y conmutativa, como la suma).

## Por qué importa hoy
Hadoop MapReduce casi no se escribe a mano, pero **Spark**, **Flink**, **Beam** y hasta `GROUP BY` en un warehouse distribuido siguen esta lógica. Entender el shuffle explica por qué un `groupBy` o un `join` en Spark es lento y por qué importa particionar bien.

## Funcional
`map`, `filter` y `reduce` (de `functools`) son las mismas ideas en Python puro; en Java son los **Streams** (`map`, `filter`, `collect(groupingBy(...))`).
""",
            "ejemplo": r"""
from functools import reduce
from itertools import groupby

lineas = ["cali buga", "buga palmira buga"]
pares = [(palabra, 1) for linea in lineas for palabra in linea.split()]   # map
pares.sort(key=lambda p: p[0])                                             # shuffle/sort
for clave, grupo in groupby(pares, key=lambda p: p[0]):                    # reduce
    print(clave, reduce(lambda a, b: a + b, (v for _, v in grupo)))
""",
            "recursos": [
                ["Paper: MapReduce: Simplified Data Processing on Large Clusters (Dean & Ghemawat, 2004)", "https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/"],
                ["Hadoop MapReduce Tutorial (WordCount)", "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"],
                ["Mining of Massive Datasets, cap. 2 (Stanford, libro libre)", "http://www.mmds.org/"],
                ["functools.reduce (docs)", "https://docs.python.org/es/3/library/functools.html#functools.reduce"],
            ],
            "ejercicios": [
                {
                    "id": "bd-mr-1",
                    "titulo": "Motor MapReduce en miniatura",
                    "enunciado": r"""
Escribe `mapreduce(registros, mapper, reducer, combiner=None)`:

- `mapper(registro)` devuelve un **iterable** de pares `(clave, valor)`.
- `combiner(clave, valores)` (opcional) se aplica **por registro** a la salida de su mapper agrupada por clave, y devuelve un único valor (simula el combiner local).
- Shuffle: agrupa todos los valores por clave.
- `reducer(clave, valores)` devuelve el resultado final de esa clave.
- Devuelve un **dict** `{clave: resultado}` con las claves **ordenadas**.

Luego úsalo para escribir `conteo_palabras(lineas)` (palabras en minúscula) y `promedio_por_ciudad(ventas)` donde `ventas` son tuplas `(ciudad, monto)` y el resultado es el monto promedio redondeado a 2. Para el promedio, piensa qué valor debe emitir el mapper para que funcione **también con combiner**.
""",
                    "inicial": "def mapreduce(registros, mapper, reducer, combiner=None):\n    pass\n\n\ndef conteo_palabras(lineas):\n    pass\n\n\ndef promedio_por_ciudad(ventas):\n    pass\n",
                    "pruebas": [
                        ["Motor con suma", "r = mapreduce(['a b a', 'b c'], lambda l: [(w, 1) for w in l.split()], lambda k, vs: sum(vs))\nassert r == {'a': 2, 'b': 2, 'c': 1} and list(r) == ['a', 'b', 'c'], r"],
                        ["El combiner se aplica por registro", "llamadas = []\ndef comb(k, vs):\n    llamadas.append((k, list(vs)))\n    return sum(vs)\nr = mapreduce(['x x x', 'x y'], lambda l: [(w, 1) for w in l.split()], lambda k, vs: sum(vs), comb)\nassert r == {'x': 4, 'y': 1} and ('x', [1, 1, 1]) in llamadas, (r, llamadas)"],
                        ["conteo_palabras", "assert conteo_palabras(['Cali Buga', 'buga PALMIRA buga']) == {'buga': 3, 'cali': 1, 'palmira': 1}"],
                        ["promedio_por_ciudad", "r = promedio_por_ciudad([('Cali', 10), ('Buga', 5), ('Cali', 20), ('Cali', 30)])\nassert r == {'Buga': 5.0, 'Cali': 20.0}, r"],
                    ],
                    "pistas": [
                        "El shuffle es un `defaultdict(list)` que junta los valores de cada clave.",
                        "Para aplicar el combiner por registro, agrupa primero la salida de ese mapper (otro `defaultdict` pequeño).",
                        "El promedio no es asociativo, pero (suma, conteo) sí: emite pares `(monto, 1)` y suma componente a componente.",
                    ],
                },
            ],
        },
        {
            "id": "bd-java",
            "titulo": "Java para Big Data: Streams y MapReduce",
            "nivel": "intermedio",
            "repos": ["Vehicle-Marketplace-Platform", "ProyectoAlmacenamiento", "DocTicMongoDB"],
            "java": True,
            "concepto": r"""
## ¿Por qué Java en datos?
Hadoop, Kafka, Flink y buena parte de Spark (Scala, sobre la JVM) están escritos en lenguajes de la JVM. Leer y escribir Java te permite crear UDFs, conectores, entender trazas de errores y trabajar en equipos que usan Spark/Flink en Java.

## Lo esencial para datos
- **Tipos y colecciones**: `List<T>`, `Map<K, V>`, `Set<T>`; genéricos; `record` (Java 16+) para datos inmutables, como una `dataclass(frozen=True)`.
- **Lambdas**: `x -> x * 2`, referencias a métodos `String::toLowerCase`.
- **Streams API**: `lista.stream().filter(...).map(...).collect(...)`.
  - `Collectors.groupingBy(clave, Collectors.summingDouble(...))` = un `groupby().sum()`.
  - `flatMap` = un map que devuelve varios elementos (el mapper de WordCount).
  - `reduce`, `sorted(Comparator.comparing(...).reversed())`, `limit`.
  - `parallelStream()` divide el trabajo en hilos (MapReduce en una sola máquina).
- **Optional** para valores que pueden no existir.

## Cómo practicar aquí
El repo tiene un proyecto Maven en `java/` con clases que debes completar y pruebas **JUnit 5**. Cada vez que haces *push*, **GitHub Actions** corre `mvn test` y te dice qué pruebas pasan.
""",
            "ejemplo": r"""
// Ejemplo (Java): ventas por ciudad con Streams. No corre en el navegador.
import java.util.*;
import java.util.stream.*;

record Venta(String ciudad, String producto, double monto) {}

public class Ejemplo {
    public static void main(String[] args) {
        List<Venta> ventas = List.of(
            new Venta("Cali", "agua", 25.0),
            new Venta("Buga", "arroz", 16.0),
            new Venta("Cali", "manta", 40.0));

        Map<String, Double> porCiudad = ventas.stream()
            .collect(Collectors.groupingBy(Venta::ciudad, TreeMap::new,
                                           Collectors.summingDouble(Venta::monto)));
        System.out.println(porCiudad);          // {Buga=16.0, Cali=65.0}

        List<String> palabras = Stream.of("hola mundo", "hola datos")
            .flatMap(l -> Arrays.stream(l.split(" ")))
            .distinct().sorted().toList();
        System.out.println(palabras);           // [datos, hola, mundo]
    }
}
""",
            "ejemploTipo": "texto",
            "ejemploLenguaje": "text/x-java",
            "recursos": [
                ["Oracle: Aggregate Operations (Streams) tutorial", "https://docs.oracle.com/javase/tutorial/collections/streams/index.html"],
                ["Java 21 API: java.util.stream.Collectors", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html"],
                ["Dev.java: Records", "https://dev.java/learn/records/"],
                ["JUnit 5 User Guide", "https://junit.org/junit5/docs/current/user-guide/"],
                ["Maven in 5 Minutes", "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html"],
                ["Spark: RDD Programming Guide (con ejemplos en Java)", "https://spark.apache.org/docs/latest/rdd-programming-guide.html"],
            ],
            "practicaTexto": r"""
### Ejercicios en `java/src/main/java/estudio/bigdata/`
1. **`Ventas.java`**: totales por ciudad, top-N productos y ticket promedio con Streams.
2. **`WordCount.java`**: implementa `map`, `shuffle` y `reduce` por separado y luego `contar` en paralelo.
3. **`Sesiones.java`**: agrupa eventos de usuarios en sesiones por inactividad (una tarea clásica de logs).

Las pruebas están en `java/src/test/java/estudio/bigdata/`. Léelas: son la especificación.
""",
        },
        {
            "id": "bd-spark",
            "titulo": "Apache Spark con PySpark",
            "nivel": "avanzado",
            "repos": ["Vehicle-Marketplace-Platform", "Music-Analytics-ETL-Platform"],
            "notebook": "notebooks/datos/06_pyspark.ipynb",
            "concepto": r"""
## Spark en una página
Motor de procesamiento distribuido en memoria (lo usaste en Vehicle-Marketplace para la analítica).
- **Driver** (tu programa) + **executors** (trabajadores en el clúster).
- **DataFrame**: tabla distribuida en **particiones**.
- **Transformaciones** (`select`, `filter`, `withColumn`, `groupBy`, `join`) son **perezosas**: solo construyen un plan.
- **Acciones** (`show`, `count`, `collect`, `write`) disparan la ejecución.
- **Catalyst** optimiza el plan (`df.explain()`), por eso conviene usar funciones de `pyspark.sql.functions` y no UDFs de Python.

## Transformaciones estrechas vs anchas
- Estrechas (`filter`, `withColumn`): cada partición se procesa sola.
- Anchas (`groupBy`, `join`, `distinct`, `orderBy`): requieren **shuffle** → nueva *stage*. Es el shuffle de MapReduce.

## Buenas prácticas
- Filtra y selecciona columnas **pronto** (*predicate/projection pushdown*).
- `broadcast(dim_pequena)` en joins con tablas pequeñas evita el shuffle.
- Formato **Parquet** particionado por fecha.
- `cache()` solo si reutilizas un DataFrame varias veces.
- Funciones de ventana: `Window.partitionBy(...).orderBy(...)`, igual que en SQL.
""",
            "ejemplo": r"""
# PySpark (corre en el notebook, no en el navegador)
from pyspark.sql import SparkSession, functions as F, Window

spark = SparkSession.builder.appName("estudio").getOrCreate()
df = spark.createDataFrame(
    [("Cali", "agua", 10, 2.5), ("Buga", "arroz", 5, 3.2), ("Cali", "manta", 1, 40.0)],
    ["ciudad", "producto", "cantidad", "precio"])

(df.withColumn("monto", F.col("cantidad") * F.col("precio"))
   .groupBy("ciudad")
   .agg(F.sum("monto").alias("total"), F.count("*").alias("n"))
   .orderBy(F.desc("total"))
   .show())

w = Window.partitionBy("ciudad").orderBy(F.desc("cantidad"))
df.withColumn("rank", F.row_number().over(w)).filter("rank = 1").explain()
""",
            "ejemploTipo": "texto",
            "recursos": [
                ["PySpark: Quickstart DataFrame", "https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html"],
                ["Spark SQL, DataFrames and Datasets Guide", "https://spark.apache.org/docs/latest/sql-programming-guide.html"],
                ["pyspark.sql.functions (referencia)", "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/functions.html"],
                ["Paper: Resilient Distributed Datasets (Zaharia et al., NSDI 2012)", "https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia"],
                ["Paper: Spark SQL: Relational Data Processing in Spark (SIGMOD 2015)", "https://people.csail.mit.edu/matei/papers/2015/sigmod_spark_sql.pdf"],
                ["Spark: Performance Tuning", "https://spark.apache.org/docs/latest/sql-performance-tuning.html"],
            ],
            "practicaTexto": "El notebook instala PySpark en Colab, crea un dataset de ventas sintético y te pide reproducir con Spark lo que ya hiciste con Pandas y SQL (agregaciones, joins con broadcast, ventanas), verificando los resultados contra Pandas.",
        },
    ],
}
