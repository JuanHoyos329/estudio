"""Módulo 7 · Estadística con NumPy y SciPy (ruta de IA)."""

MODULO = {
    "id": "estadistica",
    "titulo": "Estadística",
    "icono": "📐",
    "lecciones": [
        {
            "id": "est-descriptiva",
            "titulo": "Estadística descriptiva, outliers y correlación",
            "nivel": "basico",
            "repos": ["Statistical-Data-Analysis-with-Python", "Estadistica", "Proyecto-1"],
            "concepto": r"""
## Tendencia central y dispersión
- **Media** (sensible a extremos) vs **mediana** (robusta).
- **Varianza / desviación estándar**: en NumPy `std` usa `ddof=0` (poblacional) por defecto; pandas usa `ddof=1` (muestral). ¡Fuente clásica de diferencias!
- **Percentiles** y **rango intercuartílico** IQR = Q3 − Q1.

## Forma
- **Asimetría** (*skewness*): > 0 cola a la derecha (ingresos, tiempos de entrega).
- **Curtosis**: colas pesadas.

## Outliers
- Regla de Tukey: fuera de `[Q1 − 1.5·IQR, Q3 + 1.5·IQR]` (la del boxplot).
- z-score: `|z| > 3` (asume normalidad).
- Un outlier no es necesariamente un error: investígalo antes de borrarlo.

## Correlación
- **Pearson**: relación **lineal**; sensible a outliers.
- **Spearman**: Pearson sobre los **rangos**; capta relaciones monótonas no lineales.
- Correlación ≠ causalidad.
""",
            "ejemplo": r"""
import numpy as np
from scipy import stats

rng = np.random.default_rng(0)
tiempos = rng.lognormal(mean=3, sigma=0.5, size=500)     # tiempos de entrega (asimétricos)

print(f"media={tiempos.mean():.1f}  mediana={np.median(tiempos):.1f}")
print(f"std pobl.={tiempos.std():.2f}  std muestral={tiempos.std(ddof=1):.2f}")
q1, q3 = np.percentile(tiempos, [25, 75])
print(f"Q1={q1:.1f} Q3={q3:.1f} IQR={q3 - q1:.1f}  asimetría={stats.skew(tiempos):.2f}")

x = np.linspace(1, 10, 50)
y = np.exp(x / 2)                       # monótona pero no lineal
print("pearson ", stats.pearsonr(x, y).statistic)
print("spearman", stats.spearmanr(x, y).statistic)
""",
            "recursos": [
                ["scipy.stats (referencia)", "https://docs.scipy.org/doc/scipy/reference/stats.html"],
                ["Think Stats, 2ª ed. (Allen Downey, libro libre)", "https://greenteapress.com/wp/think-stats-2e/"],
                ["OpenIntro Statistics (libro libre)", "https://www.openintro.org/book/os/"],
                ["Seeing Theory: probabilidad y estadística visual (Brown University)", "https://seeing-theory.brown.edu/"],
            ],
            "ejercicios": [
                {
                    "id": "est-des-1",
                    "titulo": "Outliers con la regla de Tukey",
                    "enunciado": r"""
Escribe `outliers_iqr(x, k=1.5)` que reciba un array y devuelva un dict con:

- `q1`, `q3`, `iqr` (float, percentiles con el método por defecto de NumPy),
- `limites`: tupla `(inferior, superior)`,
- `mascara`: array booleano `True` donde el valor es outlier,
- `n`: cantidad de outliers (int).

Ignora los `NaN` en el cálculo de los cuartiles, y un `NaN` nunca es outlier. Sin bucles.
""",
                    "inicial": "import numpy as np\n\ndef outliers_iqr(x, k=1.5):\n    pass\n",
                    "pruebas": [
                        ["Caso simple", "r = outliers_iqr(np.array([1, 2, 3, 4, 5, 6, 7, 8, 100.0]))\nassert np.isclose(r['q1'], 3) and np.isclose(r['q3'], 7) and np.isclose(r['iqr'], 4), r\nassert r['limites'] == (-3.0, 13.0), r['limites']\nassert r['n'] == 1 and r['mascara'].tolist() == [False] * 8 + [True]"],
                        ["Con NaN", "r = outliers_iqr(np.array([1, 2, np.nan, 3, 4, 50.0]))\nassert r['mascara'].tolist() == [False, False, False, False, False, True] and r['n'] == 1, r"],
                        ["k personalizado", "r = outliers_iqr(np.array([1, 2, 3, 4, 5, 6, 7, 8, 14.0]), k=1)\nassert r['n'] == 1"],
                        ["Tipos", "r = outliers_iqr(np.arange(10.0))\nassert type(r['n']) is int and r['mascara'].dtype == bool"],
                    ],
                    "pistas": [
                        "`np.nanpercentile(x, [25, 75])` ignora los NaN.",
                        "Las comparaciones con NaN siempre dan `False`, así que la máscara ya los excluye sola.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "est-des-2",
                    "titulo": "Pearson y Spearman desde cero",
                    "enunciado": r"""
Implementa sin `scipy` ni `np.corrcoef`:

1. `pearson(x, y)`: covarianza / (std_x · std_y), como `float`.
2. `rangos(x)`: rango de cada valor (1 = el menor). Los **empates** reciben el **promedio** de sus rangos (`[10, 20, 20, 30]` → `[1, 2.5, 2.5, 4]`).
3. `spearman(x, y)`: Pearson aplicado a los rangos.

Las pruebas comparan contra `scipy.stats`.
""",
                    "inicial": "import numpy as np\n\ndef pearson(x, y):\n    pass\n\n\ndef rangos(x):\n    pass\n\n\ndef spearman(x, y):\n    pass\n",
                    "pruebas": [
                        ["pearson", "from scipy import stats\nrng = np.random.default_rng(0)\nx = rng.normal(size=100); y = 2 * x + rng.normal(size=100)\nassert np.isclose(pearson(x, y), stats.pearsonr(x, y).statistic)"],
                        ["rangos sin empates", "assert list(rangos(np.array([30, 10, 20]))) == [3, 1, 2]"],
                        ["rangos con empates", "assert list(rangos(np.array([10, 20, 20, 30]))) == [1, 2.5, 2.5, 4], list(rangos(np.array([10, 20, 20, 30])))"],
                        ["spearman", "from scipy import stats\nrng = np.random.default_rng(1)\nx = rng.integers(0, 10, 60); y = x ** 2 + rng.integers(0, 5, 60)\nassert np.isclose(spearman(x, y), stats.spearmanr(x, y).statistic)"],
                    ],
                    "pistas": [
                        "Centra cada variable restándole su media; la covarianza es el promedio del producto de las versiones centradas.",
                        "Para los rangos, piensa qué obtienes al aplicar `argsort` sobre el resultado de otro `argsort`. Para los empates, revisa los parámetros de `np.unique` que relacionan cada valor con su grupo.",
                        "Otra idea para empates: para cada valor único, su rango promedio es (primera posición + última posición)/2 + 1 en el array ordenado; `np.searchsorted` ayuda.",
                    ],
                },
            ],
        },
        {
            "id": "est-inferencia",
            "titulo": "Inferencia: intervalos de confianza y pruebas de hipótesis",
            "nivel": "intermedio",
            "repos": ["Proyecto-1", "Statistical-Data-Analysis-with-Python"],
            "concepto": r"""
## Del dato a la población
Una **muestra** estima un parámetro de la **población**. El **error estándar** de la media es `s / √n`.

## Intervalo de confianza para la media
`media ± t(α/2, n−1) · s/√n`. Con `scipy.stats.t.ppf` obtienes el valor crítico. Un IC del 95 % significa: si repitieras el muestreo muchas veces, ~95 % de los intervalos contendrían la media verdadera.

## Pruebas de hipótesis
1. H₀ (no hay efecto) vs H₁.
2. Estadístico de prueba y **p-valor**: probabilidad de ver algo tan extremo **si H₀ fuera cierta**.
3. Si p < α (p. ej. 0.05), se rechaza H₀.

| Situación | Prueba |
|---|---|
| Comparar medias de 2 grupos independientes | t de Welch: `ttest_ind(a, b, equal_var=False)` |
| Antes/después en los mismos sujetos | t pareada: `ttest_rel` |
| No normal / ordinal | Mann-Whitney: `mannwhitneyu` |
| Dos variables categóricas | χ² de independencia: `chi2_contingency` |
| Más de 2 grupos | ANOVA: `f_oneway` |

## Cuidado
- p-valor ≠ probabilidad de que H₀ sea cierta.
- Significativo ≠ importante: reporta también el **tamaño del efecto** (d de Cohen).
- Muchas pruebas → falsos positivos (corrección de Bonferroni).
""",
            "ejemplo": r"""
import numpy as np
from scipy import stats

rng = np.random.default_rng(2)
control = rng.normal(30, 8, 120)        # minutos de entrega con la ruta actual
nueva = rng.normal(27.5, 8, 110)        # con la ruta nueva

r = stats.ttest_ind(nueva, control, equal_var=False)
print(f"t={r.statistic:.2f}  p={r.pvalue:.4f}")

d = (nueva.mean() - control.mean()) / np.sqrt((nueva.var(ddof=1) + control.var(ddof=1)) / 2)
print(f"d de Cohen = {d:.2f}")

tabla = np.array([[30, 70], [45, 55]])          # éxito/fracaso por grupo
chi2, p, gl, esperado = stats.chi2_contingency(tabla)
print(f"chi2={chi2:.2f} p={p:.4f} gl={gl}")
""",
            "recursos": [
                ["scipy.stats: pruebas estadísticas", "https://docs.scipy.org/doc/scipy/reference/stats.html#statistical-tests"],
                ["Statistical Inference via Data Science (ModernDive, libro libre)", "https://moderndive.com/"],
                ["Declaración de la ASA sobre p-valores (2016)", "https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108"],
                ["Khan Academy: intervalos de confianza", "https://es.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample"],
            ],
            "ejercicios": [
                {
                    "id": "est-inf-1",
                    "titulo": "Intervalo de confianza para la media",
                    "enunciado": r"""
Escribe `ic_media(x, confianza=0.95)` que devuelva la tupla `(media, inferior, superior)` usando la distribución **t de Student** con `n − 1` grados de libertad y la desviación estándar **muestral**. Ignora los `NaN`. Todos como `float`.
""",
                    "inicial": "import numpy as np\nfrom scipy import stats\n\ndef ic_media(x, confianza=0.95):\n    pass\n",
                    "pruebas": [
                        ["Coincide con scipy", "rng = np.random.default_rng(0)\nx = rng.normal(10, 2, 30)\nm, lo, hi = ic_media(x)\nelo, ehi = stats.t.interval(0.95, len(x) - 1, loc=x.mean(), scale=stats.sem(x))\nassert np.isclose(m, x.mean()) and np.isclose(lo, elo) and np.isclose(hi, ehi), (lo, hi, elo, ehi)"],
                        ["Confianza 99 % más ancho", "rng = np.random.default_rng(1)\nx = rng.normal(0, 1, 50)\n_, a, b = ic_media(x, 0.95); _, c, d = ic_media(x, 0.99)\nassert (d - c) > (b - a)"],
                        ["Ignora NaN", "m, lo, hi = ic_media(np.array([1.0, 2.0, 3.0, np.nan]))\nassert np.isclose(m, 2.0) and not np.isnan(lo)"],
                    ],
                    "pistas": [
                        "Quita los NaN con una máscara (`~np.isnan(x)`).",
                        "El valor crítico sale de la inversa de la distribución t (`ppf`). Piensa qué cuantil corresponde a un intervalo de dos colas.",
                        "Error estándar = desviación muestral (`ddof=1`) / raíz de n.",
                    ],
                },
                {
                    "id": "est-inf-2",
                    "titulo": "Analizar un experimento A/B",
                    "enunciado": r"""
Escribe `analizar_ab(a, b, alfa=0.05)` que compare dos grupos independientes (por ejemplo, tiempos de entrega con dos rutas) y devuelva un dict:

- `diferencia`: media(b) − media(a),
- `p_valor`: de la prueba **t de Welch** (varianzas distintas, dos colas),
- `significativo`: `p_valor < alfa` (bool de Python),
- `cohen_d`: (media(b) − media(a)) / desviación combinada, con desviación combinada = `sqrt((var_a + var_b) / 2)` usando varianzas muestrales,
- `efecto`: `"pequeño"` si |d| < 0.5, `"mediano"` si |d| < 0.8, `"grande"` en otro caso.
""",
                    "inicial": "import numpy as np\nfrom scipy import stats\n\ndef analizar_ab(a, b, alfa=0.05):\n    pass\n",
                    "pruebas": [
                        ["Diferencia clara", "rng = np.random.default_rng(3)\na = rng.normal(30, 5, 200); b = rng.normal(25, 5, 200)\nr = analizar_ab(a, b)\nassert r['significativo'] is True and r['efecto'] == 'grande' and r['diferencia'] < 0, r"],
                        ["p-valor de Welch", "rng = np.random.default_rng(4)\na = rng.normal(0, 1, 40); b = rng.normal(0.2, 3, 25)\nr = analizar_ab(a, b)\nassert np.isclose(r['p_valor'], stats.ttest_ind(b, a, equal_var=False).pvalue), r['p_valor']"],
                        ["Sin diferencia", "x = np.random.default_rng(5).normal(0, 1, 100)\nr = analizar_ab(x, np.random.default_rng(6).permutation(x) + 0.01)\nassert r['significativo'] is False and r['efecto'] == 'pequeño', r"],
                        ["cohen_d", "a = np.array([1.0, 2, 3, 4]); b = np.array([3.0, 4, 5, 6])\nr = analizar_ab(a, b)\nassert np.isclose(r['cohen_d'], 2 / np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2))"],
                    ],
                    "pistas": [
                        "`stats.ttest_ind(..., equal_var=False)` hace Welch. El orden de los argumentos no cambia el p-valor de dos colas.",
                        "Convierte con `bool(...)` para no devolver un `np.bool_`.",
                    ],
                },
            ],
        },
        {
            "id": "est-remuestreo",
            "titulo": "Bootstrap y pruebas de permutación",
            "nivel": "avanzado",
            "repos": ["Statistical-Data-Analysis-with-Python", "Estadistica"],
            "concepto": r"""
## Cuando las fórmulas no alcanzan
¿Intervalo de confianza para la **mediana**? ¿Para un percentil 90? ¿Para la diferencia de dos medianas? Las fórmulas clásicas no existen o asumen normalidad. El **remuestreo** usa la computadora en su lugar.

## Bootstrap (Efron, 1979)
1. Remuestrea **con reemplazo** n datos de tu muestra.
2. Calcula el estadístico.
3. Repite B veces (1000–10 000).
4. IC percentil: los percentiles 2.5 y 97.5 de los B estadísticos.

Vectorizado: `rng.choice(x, size=(B, n), replace=True)` genera las B muestras de una vez y `np.median(..., axis=1)` calcula todo sin bucles.

## Prueba de permutación
H₀: las etiquetas de grupo no importan. Entonces:
1. Junta los dos grupos.
2. Barájalos y vuelve a partir en tamaños originales.
3. Calcula la diferencia de medias.
4. p-valor = proporción de permutaciones con diferencia tan extrema como la observada.

Funciona con cualquier estadístico y no asume normalidad. SciPy trae `stats.bootstrap` y `stats.permutation_test`, pero implementarlos te da la intuición.
""",
            "ejemplo": r"""
import numpy as np

rng = np.random.default_rng(0)
ingresos = rng.lognormal(14, 0.6, 80)          # muy asimétricos

B = 5000
muestras = rng.choice(ingresos, size=(B, ingresos.size), replace=True)
medianas = np.median(muestras, axis=1)
lo, hi = np.percentile(medianas, [2.5, 97.5])
print(f"mediana={np.median(ingresos):,.0f}  IC95%=[{lo:,.0f}, {hi:,.0f}]")

# Una permutación: barajar y partir
juntos = np.arange(10)
perm = rng.permutation(juntos)
print(perm[:4], perm[4:])
""",
            "recursos": [
                ["scipy.stats.bootstrap", "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"],
                ["scipy.stats.permutation_test", "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html"],
                ["Statistics for Hackers (Jake VanderPlas, charla PyCon)", "https://www.youtube.com/watch?v=Iq9DzN6mvYA"],
                ["Paper: Bootstrap Methods: Another Look at the Jackknife (Efron, 1979)", "https://doi.org/10.1214/aos/1176344552"],
            ],
            "ejercicios": [
                {
                    "id": "est-rem-1",
                    "titulo": "IC bootstrap vectorizado",
                    "enunciado": r"""
Escribe `ic_bootstrap(x, estadistico=np.median, B=5000, confianza=0.95, semilla=0)` que devuelva `(estimado, inferior, superior)`:

- `estimado` = `estadistico(x)`,
- genera **todas** las muestras de una vez con `np.random.default_rng(semilla).choice(x, size=(B, len(x)), replace=True)`,
- aplica `estadistico` sobre cada fila (el estadístico recibe el parámetro `axis=1`),
- IC por el método percentil.

Sin bucles de Python.
""",
                    "inicial": "import numpy as np\n\ndef ic_bootstrap(x, estadistico=np.median, B=5000, confianza=0.95, semilla=0):\n    pass\n",
                    "pruebas": [
                        ["Reproducible y exacto", "rng = np.random.default_rng(9)\nx = rng.exponential(10, 60)\nm = np.random.default_rng(0).choice(x, size=(5000, 60), replace=True)\nest = np.median(m, axis=1)\nlo, hi = np.percentile(est, [2.5, 97.5])\nr = ic_bootstrap(x)\nassert np.isclose(r[0], np.median(x)) and np.isclose(r[1], lo) and np.isclose(r[2], hi), (r, lo, hi)"],
                        ["Otro estadístico", "x = np.arange(100.0)\ne, lo, hi = ic_bootstrap(x, np.mean, B=2000)\nassert lo < 49.5 < hi and np.isclose(e, 49.5)"],
                        ["Rápido", "import time\nt = time.time(); ic_bootstrap(np.random.default_rng(0).normal(size=500), B=5000)\nassert time.time() - t < 2"],
                    ],
                    "pistas": [
                        "El intervalo percentil usa los percentiles de los estadísticos remuestreados. ¿Qué percentiles dejan la confianza pedida en el centro?",
                        "El estadístico recibe el parámetro `axis`: aprovéchalo para calcular todas las réplicas sin bucle.",
                    ],
                    "etiquetas": ["vector"],
                },
                {
                    "id": "est-rem-2",
                    "titulo": "Prueba de permutación",
                    "enunciado": r"""
Escribe `prueba_permutacion(a, b, n_perm=10000, semilla=0)` que devuelva el p-valor de **dos colas** para la diferencia de medias `mean(b) − mean(a)`:

1. `observada = mean(b) - mean(a)`.
2. Junta `a` y `b` con `np.concatenate([a, b])`.
3. Con `rng = np.random.default_rng(semilla)`, genera las permutaciones **vectorizadas**: `rng.permuted(np.tile(juntos, (n_perm, 1)), axis=1)`.
4. Para cada permutación, las primeras `len(a)` posiciones son el grupo a y el resto el grupo b.
5. p-valor = `(cantidad de |dif_perm| >= |observada| + 1) / (n_perm + 1)`.
""",
                    "inicial": "import numpy as np\n\ndef prueba_permutacion(a, b, n_perm=10000, semilla=0):\n    pass\n",
                    "pruebas": [
                        ["Valor exacto (semilla 0, 10 000 permutaciones)", "a = np.array([12.0, 15, 11, 14, 13]); b = np.array([16.0, 18, 15, 17, 19, 16])\nassert np.isclose(prueba_permutacion(a, b), 0.0058994100589941), prueba_permutacion(a, b)"],
                        ["Sin diferencia -> p alto", "rng = np.random.default_rng(1)\nassert prueba_permutacion(rng.normal(size=30), rng.normal(size=30), 3000) > 0.05"],
                        ["Entre 0 y 1", "p = prueba_permutacion(np.array([1.0, 2]), np.array([100.0, 200]), 500)\nassert 0 < p <= 1"],
                    ],
                    "pistas": [
                        "Después de permutar tienes una matriz `(n_perm, n_a + n_b)`: corta columnas con slicing.",
                        "`.mean(axis=1)` sobre cada bloque da las medias de todas las permutaciones a la vez.",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
    ],
}
