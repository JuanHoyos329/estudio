"""Módulo 8 · Machine Learning con Scikit-learn (ruta de IA)."""

DATOS_ENTREGAS = r'''import numpy as np
import pandas as pd
_rng = np.random.default_rng(42)
_n = 600
entregas = pd.DataFrame({
    "distancia_km": _rng.uniform(0.5, 25, _n).round(2),
    "peso_kg": _rng.gamma(2, 2, _n).round(2),
    "hora": _rng.integers(6, 23, _n),
    "zona": _rng.choice(["norte", "sur", "oeste", "centro"], _n),
    "vehiculo": _rng.choice(["moto", "carro", "bici"], _n, p=[0.6, 0.3, 0.1]),
})
_vel = entregas.vehiculo.map({"moto": 28, "carro": 22, "bici": 14})
_hora_pico = entregas.hora.isin([7, 8, 17, 18]).astype(int)
entregas["minutos"] = (60 * entregas.distancia_km / _vel + 4 * _hora_pico + 0.8 * entregas.peso_kg
                       + entregas.zona.map({"norte": 0, "sur": 3, "oeste": 5, "centro": 1}) + _rng.normal(0, 3, _n)).round(1)
entregas["tarde"] = (entregas.minutos > 45).astype(int)
entregas.loc[_rng.choice(_n, 30, replace=False), "peso_kg"] = np.nan
'''

