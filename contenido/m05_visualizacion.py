"""Módulo 5 · Visualización con Matplotlib (común a las dos rutas)."""

MODULO = {
    "id": "visualizacion",
    "titulo": "Visualización",
    "icono": "📊",
    "lecciones": [
        {
            "id": "viz-basico",
            "titulo": "Matplotlib: figura, ejes y gráficos básicos",
            "nivel": "basico",
            "repos": ["Statistical-Data-Analysis-with-Python", "Data-Quality-ETL-Pipeline", "Estadistica"],
            "concepto": r"""
## Dos APIs, usa la orientada a objetos
- `plt.plot(...)` (estilo *pyplot*): cómodo para algo rápido, pero depende de un estado global.
- **Orientada a objetos** (recomendada): `fig, ax = plt.subplots()` y luego métodos sobre `ax`. Es lo que necesitas para funciones reutilizables y tableros.

## Anatomía
- `Figure`: el lienzo completo. `Axes`: un gráfico (con sus ejes x/y). Una figura puede tener varios `Axes`.
- `ax.set_title`, `ax.set_xlabel`, `ax.set_ylabel`, `ax.set_xlim`, `ax.legend()`, `ax.grid(alpha=.3)`.
- O todo junto: `ax.set(title=..., xlabel=..., ylabel=...)`.

## Qué gráfico usar
| Pregunta | Gráfico | Método |
|---|---|---|
| ¿Cómo cambia en el tiempo? | líneas | `ax.plot` |
| ¿Cómo se comparan categorías? | barras | `ax.bar` / `ax.barh` |
| ¿Cómo se distribuye? | histograma / boxplot | `ax.hist` / `ax.boxplot` |
| ¿Hay relación entre dos variables? | dispersión | `ax.scatter` |

## Detalles que hacen la diferencia
- Siempre título y unidades en los ejes.
- `label=` en cada serie + `ax.legend()`.
- Líneas de referencia: `ax.axhline`, `ax.axvline`. Texto: `ax.annotate`.
- Barras ordenadas por valor se leen mejor (salvo que el orden sea natural, como meses).
""",
            "ejemplo": r"""
import matplotlib.pyplot as plt
import numpy as np

dias = np.arange(1, 31)
rng = np.random.default_rng(3)
temp = 24 + 3 * np.sin(dias / 5) + rng.normal(0, 0.8, 30)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.plot(dias, temp, marker="o", ms=3, label="diaria")
ax1.axhline(temp.mean(), color="red", ls="--", label=f"media {temp.mean():.1f}")
ax1.set(title="Temperatura en Cali (simulada)", xlabel="día", ylabel="°C")
ax1.legend()

ax2.hist(temp, bins=8, edgecolor="white")
ax2.set(title="Distribución", xlabel="°C", ylabel="frecuencia")
fig.tight_layout()
""",
            "recursos": [
                ["Matplotlib: Quick start guide", "https://matplotlib.org/stable/users/explain/quick_start.html"],
                ["Matplotlib: galería de ejemplos", "https://matplotlib.org/stable/gallery/index.html"],
                ["Python Data Science Handbook: Visualization with Matplotlib", "https://jakevdp.github.io/PythonDataScienceHandbook/04.00-introduction-to-matplotlib.html"],
                ["Fundamentals of Data Visualization (Claus Wilke, libro libre)", "https://clauswilke.com/dataviz/"],
                ["From Data to Viz: qué gráfico usar", "https://www.data-to-viz.com/"],
            ],
            "ejercicios": [
                {
                    "id": "viz-bas-1",
                    "titulo": "Barras de lluvia mensual",
                    "enunciado": r"""
Escribe `grafico_lluvia(meses, mm)` que cree y **devuelva la figura** (`Figure`) con un gráfico de **barras** donde:

- hay una barra por mes (en el orden recibido),
- el título es `"Lluvia mensual"`, el eje x se llama `"Mes"` y el eje y `"mm"`,
- hay una **línea horizontal** en el promedio de `mm`,
- la leyenda muestra dos entradas: `"lluvia"` (las barras) y `"promedio"` (la línea).

Al ejecutar verás la figura debajo del editor.
""",
                    "inicial": "import matplotlib.pyplot as plt\n\ndef grafico_lluvia(meses, mm):\n    pass\n\n\ngrafico_lluvia(['ene', 'feb', 'mar', 'abr'], [80, 95, 150, 210])\n",
                    "pruebas": [
                        ["Devuelve una Figure", "import matplotlib.figure\nfig = grafico_lluvia(['a', 'b'], [1, 2])\nassert isinstance(fig, matplotlib.figure.Figure), type(fig)"],
                        ["Una barra por mes con su altura", "fig = grafico_lluvia(['ene', 'feb', 'mar'], [10, 30, 20])\nax = fig.axes[0]\nalturas = [p.get_height() for p in ax.patches]\nassert alturas == [10, 30, 20], alturas"],
                        ["Etiquetas de los meses", "fig = grafico_lluvia(['ene', 'feb', 'mar'], [10, 30, 20])\nfig.canvas.draw()\netq = [t.get_text() for t in fig.axes[0].get_xticklabels()]\nassert etq == ['ene', 'feb', 'mar'], etq"],
                        ["Título y ejes", "ax = grafico_lluvia(['a'], [1]).axes[0]\nassert (ax.get_title(), ax.get_xlabel(), ax.get_ylabel()) == ('Lluvia mensual', 'Mes', 'mm'), (ax.get_title(), ax.get_xlabel(), ax.get_ylabel())"],
                        ["Línea del promedio", "ax = grafico_lluvia(['a', 'b'], [10, 30]).axes[0]\nys = [l.get_ydata()[0] for l in ax.lines]\nassert 20 in ys, f'no encontré una línea en y=20: {ys}'"],
                        ["Leyenda", "ax = grafico_lluvia(['a', 'b'], [10, 30]).axes[0]\nleg = ax.get_legend()\nassert leg is not None, 'falta la leyenda'\nassert sorted(t.get_text() for t in leg.get_texts()) == ['lluvia', 'promedio']"],
                    ],
                    "pistas": [
                        "Usa la interfaz orientada a objetos: crea figura y ejes con `plt.subplots` y devuelve la figura.",
                        "Revisa [Axes.bar](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html): acepta texto en el eje x y un parámetro para la leyenda.",
                        "Para una línea horizontal busca `axhline`; la leyenda solo aparece si la pides.",
                    ],
                },
                {
                    "id": "viz-bas-2",
                    "titulo": "Dispersión con línea de tendencia",
                    "enunciado": r"""
Escribe `dispersion_tendencia(x, y)` que devuelva una figura con:

- un **scatter** de `x` vs `y` con `label="datos"`,
- una **línea** recta de tendencia (mínimos cuadrados) con `label` que diga `"tendencia: y = {m:.2f}x + {b:.2f}"`,
- ejes llamados `"x"` y `"y"`, leyenda visible.

Puedes usar tu función de la lección de NumPy o `np.polyfit(x, y, 1)`.
""",
                    "inicial": "import matplotlib.pyplot as plt\nimport numpy as np\n\ndef dispersion_tendencia(x, y):\n    pass\n\n\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 40)\ndispersion_tendencia(x, 2 * x + 1 + rng.normal(0, 2, 40))\n",
                    "pruebas": [
                        ["Hay un scatter con todos los puntos", "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\nassert len(ax.collections) >= 1 and len(ax.collections[0].get_offsets()) == 10"],
                        ["Línea de tendencia correcta", "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\nl = ax.lines[0]\nxs, ys = np.asarray(l.get_xdata(), float), np.asarray(l.get_ydata(), float)\nassert np.allclose(ys, 3 * xs - 1), 'la línea no sigue la tendencia'"],
                        ["Etiqueta con la ecuación", "x = np.arange(10.0); y = 3 * x - 1\nax = dispersion_tendencia(x, y).axes[0]\ntextos = [t.get_text() for t in ax.get_legend().get_texts()]\nassert 'tendencia: y = 3.00x + -1.00' in textos and 'datos' in textos, textos"],
                        ["Ejes", "ax = dispersion_tendencia(np.arange(3.0), np.arange(3.0)).axes[0]\nassert ax.get_xlabel() == 'x' and ax.get_ylabel() == 'y'"],
                    ],
                    "pistas": [
                        "Combina un gráfico de dispersión con una línea en los mismos ejes. Para la recta, genera x ordenados y evalúa la ecuación.",
                        "Para la línea basta con dos puntos: el mínimo y el máximo de x. O dibújala sobre x ordenado.",
                        "La etiqueta se arma con un f-string con formato `.2f`.",
                    ],
                },
            ],
        },
        {
            "id": "viz-tableros",
            "titulo": "Subplots y tableros para reportes",
            "nivel": "intermedio",
            "repos": ["Data-Quality-ETL-Pipeline", "Real-Time-Happiness-Prediction-Pipeline", "Logistics-Delivery-Prediction-Platform"],
            "concepto": r"""
## Varios gráficos en una figura
```python
fig, axs = plt.subplots(2, 2, figsize=(10, 7), sharex=False)
axs[0, 0].plot(...)
axs[1, 1].bar(...)
fig.suptitle("Reporte de calidad")
fig.tight_layout()     # o layout="constrained" al crear la figura
```
- `axs` es un array de NumPy de `Axes`: `axs.flat` para recorrerlos.
- `sharex=True`/`sharey=True` alinea escalas (útil para comparar).
- `plt.subplot_mosaic("AAB;CCB")` para layouts irregulares.

## Guardar
`fig.savefig("reporte.png", dpi=150, bbox_inches="tight")`. En pipelines (tus ETL generaban reportes) siempre cierra con `plt.close(fig)` para no acumular memoria.

## Pandas y Seaborn
- `df.plot(kind="bar", ax=ax)` dibuja sobre un `Axes` tuyo.
- **Seaborn** (lo usaste en casi todos tus EDA) está construido encima de matplotlib: `sns.boxplot(data=df, x=..., y=..., ax=ax)` también recibe `ax`.

## Matriz de confusión y heatmaps
`ax.imshow(matriz, cmap="Blues")` + `ax.text` en cada celda, o `ax.matshow`. Agrega `fig.colorbar(im, ax=ax)`.
""",
            "ejemplo": r"""
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(1)
fig, axs = plt.subplot_mosaic("AAB;CCB", figsize=(9, 5), layout="constrained")
axs["A"].plot(rng.normal(0, 1, 100).cumsum())
axs["A"].set_title("serie")
axs["C"].bar(["a", "b", "c"], [3, 7, 5])
axs["C"].set_title("categorías")
m = rng.integers(0, 20, (3, 3))
im = axs["B"].imshow(m, cmap="Blues")
for (i, j), v in np.ndenumerate(m):
    axs["B"].text(j, i, v, ha="center", va="center")
fig.colorbar(im, ax=axs["B"])
fig.suptitle("Mosaico de ejemplo")
""",
            "recursos": [
                ["Arranging multiple Axes in a Figure", "https://matplotlib.org/stable/users/explain/axes/arranging_axes.html"],
                ["subplot_mosaic", "https://matplotlib.org/stable/users/explain/axes/mosaic.html"],
                ["Seaborn: tutorial oficial", "https://seaborn.pydata.org/tutorial.html"],
                ["Annotated heatmap (galería de Matplotlib)", "https://matplotlib.org/stable/gallery/images_contours_and_fields/image_annotated_heatmap.html"],
            ],
            "ejercicios": [
                {
                    "id": "viz-tab-1",
                    "titulo": "Tablero de calidad 2×2",
                    "enunciado": r"""
Escribe `tablero(df)` que reciba un DataFrame numérico y devuelva una figura con **4 subplots en 2×2**:

1. arriba-izquierda: **barras** con el porcentaje de nulos por columna, título `"% nulos"`,
2. arriba-derecha: **histograma** de la primera columna (sin nulos), título igual al nombre de esa columna,
3. abajo-izquierda: **boxplot** de todas las columnas (sin nulos), título `"Distribuciones"`,
4. abajo-derecha: **heatmap** (`imshow`) de la matriz de correlación, título `"Correlación"`, con `colorbar`.

Título general de la figura: `"Reporte de calidad"`.
""",
                    "preparacion": "import pandas as pd\nimport numpy as np\n_rng = np.random.default_rng(0)\ndatos = pd.DataFrame({'edad': _rng.normal(40, 10, 200), 'imc': _rng.normal(27, 4, 200), 'glucosa': _rng.normal(100, 15, 200)})\ndatos.loc[::10, 'imc'] = np.nan\ndatos.loc[::25, 'glucosa'] = np.nan\n",
                    "inicial": "import matplotlib.pyplot as plt\n\ndef tablero(df):\n    pass\n\n\ntablero(datos)\n",
                    "pruebas": [
                        ["Cuatro gráficos en 2×2 en el orden pedido", "fig = tablero(datos)\nfig.canvas.draw()\nc = {a.get_title(): a.get_position() for a in fig.axes if a.get_title()}\nfaltan = {'% nulos', 'edad', 'Distribuciones', 'Correlación'} - set(c)\nassert not faltan, f'faltan títulos: {faltan}'\ncx = {k: (v.x0 + v.x1) / 2 for k, v in c.items()}; cy = {k: (v.y0 + v.y1) / 2 for k, v in c.items()}\nassert cx['% nulos'] < cx['edad'] and cx['Distribuciones'] < cx['Correlación'], 'izquierda/derecha incorrecto'\nassert cy['% nulos'] > cy['Distribuciones'] and cy['edad'] > cy['Correlación'], 'arriba/abajo incorrecto'"],
                        ["Títulos", "fig = tablero(datos)\ntit = [a.get_title() for a in fig.axes]\nfor t in ['% nulos', 'edad', 'Distribuciones', 'Correlación']:\n    assert t in tit, f'falta el título {t!r}: {tit}'"],
                        ["Barras de nulos correctas", "fig = tablero(datos)\nax = [a for a in fig.axes if a.get_title() == '% nulos'][0]\nh = [round(p.get_height(), 1) for p in ax.patches]\nassert h == [0.0, 10.0, 4.0], h"],
                        ["Heatmap y colorbar", "fig = tablero(datos)\nax = [a for a in fig.axes if a.get_title() == 'Correlación'][0]\nassert len(ax.images) == 1 and ax.images[0].get_array().shape == (3, 3)\nassert len(fig.axes) >= 5, 'falta la colorbar'"],
                        ["Título general", "fig = tablero(datos)\nassert fig._suptitle is not None and fig._suptitle.get_text() == 'Reporte de calidad'"],
                    ],
                    "pistas": [
                        "`plt.subplots` puede crear una cuadrícula de ejes; revisa cómo se indexa el arreglo que devuelve.",
                        "El promedio de una máscara booleana es una proporción. `ax.boxplot` no acepta nulos: piensa cómo pasarle una lista de columnas limpias.",
                        "Para el mapa de calor investiga `imshow` y `colorbar` (necesita el objeto que devuelve `imshow`). El título de toda la figura no es el de un eje: busca `suptitle`.",
                    ],
                },
            ],
        },
    ],
}