MODULO = {
    "id": "sklearn",
    "titulo": "Scikit-learn",
    "icono": "🤖",
    "lecciones": [
        {
            "id": "skl-flujo",
            "titulo": "El flujo de ML: split, fit, predict y métricas de regresión",
            "nivel": "basico",
            "repos": ["Logistics-Delivery-Prediction-Platform", "Real-Time-Happiness-Prediction-Pipeline"],
            "concepto": r"""
## La API de scikit-learn
Todo estimador sigue el mismo contrato:
```python
modelo = Clase(**hiperparametros)
modelo.fit(X_train, y_train)          # aprende (atributos terminan en _: coef_, feature_importances_)
y_pred = modelo.predict(X_test)
```
Los transformadores tienen `fit`, `transform` y `fit_transform`.

## Dividir los datos
`train_test_split(X, y, test_size=0.2, random_state=42)`. El conjunto de prueba se toca **una sola vez**, al final. Para clasificación desbalanceada usa `stratify=y`.

## Línea base
Antes de celebrar un R² compáralo con un modelo tonto: `DummyRegressor(strategy="mean")`. Si tu modelo no le gana claramente, algo anda mal.

## Métricas de regresión
| Métrica | Interpretación |
|---|---|
| MAE | error promedio en unidades de y (minutos) |
| RMSE | penaliza más los errores grandes |
| R² | proporción de varianza explicada (1 = perfecto, 0 = igual a la media) |
| MAPE | error porcentual (cuidado con y cercano a 0) |

En Logistics usaste MAE, RMSE y R² para el tiempo de entrega: es exactamente esto.
""",
            "ejemplo": r"""
import numpy as np
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

X, y = make_regression(n_samples=300, n_features=4, noise=15, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)

for modelo in [DummyRegressor(), LinearRegression()]:
    pred = modelo.fit(X_tr, y_tr).predict(X_te)
    print(f"{type(modelo).__name__:18} MAE={mean_absolute_error(y_te, pred):6.1f} "
          f"RMSE={root_mean_squared_error(y_te, pred):6.1f} R2={r2_score(y_te, pred):.3f}")

print("coeficientes:", LinearRegression().fit(X_tr, y_tr).coef_.round(1))
""",
            "recursos": [
                ["Scikit-learn: Getting Started", "https://scikit-learn.org/stable/getting_started.html"],
                ["Métricas de regresión (guía de usuario)", "https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics"],
                ["Paper: Scikit-learn: Machine Learning in Python (JMLR, 2011)", "https://jmlr.org/papers/v12/pedregosa11a.html"],
                ["Paper: API design for machine learning software (2013)", "https://arxiv.org/abs/1309.0238"],
                ["Hands-On Machine Learning, 3ª ed. — notebooks (Aurélien Géron)", "https://github.com/ageron/handson-ml3"],
            ],
            "ejercicios": [
                {
                    "id": "skl-flu-1",
                    "titulo": "Modelo vs línea base",
                    "enunciado": r"""
Con el DataFrame `entregas` (ya cargado; mira sus columnas con `print(entregas.head())`), escribe `evaluar(df)` que:

1. use como `X` las columnas numéricas `distancia_km` y `hora` y como `y` la columna `minutos`,
2. divida con `train_test_split(test_size=0.25, random_state=0)`,
3. entrene un `DummyRegressor()` y un `LinearRegression()`,
4. devuelva un dict `{"dummy": {...}, "lineal": {...}}` donde cada valor es un dict con `mae`, `rmse` y `r2` sobre el conjunto de **prueba** (floats).
""",
                    "preparacion": DATOS_ENTREGAS,
                    "inicial": "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score\n\ndef evaluar(df):\n    pass\n\n\nprint(evaluar(entregas))\n",
                    "pruebas": [
                        ["Estructura", "r = evaluar(entregas)\nassert set(r) == {'dummy', 'lineal'} and set(r['lineal']) == {'mae', 'rmse', 'r2'}, r"],
                        ["Valores del modelo lineal", "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nXtr, Xte, ytr, yte = train_test_split(entregas[['distancia_km', 'hora']], entregas['minutos'], test_size=0.25, random_state=0)\nmae = mean_absolute_error(yte, LinearRegression().fit(Xtr, ytr).predict(Xte))\nassert abs(evaluar(entregas)['lineal']['mae'] - mae) < 1e-9, (evaluar(entregas)['lineal']['mae'], mae)"],
                        ["El modelo le gana a la línea base", "r = evaluar(entregas)\nassert r['lineal']['mae'] < r['dummy']['mae'] and r['lineal']['r2'] > 0.5 and abs(r['dummy']['r2']) < 0.05, r"],
                        ["RMSE >= MAE", "r = evaluar(entregas)\nassert all(v['rmse'] >= v['mae'] for v in r.values())"],
                    ],
                    "pistas": [
                        "Selecciona X con doble corchete para que siga siendo un DataFrame.",
                        "Si guardas los modelos en un diccionario, un solo bucle puede entrenar y evaluar los dos.",
                        "Convierte a `float(...)` cada métrica.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "skl-clasificacion",
            "titulo": "Clasificación y sus métricas",
            "nivel": "intermedio",
            "repos": ["Logistics-Delivery-Prediction-Platform", "Statistical-Data-Analysis-with-Python"],
            "concepto": r"""
## Matriz de confusión (binaria)
|  | predijo 0 | predijo 1 |
|---|---|---|
| **real 0** | TN | FP |
| **real 1** | FN | TP |

- **Precisión** = TP / (TP + FP): de lo que marqué positivo, ¿cuánto acerté?
- **Recall** (sensibilidad) = TP / (TP + FN): de los positivos reales, ¿cuántos encontré?
- **F1** = media armónica de precisión y recall.
- **Accuracy** engaña con clases desbalanceadas (en fraude, 99 % de accuracy prediciendo siempre "no fraude").

## Probabilidades y umbral
`predict_proba(X)[:, 1]` da la probabilidad de la clase positiva; `predict` usa umbral 0.5. Cambiar el umbral mueve el balance precisión/recall: para "entrega tarde" quizá prefieras recall alto.

## Curvas
- **ROC-AUC**: probabilidad de que un positivo aleatorio tenga mayor puntaje que un negativo aleatorio. Independiente del umbral.
- **Precision-Recall / Average Precision**: mejor que ROC con clases muy desbalanceadas.

## Desbalance
`stratify=y` al dividir, `class_weight="balanced"`, ajustar umbral, o técnicas de remuestreo (imbalanced-learn).
""",
            "ejemplo": r"""
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, classification_report, roc_auc_score

X, y = make_classification(n_samples=1000, weights=[0.85], random_state=1)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, random_state=1)
modelo = LogisticRegression(max_iter=1000).fit(X_tr, y_tr)

proba = modelo.predict_proba(X_te)[:, 1]
for umbral in [0.5, 0.3]:
    pred = (proba >= umbral).astype(int)
    print(f"umbral {umbral}:\n{confusion_matrix(y_te, pred)}")
print(classification_report(y_te, modelo.predict(X_te), digits=3))
print("ROC-AUC:", round(roc_auc_score(y_te, proba), 3))
""",
            "recursos": [
                ["Métricas de clasificación (guía de usuario)", "https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics"],
                ["Ajustar el umbral de decisión (TunedThresholdClassifierCV)", "https://scikit-learn.org/stable/modules/classification_threshold.html"],
                ["Google ML Crash Course: Classification", "https://developers.google.com/machine-learning/crash-course/classification"],
                ["Paper: The Relationship Between Precision-Recall and ROC Curves (Davis & Goadrich, 2006)", "https://www.biostat.wisc.edu/~page/rocpr.pdf"],
            ],
            "ejercicios": [
                {
                    "id": "skl-cla-1",
                    "titulo": "Métricas desde la matriz de confusión",
                    "enunciado": r"""
Implementa **sin usar `sklearn.metrics`**:

- `matriz_confusion(y_real, y_pred)`: array 2×2 `[[TN, FP], [FN, TP]]` (int) para etiquetas 0/1. Sin bucles.
- `metricas(y_real, y_pred)`: dict con `accuracy`, `precision`, `recall`, `f1` (floats). Si un denominador es 0, esa métrica vale `0.0`.

Las pruebas comparan contra sklearn.
""",
                    "inicial": "import numpy as np\n\ndef matriz_confusion(y_real, y_pred):\n    pass\n\n\ndef metricas(y_real, y_pred):\n    pass\n",
                    "pruebas": [
                        ["Matriz de confusión", "from sklearn.metrics import confusion_matrix\nrng = np.random.default_rng(0)\nyr = rng.integers(0, 2, 200); yp = rng.integers(0, 2, 200)\nm = matriz_confusion(yr, yp)\nassert np.array_equal(m, confusion_matrix(yr, yp)), m"],
                        ["Métricas", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\nrng = np.random.default_rng(1)\nyr = rng.integers(0, 2, 300); yp = np.where(rng.random(300) < 0.8, yr, 1 - yr)\nr = metricas(yr, yp)\nfor k, f in [('accuracy', accuracy_score), ('precision', precision_score), ('recall', recall_score), ('f1', f1_score)]:\n    assert np.isclose(r[k], f(yr, yp)), (k, r[k], f(yr, yp))"],
                        ["Sin positivos predichos", "r = metricas(np.array([1, 0, 1]), np.array([0, 0, 0]))\nassert r['precision'] == 0.0 and r['f1'] == 0.0 and r['recall'] == 0.0, r"],
                    ],
                    "pistas": [
                        "TP = cantidad de posiciones donde real es 1 **y** predicho es 1: suma de una máscara combinada.",
                        "Otra forma sin bucles: cada par (real, predicho) puede codificarse como un único entero de 0 a 3. Investiga `np.bincount`.",
                    ],
                },
                {
                    "id": "skl-cla-2",
                    "titulo": "Elegir el umbral de decisión",
                    "enunciado": r"""
Con `entregas`, predice si una entrega llega `tarde` (columna 0/1).

Escribe `mejor_umbral(df)` que:
1. use `X = df[["distancia_km", "hora"]]` y `y = df["tarde"]`,
2. divida con `train_test_split(test_size=0.3, random_state=0, stratify=y)`,
3. entrene `LogisticRegression(max_iter=1000)`,
4. pruebe los umbrales `np.arange(0.1, 0.91, 0.05)` sobre las probabilidades del conjunto de **prueba** y elija el que **maximiza F1** (en empate, el menor umbral),
5. devuelva `(umbral, f1_con_ese_umbral, f1_con_0.5, auc)` como floats (umbral redondeado a 2 decimales).
""",
                    "preparacion": DATOS_ENTREGAS,
                    "inicial": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score, roc_auc_score\n\ndef mejor_umbral(df):\n    pass\n\n\nprint(mejor_umbral(entregas))\n",
                    "pruebas": [
                        ["Devuelve 4 valores", "r = mejor_umbral(entregas)\nassert len(r) == 4 and all(isinstance(v, float) for v in r), r"],
                        ["El umbral elegido mejora o iguala a 0.5", "u, f1u, f105, auc = mejor_umbral(entregas)\nassert f1u >= f105 and 0.1 <= u <= 0.9, (u, f1u, f105)"],
                        ["Valores esperados", "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score, roc_auc_score\nX = entregas[['distancia_km', 'hora']]; y = entregas['tarde']\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)\np = LogisticRegression(max_iter=1000).fit(Xtr, ytr).predict_proba(Xte)[:, 1]\nus = np.arange(0.1, 0.91, 0.05); fs = [f1_score(yte, (p >= t).astype(int)) for t in us]\nk = int(np.argmax(fs))\nu, f1u, f105, auc = mejor_umbral(entregas)\nassert np.isclose(u, round(us[k], 2)) and np.isclose(f1u, fs[k]) and np.isclose(auc, roc_auc_score(yte, p)), (u, us[k])"],
                    ],
                    "pistas": [
                        "`predict_proba` devuelve una columna por clase; revisa el atributo `classes_` del modelo para saber cuál es 'tarde'.",
                        "Calcula el F1 para cada umbral (una lista por comprensión está bien aquí) y usa `np.argmax`: en empates devuelve el primero.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "skl-pipeline",
            "titulo": "Pipelines y ColumnTransformer: preprocesamiento sin fugas",
            "nivel": "intermedio",
            "repos": ["Logistics-Delivery-Prediction-Platform", "Real-Time-Happiness-Prediction-Pipeline"],
            "concepto": r"""
## El problema: *data leakage*
Si imputas o escalas con estadísticas de **todos** los datos antes de dividir, el modelo "ve" información del conjunto de prueba y tus métricas mienten. La solución: que el preprocesamiento sea parte del modelo y se ajuste **solo con train**.

## Pipeline
```python
Pipeline([("prep", preprocesador), ("modelo", RandomForestRegressor())])
```
`fit` ajusta cada paso en orden; `predict` aplica las transformaciones aprendidas y luego predice. Se guarda **todo junto** (con `joblib`/`pickle`, como hiciste en Logistics con el `.pkl`).

## ColumnTransformer
Aplica transformaciones distintas a columnas distintas:
```python
ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("esc", StandardScaler())]), columnas_numericas),
    ("cat", OneHotEncoder(handle_unknown="ignore"), columnas_categoricas),
])
```
- `handle_unknown="ignore"`: una categoría nueva en producción no rompe el modelo.
- `make_column_selector(dtype_include="number")` selecciona por tipo.
- `get_feature_names_out()` te da los nombres finales de las columnas.
- Los hiperparámetros se acceden con doble guion bajo: `modelo__n_estimators`, `prep__num__imp__strategy`.
""",
            "ejemplo": r"""
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import Ridge

df = pd.DataFrame({"m2": [50, 80, None, 120, 65], "barrio": ["A", "B", "A", "C", "B"],
                   "precio": [150, 260, 170, 400, 210]})
prep = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("esc", StandardScaler())]), ["m2"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["barrio"]),
])
modelo = Pipeline([("prep", prep), ("reg", Ridge(alpha=1.0))]).fit(df[["m2", "barrio"]], df.precio)
print(modelo.named_steps["prep"].get_feature_names_out())
print(modelo.predict(pd.DataFrame({"m2": [90], "barrio": ["Z"]})))   # barrio nuevo: no falla
print(modelo.get_params()["reg__alpha"])
""",
            "recursos": [
                ["Pipelines and composite estimators (guía de usuario)", "https://scikit-learn.org/stable/modules/compose.html"],
                ["Common pitfalls: data leakage (guía oficial)", "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage"],
                ["Column Transformer with Mixed Types (ejemplo oficial)", "https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html"],
                ["Kaggle Learn: Intermediate Machine Learning — Pipelines", "https://www.kaggle.com/code/alexisbcook/pipelines"],
            ],
            "ejercicios": [
                {
                    "id": "skl-pip-1",
                    "titulo": "Pipeline completo de Logistics",
                    "enunciado": r"""
Escribe `construir_modelo(numericas, categoricas)` que devuelva un `Pipeline` **sin entrenar** con dos pasos llamados exactamente `"prep"` y `"modelo"`:

- `"prep"`: un `ColumnTransformer` con:
  - `"num"`: imputación por **mediana** + `StandardScaler` para las columnas `numericas`,
  - `"cat"`: imputación por la **más frecuente** + `OneHotEncoder(handle_unknown="ignore")` para las `categoricas`.
- `"modelo"`: `RandomForestRegressor(n_estimators=100, random_state=0)`.

Luego escribe `entrenar_y_evaluar(df)` que use tu pipeline con numéricas `["distancia_km", "peso_kg", "hora"]` y categóricas `["zona", "vehiculo"]` para predecir `minutos`, con `train_test_split(test_size=0.25, random_state=0)`, y devuelva `(modelo_entrenado, mae_prueba)`.
""",
                    "preparacion": DATOS_ENTREGAS,
                    "inicial": "from sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_absolute_error\n\ndef construir_modelo(numericas, categoricas):\n    pass\n\n\ndef entrenar_y_evaluar(df):\n    pass\n",
                    "pruebas": [
                        ["Estructura del pipeline", "from sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\np = construir_modelo(['a'], ['b'])\nassert isinstance(p, Pipeline) and list(p.named_steps) == ['prep', 'modelo'], p\nassert isinstance(p.named_steps['prep'], ColumnTransformer)"],
                        ["Hiperparámetros accesibles", "params = construir_modelo(['a'], ['b']).get_params()\nnum = [v for k, v in params.items() if k.startswith('prep__num__') and k.endswith('__strategy')]\ncat = [v for k, v in params.items() if k.startswith('prep__cat__') and k.endswith('__strategy')]\nassert num == ['median'], f'imputación numérica: {num}'\nassert cat == ['most_frequent'], f'imputación categórica: {cat}'\nassert params['modelo__n_estimators'] == 100 and params['modelo__random_state'] == 0"],
                        ["OneHot ignora categorías nuevas", "params = construir_modelo(['a'], ['b']).get_params()\nassert any(k.startswith('prep__cat__') and k.endswith('handle_unknown') and v == 'ignore' for k, v in params.items())"],
                        ["Entrena y predice con categorías y nulos nuevos", "import pandas as pd, numpy as np\nm, mae = entrenar_y_evaluar(entregas)\nnuevo = pd.DataFrame({'distancia_km': [5.0], 'peso_kg': [np.nan], 'hora': [8], 'zona': ['aeropuerto'], 'vehiculo': ['moto']})\nassert m.predict(nuevo).shape == (1,)"],
                        ["Buen MAE", "m, mae = entrenar_y_evaluar(entregas)\nassert mae < 4.5, f'MAE={mae:.2f}'"],
                    ],
                    "pistas": [
                        "Cada rama del `ColumnTransformer` es una tupla `(nombre, transformador, columnas)`; el transformador numérico es a su vez un `Pipeline`.",
                        "Los nombres de los pasos internos son tuyos, pero los de primer nivel deben ser `prep` y `modelo`.",
                        "En `entrenar_y_evaluar`, `fit` va sobre `X_train` crudo: el pipeline se encarga del resto.",
                    ],
                },
            ],
        },
        {
            "id": "skl-nosupervisado",
            "titulo": "Aprendizaje no supervisado: K-means y PCA",
            "nivel": "intermedio",
            "repos": ["Statistical-Data-Analysis-with-Python", "SistemaRAGMultimodal"],
            "concepto": r"""
## K-means
Agrupa en k clústeres minimizando la distancia de cada punto a su centroide:
1. Elige k centroides iniciales (`k-means++` los separa bien).
2. Asigna cada punto al centroide más cercano.
3. Recalcula cada centroide como la media de sus puntos.
4. Repite hasta que no cambie.

- Escala las variables antes (es basado en distancias).
- `inertia_`: suma de distancias² (baja siempre al aumentar k → método del codo).
- **Silhouette** (−1 a 1): qué tan bien separado está cada punto; elige k con el mayor promedio.

## PCA
Encuentra direcciones ortogonales de **máxima varianza**. Sirve para:
- reducir dimensiones (visualizar en 2D, acelerar modelos),
- quitar ruido y colinealidad.

`explained_variance_ratio_` dice cuánta varianza explica cada componente; su suma acumulada (`cumsum`) te dice cuántos componentes necesitas para, por ejemplo, el 95 %. Con `PCA(n_components=0.95)` scikit-learn lo elige solo.

En tu RAG, los embeddings tienen cientos de dimensiones: PCA/UMAP se usan para visualizarlos.
""",
            "ejemplo": r"""
import numpy as np
from sklearn.datasets import make_blobs, load_digits
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.decomposition import PCA

X, _ = make_blobs(n_samples=400, centers=4, random_state=0)
for k in range(2, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(km.inertia_), round(silhouette_score(X, km.labels_), 3))

digits = load_digits().data            # 64 dimensiones
pca = PCA().fit(digits)
acum = np.cumsum(pca.explained_variance_ratio_)
print("componentes para 90%:", np.argmax(acum >= 0.90) + 1)
""",
            "recursos": [
                ["Clustering (guía de usuario)", "https://scikit-learn.org/stable/modules/clustering.html"],
                ["Silhouette analysis (ejemplo oficial)", "https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html"],
                ["PCA (guía de usuario)", "https://scikit-learn.org/stable/modules/decomposition.html#pca"],
                ["Paper: k-means++: The Advantages of Careful Seeding (2007)", "https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf"],
                ["A Tutorial on Principal Component Analysis (Shlens)", "https://arxiv.org/abs/1404.1100"],
            ],
            "ejercicios": [
                {
                    "id": "skl-ns-1",
                    "titulo": "K-means desde cero",
                    "enunciado": r"""
Implementa `kmeans(X, k, iteraciones=100, semilla=0)` que devuelva `(etiquetas, centroides)`:

1. Centroides iniciales: `k` filas de `X` elegidas con `np.random.default_rng(semilla).choice(len(X), k, replace=False)`.
2. Repite: asigna cada punto al centroide más cercano (distancia euclidiana, **vectorizado**), recalcula centroides como la media de sus puntos.
3. Detente cuando los centroides no cambien (`np.allclose`) o se acaben las iteraciones.

Asume que ningún clúster queda vacío. Solo el bucle de iteraciones está permitido (nada de bucles sobre puntos).
""",
                    "inicial": "import numpy as np\n\ndef kmeans(X, k, iteraciones=100, semilla=0):\n    pass\n",
                    "pruebas": [
                        ["Separa grupos evidentes", "X = np.vstack([np.random.default_rng(0).normal(c, 0.3, (50, 2)) for c in [(0, 0), (5, 5), (0, 5)]])\net, cen = kmeans(X, 3, semilla=5)\nassert len(set(et[:50])) == 1 and len(set(et[50:100])) == 1 and len(set(et[100:])) == 1 and len(set(et)) == 3"],
                        ["Centroides = medias de su grupo", "X = np.random.default_rng(1).normal(size=(200, 3))\net, cen = kmeans(X, 4)\nfor j in range(4):\n    assert np.allclose(cen[j], X[et == j].mean(axis=0))"],
                        ["Formas", "X = np.random.default_rng(2).normal(size=(30, 5))\net, cen = kmeans(X, 2)\nassert et.shape == (30,) and cen.shape == (2, 5)"],
                        ["Coincide con sklearn en inercia", "from sklearn.cluster import KMeans\nX = np.vstack([np.random.default_rng(3).normal(c, 0.5, (60, 2)) for c in [(0, 0), (4, 0), (2, 4)]])\net, cen = kmeans(X, 3)\nmia = ((X - cen[et]) ** 2).sum()\nassert mia <= KMeans(3, n_init=10, random_state=0).fit(X).inertia_ * 1.01"],
                    ],
                    "pistas": [
                        "Reutiliza tu matriz de distancias de la lección de NumPy y `argmin(axis=1)`.",
                        "Para recalcular centroides, una máscara booleana selecciona los puntos de un clúster. Un bucle sobre clústeres (no sobre puntos) está bien.",
                    ],
                },
                {
                    "id": "skl-ns-2",
                    "titulo": "Elegir k y reducir dimensiones",
                    "enunciado": r"""
1. `elegir_k(X, ks=range(2, 9))`: escala `X` con `StandardScaler`, entrena `KMeans(n_clusters=k, n_init=10, random_state=0)` para cada k y devuelve el `k` (int) con mayor **silhouette**.
2. `componentes_necesarios(X, varianza=0.95)`: escala `X` y devuelve el número mínimo (int) de componentes de PCA que explican al menos esa proporción de varianza.
""",
                    "inicial": "import numpy as np\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.decomposition import PCA\n\ndef elegir_k(X, ks=range(2, 9)):\n    pass\n\n\ndef componentes_necesarios(X, varianza=0.95):\n    pass\n",
                    "pruebas": [
                        ["elegir_k encuentra 5 grupos", "from sklearn.datasets import make_blobs\nX, _ = make_blobs(400, centers=5, cluster_std=0.6, random_state=7)\nassert elegir_k(X) == 5, elegir_k(X)"],
                        ["Devuelve int", "from sklearn.datasets import make_blobs\nX, _ = make_blobs(100, centers=3, random_state=0)\nassert type(elegir_k(X, range(2, 5))) is int"],
                        ["componentes_necesarios", "from sklearn.datasets import load_wine\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX = load_wine().data\nacum = np.cumsum(PCA().fit(StandardScaler().fit_transform(X)).explained_variance_ratio_)\nassert componentes_necesarios(X, 0.9) == int(np.argmax(acum >= 0.9) + 1) == componentes_necesarios(X, 0.9)\nassert type(componentes_necesarios(X)) is int"],
                    ],
                    "pistas": [
                        "Para elegir el mejor k, revisa el parámetro `key` de `max`.",
                        "Revisa el atributo de varianza explicada de PCA y la suma acumulada (`np.cumsum`). Luego busca la primera posición que supera el umbral (`argmax` o `searchsorted`).",
                    ],
                },
            ],
        },
        {
            "id": "skl-validacion",
            "titulo": "Validación cruzada y búsqueda de hiperparámetros",
            "nivel": "avanzado",
            "repos": ["Logistics-Delivery-Prediction-Platform", "Real-Time-Happiness-Prediction-Pipeline"],
            "concepto": r"""
## ¿Por qué validación cruzada?
Un solo split depende de la suerte. **K-fold** divide en k partes; entrena k veces dejando una parte fuera cada vez y promedia. Así eliges modelos e hiperparámetros **sin tocar el test**.

- `KFold(n_splits=5, shuffle=True, random_state=0)`.
- `StratifiedKFold` mantiene la proporción de clases.
- `TimeSeriesSplit` para datos temporales (nunca entrenar con el futuro).
- `GroupKFold` cuando hay grupos (mismo paciente en varias filas).
- `cross_val_score(modelo, X, y, cv=5, scoring="neg_mean_absolute_error")`: sklearn **maximiza**, por eso los errores van con signo negativo.

## Búsqueda de hiperparámetros
- `GridSearchCV(pipeline, {"modelo__max_depth": [3, 5, None]}, cv=5)`: prueba todas las combinaciones.
- `RandomizedSearchCV`: muestras aleatorias (lo usaste en Logistics); mejor con muchos hiperparámetros.
- Después: `best_params_`, `best_score_`, `best_estimator_` (ya reentrenado con todos los datos de entrenamiento).

## Esquema correcto
`train/test split` → búsqueda con CV **solo en train** (con el pipeline completo adentro, para no filtrar) → evaluación final en test **una vez**.
""",
            "ejemplo": r"""
from sklearn.datasets import load_diabetes
from sklearn.model_selection import KFold, cross_val_score, GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

X, y = load_diabetes(return_X_y=True)
cv = KFold(5, shuffle=True, random_state=0)
for train_idx, val_idx in list(cv.split(X))[:2]:
    print(len(train_idx), len(val_idx), val_idx[:5])

pipe = make_pipeline(StandardScaler(), Ridge())
print("CV MAE:", -cross_val_score(pipe, X, y, cv=cv, scoring="neg_mean_absolute_error").mean())

grid = GridSearchCV(pipe, {"ridge__alpha": [0.1, 1, 10, 100]}, cv=cv, scoring="neg_mean_absolute_error").fit(X, y)
print(grid.best_params_, -grid.best_score_)
""",
            "recursos": [
                ["Cross-validation (guía de usuario)", "https://scikit-learn.org/stable/modules/cross_validation.html"],
                ["Tuning the hyper-parameters (guía de usuario)", "https://scikit-learn.org/stable/modules/grid_search.html"],
                ["Paper: Random Search for Hyper-Parameter Optimization (Bergstra & Bengio, JMLR 2012)", "https://jmlr.org/papers/v13/bergstra12a.html"],
                ["Nested vs non-nested cross-validation (ejemplo oficial)", "https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html"],
            ],
            "ejercicios": [
                {
                    "id": "skl-val-1",
                    "titulo": "K-fold desde cero",
                    "enunciado": r"""
1. `indices_kfold(n, k, semilla=0)`: devuelve una lista de `k` tuplas `(train_idx, val_idx)` (arrays de enteros). Baraja los índices `0..n-1` con `np.random.default_rng(semilla).permutation(n)` y pártelos en `k` bloques consecutivos con `np.array_split`. Cada bloque es validación una vez; el resto, entrenamiento.
2. `cv_mae(modelo, X, y, k=5, semilla=0)`: usando tus índices, entrena una **copia nueva** del modelo en cada fold (`sklearn.base.clone`) y devuelve la lista de MAE de validación.
""",
                    "inicial": "import numpy as np\nfrom sklearn.base import clone\nfrom sklearn.metrics import mean_absolute_error\n\ndef indices_kfold(n, k, semilla=0):\n    pass\n\n\ndef cv_mae(modelo, X, y, k=5, semilla=0):\n    pass\n",
                    "pruebas": [
                        ["Particiones correctas", "f = indices_kfold(23, 5)\nassert len(f) == 5\nval = np.concatenate([v for _, v in f])\nassert sorted(val.tolist()) == list(range(23)), 'cada índice debe estar en validación exactamente una vez'\nfor tr, v in f:\n    assert len(set(tr) & set(v)) == 0 and len(tr) + len(v) == 23"],
                        ["Mismo reparto que el enunciado", "perm = np.random.default_rng(0).permutation(10)\nesperado = np.array_split(perm, 3)\nf = indices_kfold(10, 3)\nassert all(np.array_equal(f[i][1], esperado[i]) for i in range(3))"],
                        ["cv_mae", "from sklearn.linear_model import LinearRegression\nfrom sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\nr = cv_mae(LinearRegression(), X, y, 5)\nassert len(r) == 5 and 35 < np.mean(r) < 55, r"],
                        ["No modifica el modelo original", "from sklearn.linear_model import LinearRegression\nm = LinearRegression()\ncv_mae(m, np.arange(20.0).reshape(-1, 1), np.arange(20.0), 4)\nassert not hasattr(m, 'coef_'), 'entrenaste el modelo original: usa clone'"],
                    ],
                    "pistas": [
                        "Para el entrenamiento de cada fold: concatena todos los bloques menos el actual (`np.concatenate`).",
                        "`clone(modelo)` crea un estimador nuevo con los mismos hiperparámetros pero sin entrenar.",
                    ],
                },
                {
                    "id": "skl-val-2",
                    "titulo": "Búsqueda de hiperparámetros sin fugas",
                    "enunciado": r"""
Escribe `buscar(df)` que:
1. separe `X = df[["distancia_km", "peso_kg", "hora", "zona", "vehiculo"]]` y `y = df["minutos"]` y haga `train_test_split(test_size=0.2, random_state=1)`,
2. arme un pipeline con preprocesamiento (imputación + escalado para numéricas, imputación + one-hot para categóricas) y `Ridge()`,
3. haga `GridSearchCV` **solo con train** sobre `{"modelo__alpha": [0.01, 0.1, 1, 10, 100]}` con `cv=KFold(5, shuffle=True, random_state=0)` y `scoring="neg_mean_absolute_error"` (el paso del modelo debe llamarse `"modelo"`),
4. devuelva un dict con `mejor_alpha`, `mae_cv` (positivo) y `mae_test` (del mejor estimador en test).
""",
                    "preparacion": DATOS_ENTREGAS,
                    "inicial": "from sklearn.model_selection import train_test_split, GridSearchCV, KFold\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import Ridge\nfrom sklearn.metrics import mean_absolute_error\n\ndef buscar(df):\n    pass\n\n\nprint(buscar(entregas))\n",
                    "pruebas": [
                        ["Claves", "r = buscar(entregas)\nassert set(r) == {'mejor_alpha', 'mae_cv', 'mae_test'}, r"],
                        ["Valores razonables", "r = buscar(entregas)\nassert r['mejor_alpha'] in [0.01, 0.1, 1, 10, 100] and 0 < r['mae_cv'] < 10 and 0 < r['mae_test'] < 10, r"],
                        ["MAE positivos", "r = buscar(entregas)\nassert r['mae_cv'] > 0 and r['mae_test'] > 0"],
                    ],
                    "pistas": [
                        "Reutiliza la estructura de tu pipeline de Logistics.",
                        "`grid.best_score_` es negativo con ese scoring: cámbiale el signo.",
                        "`grid.best_estimator_` ya está reentrenado con todo el train.",
                    ],
                    "etiquetas": ["print"],
                },
            ],
        },
        {
            "id": "skl-custom",
            "titulo": "Transformadores personalizados e ingeniería de features",
            "nivel": "avanzado",
            "repos": ["Logistics-Delivery-Prediction-Platform", "Healthcare-Data-Warehouse-ETL-Pipeline"],
            "concepto": r"""
## Tu propio transformador
Hereda de `BaseEstimator` y `TransformerMixin`:
```python
class MiTransformador(TransformerMixin, BaseEstimator):
    def __init__(self, param=1.0):      # solo guarda parámetros, SIN lógica
        self.param = param

    def fit(self, X, y=None):           # aprende estado -> atributos con _ al final
        self.estado_ = ...
        return self                     # ¡siempre self!

    def transform(self, X):
        check_is_fitted(self)
        return ...
```
- `BaseEstimator` te da `get_params`/`set_params` (necesario para `GridSearchCV` y `clone`), siempre que el `__init__` asigne cada parámetro con **el mismo nombre**.
- `TransformerMixin` te da `fit_transform`.
- `check_is_fitted` lanza `NotFittedError` si llaman `transform` antes de `fit`.
- `get_feature_names_out` para que el pipeline conozca los nombres.

## Alternativa rápida
`FunctionTransformer(func)` para transformaciones **sin estado** (por ejemplo, `np.log1p`).

## Ideas de features
Winsorizar outliers con cuantiles aprendidos en train, razones entre columnas, features de fecha, *target encoding* (¡con cuidado de no filtrar!), interacciones.
""",
            "ejemplo": r"""
import numpy as np
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.utils.validation import check_is_fitted
from sklearn.preprocessing import FunctionTransformer

class Centrador(TransformerMixin, BaseEstimator):
    def __init__(self, usar_mediana=False):
        self.usar_mediana = usar_mediana

    def fit(self, X, y=None):
        X = np.asarray(X, dtype=float)
        self.centro_ = np.median(X, axis=0) if self.usar_mediana else X.mean(axis=0)
        return self

    def transform(self, X):
        check_is_fitted(self)
        return np.asarray(X, dtype=float) - self.centro_

c = Centrador(usar_mediana=True)
print(c.get_params())
print(c.fit_transform([[1, 10], [2, 20], [9, 30]]))
print(FunctionTransformer(np.log1p).fit_transform(np.array([[0.0], [9.0]])))
""",
            "recursos": [
                ["Developing scikit-learn estimators (guía oficial)", "https://scikit-learn.org/stable/developers/develop.html"],
                ["FunctionTransformer", "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.FunctionTransformer.html"],
                ["Feature Engineering and Selection (Kuhn & Johnson, libro libre)", "https://bookdown.org/max/FES/"],
                ["Código fuente de StandardScaler (para ver cómo lo hacen)", "https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/preprocessing/_data.py"],
            ],
            "ejercicios": [
                {
                    "id": "skl-cus-1",
                    "titulo": "Winsorizer compatible con sklearn",
                    "enunciado": r"""
Crea la clase `Winsorizer(inferior=0.01, superior=0.99)` que:

- en `fit(X, y=None)` aprenda, **por columna**, los cuantiles `inferior` y `superior` de `X` (array o DataFrame numérico), guardándolos en `limites_inf_` y `limites_sup_`,
- en `transform(X)` recorte cada columna a esos límites (devuelve un array de NumPy),
- lance `NotFittedError` si se llama `transform` antes de `fit`,
- funcione con `get_params`, `clone` y dentro de un `Pipeline`/`GridSearchCV`.
""",
                    "inicial": "import numpy as np\nfrom sklearn.base import BaseEstimator, TransformerMixin\nfrom sklearn.utils.validation import check_is_fitted\n\nclass Winsorizer(TransformerMixin, BaseEstimator):\n    pass\n",
                    "pruebas": [
                        ["Aprende cuantiles por columna", "X = np.column_stack([np.arange(101.0), np.arange(101.0) * 10])\nw = Winsorizer(0.1, 0.9).fit(X)\nassert np.allclose(w.limites_inf_, [10, 100]) and np.allclose(w.limites_sup_, [90, 900])"],
                        ["Recorta con lo aprendido en fit", "w = Winsorizer(0.1, 0.9).fit(np.arange(101.0).reshape(-1, 1))\nr = w.transform(np.array([[-50.0], [50.0], [500.0]]))\nassert np.allclose(r.ravel(), [10, 50, 90]), r.ravel()"],
                        ["NotFittedError", "from sklearn.exceptions import NotFittedError\ntry:\n    Winsorizer().transform(np.ones((2, 2))); raise AssertionError('debía lanzar NotFittedError')\nexcept NotFittedError:\n    pass"],
                        ["get_params y clone", "from sklearn.base import clone\nw = Winsorizer(0.05, 0.95)\nassert w.get_params() == {'inferior': 0.05, 'superior': 0.95}, w.get_params()\nassert clone(w).get_params() == w.get_params()"],
                        ["Funciona en GridSearchCV", "from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import GridSearchCV\nrng = np.random.default_rng(0)\nX = rng.normal(size=(120, 2)); y = X @ [1.0, 2.0] + rng.normal(0, .1, 120)\ng = GridSearchCV(Pipeline([('w', Winsorizer()), ('lr', LinearRegression())]), {'w__superior': [0.9, 0.99]}, cv=3).fit(X, y)\nassert g.best_params_['w__superior'] in (0.9, 0.99)"],
                        ["Acepta DataFrames", "import pandas as pd\nw = Winsorizer(0.1, 0.9).fit(pd.DataFrame({'a': np.arange(11.0)}))\nassert isinstance(w.transform(pd.DataFrame({'a': [100.0]})), np.ndarray)"],
                    ],
                    "pistas": [
                        "En scikit-learn el `__init__` solo guarda los parámetros tal cual, sin validar ni calcular nada. Lee [Developing estimators](https://scikit-learn.org/stable/developers/develop.html).",
                        "`np.quantile` acepta `axis` para tener un cuantil por columna, y `np.clip` acepta arrays como límites.",
                        "Las pruebas pasan listas y DataFrames: convierte la entrada a un array de floats al inicio de `fit` y de `transform`.",
                    ],
                },
            ],
        },
    ],
}
