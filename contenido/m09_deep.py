"""Módulo 9 · Deep Learning con PyTorch, Transformers y RAG (ruta de IA).

La práctica principal de cada lección es un notebook (PyTorch no corre en el
navegador). Cada lección trae además un calentamiento en NumPy para entender
la mecánica por dentro.
"""

NB = "notebooks/ia/"

MODULO = {
    "id": "deep",
    "titulo": "Deep Learning y LLMs",
    "icono": "🔥",
    "lecciones": [
        {
            "id": "dl-tensores",
            "titulo": "PyTorch: tensores y autograd",
            "nivel": "intermedio",
            "repos": ["PENGWIN_PelvicFracSeg", "lluvia-valle-kan", "Taller_3_RPN_H-brido_Multi_Objeto"],
            "notebook": NB + "01_tensores_autograd.ipynb",
            "concepto": r"""
## Tensores
Un `torch.Tensor` es como un `ndarray` de NumPy, pero puede vivir en **GPU** y registrar operaciones para calcular **gradientes**.
- Crear: `torch.tensor(lista)`, `torch.zeros`, `torch.randn`, `torch.arange`, `torch.from_numpy(arr)` (comparte memoria).
- Atributos: `.shape`, `.dtype` (por defecto `float32`, a diferencia de NumPy que usa `float64`), `.device`.
- Mover: `x.to("cuda")` / `x.to(device)`; volver a NumPy: `x.detach().cpu().numpy()`.
- Casi toda la API de NumPy existe: indexación, broadcasting, `sum(dim=...)` (en PyTorch es `dim`, no `axis`).

## Autograd
Si un tensor tiene `requires_grad=True`, PyTorch construye un **grafo computacional** con cada operación. Al llamar `perdida.backward()` recorre ese grafo hacia atrás aplicando la **regla de la cadena** y deja el gradiente en `.grad` de cada hoja.
- Los gradientes **se acumulan**: hay que ponerlos en cero en cada iteración (`optimizer.zero_grad()`).
- `with torch.no_grad():` desactiva el registro (inferencia, actualizar pesos a mano). En PENGWIN lo usaste más de 100 veces.
- `.detach()` corta un tensor del grafo.

## Descenso de gradiente
`w ← w − lr · ∂L/∂w`. Es lo que vas a implementar a mano en NumPy (calentamiento) y luego con autograd en el notebook, para ver que dan lo mismo.
""",
            "ejemplo": r"""
# Calentamiento sin PyTorch: el gradiente numérico verifica un gradiente analítico.
import numpy as np

def f(w):
    return (w[0] - 3) ** 2 + 2 * (w[1] + 1) ** 2

def grad_analitico(w):
    return np.array([2 * (w[0] - 3), 4 * (w[1] + 1)])

def grad_numerico(f, w, h=1e-5):
    g = np.zeros_like(w)
    for i in range(len(w)):
        e = np.zeros_like(w); e[i] = h
        g[i] = (f(w + e) - f(w - e)) / (2 * h)
    return g

w = np.array([0.0, 0.0])
print(grad_analitico(w), grad_numerico(f, w))
for paso in range(50):
    w -= 0.1 * grad_analitico(w)
print("mínimo encontrado:", w.round(4))
""",
            "recursos": [
                ["PyTorch: Learn the Basics (tutorial oficial)", "https://pytorch.org/tutorials/beginner/basics/intro.html"],
                ["PyTorch: Tensors", "https://pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html"],
                ["PyTorch: Automatic Differentiation with torch.autograd", "https://pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"],
                ["Andrej Karpathy: micrograd (autograd en 100 líneas)", "https://github.com/karpathy/micrograd"],
                ["Paper: PyTorch: An Imperative Style, High-Performance Deep Learning Library (2019)", "https://arxiv.org/abs/1912.01703"],
                ["Dive into Deep Learning (libro libre, con PyTorch)", "https://d2l.ai/"],
            ],
            "practicaTexto": "Primero resuelve el calentamiento en NumPy (abajo) y luego abre el notebook: vas a repetir lo mismo con tensores y `autograd`, y comprobar que los gradientes coinciden.",
            "ejercicios": [
                {
                    "id": "dl-ten-1",
                    "titulo": "Regresión lineal con gradientes a mano",
                    "enunciado": r"""
Implementa el entrenamiento de `ŷ = X·w + b` con **error cuadrático medio** y descenso de gradiente, sin librerías de ML:

1. `gradientes(X, y, w, b)`: devuelve `(dL_dw, dL_db, perdida)` para `L = mean((X·w + b − y)²)`.
2. `entrenar(X, y, lr=0.1, epocas=500)`: empieza con `w = 0` (vector) y `b = 0.0`, actualiza con descenso de gradiente y devuelve `(w, b, historial)` donde `historial` es la lista de pérdidas **antes** de cada actualización.

Las derivadas: `dL/dw = (2/n)·Xᵀ(ŷ − y)` y `dL/db = (2/n)·Σ(ŷ − y)`.
""",
                    "inicial": "import numpy as np\n\ndef gradientes(X, y, w, b):\n    pass\n\n\ndef entrenar(X, y, lr=0.1, epocas=500):\n    pass\n",
                    "pruebas": [
                        ["Gradiente coincide con el numérico", "rng = np.random.default_rng(0)\nX = rng.normal(size=(20, 3)); y = rng.normal(size=20); w = rng.normal(size=3); b = 0.5\ngw, gb, L = gradientes(X, y, w, b)\nh = 1e-6\nnum = np.array([(gradientes(X, y, w + h * np.eye(3)[i], b)[2] - gradientes(X, y, w - h * np.eye(3)[i], b)[2]) / (2 * h) for i in range(3)])\nassert np.allclose(gw, num, atol=1e-5), (gw, num)\nassert np.isclose(gb, (gradientes(X, y, w, b + h)[2] - gradientes(X, y, w, b - h)[2]) / (2 * h), atol=1e-5)"],
                        ["Recupera los parámetros reales", "rng = np.random.default_rng(1)\nX = rng.normal(size=(200, 2)); y = X @ np.array([2.0, -3.0]) + 0.5 + rng.normal(0, 0.01, 200)\nw, b, h = entrenar(X, y)\nassert np.allclose(w, [2, -3], atol=0.02) and abs(b - 0.5) < 0.02, (w, b)"],
                        ["La pérdida baja", "rng = np.random.default_rng(2)\nX = rng.normal(size=(50, 1)); y = 4 * X[:, 0]\nw, b, h = entrenar(X, y, epocas=100)\nassert len(h) == 100 and h[-1] < h[0] * 0.01"],
                    ],
                    "pistas": [
                        "Calcula primero el residuo `r = X @ w + b - y`; todo sale de ahí.",
                        "`X.T @ r` suma, para cada característica, su contribución al gradiente.",
                    ],
                    "etiquetas": [],
                },
            ],
        },
        {
            "id": "dl-entrenamiento",
            "titulo": "nn.Module, funciones de pérdida y el bucle de entrenamiento",
            "nivel": "intermedio",
            "repos": ["PENGWIN_PelvicFracSeg", "lluvia-valle-kan"],
            "notebook": NB + "02_nn_module_entrenamiento.ipynb",
            "concepto": r"""
## `nn.Module`
Toda red en PyTorch es una clase que hereda de `nn.Module` (como hiciste en PENGWIN y en las KAN de lluvia):
```python
class MLP(nn.Module):
    def __init__(self, entrada, oculta, salida):
        super().__init__()
        self.capas = nn.Sequential(nn.Linear(entrada, oculta), nn.ReLU(), nn.Linear(oculta, salida))
    def forward(self, x):
        return self.capas(x)
```
Los `nn.Parameter` dentro de submódulos se registran solos: `model.parameters()` los entrega al optimizador.

## El bucle canónico
```python
for epoca in range(E):
    model.train()
    for xb, yb in loader:
        optimizer.zero_grad()
        perdida = criterio(model(xb), yb)
        perdida.backward()
        optimizer.step()
    model.eval()
    with torch.no_grad(): ...   # validación
```

## Pérdidas
- Regresión: `nn.MSELoss`, `nn.L1Loss`, `nn.HuberLoss`.
- Clasificación multiclase: `nn.CrossEntropyLoss` recibe **logits** (sin softmax) y etiquetas enteras. Internamente hace `log_softmax` estable + NLL.
- Binaria: `nn.BCEWithLogitsLoss` (logits) — más estable que `Sigmoid` + `BCELoss`.

## Softmax estable
`softmax(z) = exp(z − max(z)) / Σ exp(z − max(z))`. Restar el máximo no cambia el resultado y evita `overflow`. El *log-sum-exp* hace lo mismo para la entropía cruzada. Eso es tu calentamiento.
""",
            "ejemplo": r"""
import numpy as np

z = np.array([1000.0, 1001.0, 1002.0])
with np.errstate(over="ignore", invalid="ignore"):
    print("ingenuo:", np.exp(z) / np.exp(z).sum())        # nan por overflow
estable = np.exp(z - z.max()) / np.exp(z - z.max()).sum()
print("estable:", estable.round(4))

# ReLU y su derivada
x = np.linspace(-2, 2, 5)
print(np.maximum(0, x), (x > 0).astype(float))
""",
            "recursos": [
                ["PyTorch: Build the Neural Network", "https://pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html"],
                ["PyTorch: Optimizing Model Parameters (bucle de entrenamiento)", "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html"],
                ["torch.nn.CrossEntropyLoss", "https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"],
                ["Paper: Adam: A Method for Stochastic Optimization (Kingma & Ba, 2014)", "https://arxiv.org/abs/1412.6980"],
                ["Karpathy: A Recipe for Training Neural Networks", "https://karpathy.github.io/2019/04/25/recipe/"],
                ["CS231n: Softmax classifier y backprop", "https://cs231n.github.io/linear-classify/#softmax"],
            ],
            "practicaTexto": "El calentamiento implementa softmax y entropía cruzada estables en NumPy. En el notebook construirás un `nn.Module`, el bucle de entrenamiento completo con validación y early stopping.",
            "ejercicios": [
                {
                    "id": "dl-ent-1",
                    "titulo": "Softmax y entropía cruzada estables",
                    "enunciado": r"""
Implementa en NumPy, **vectorizado** para un lote:

1. `softmax(logits)`: `logits` tiene forma `(n, clases)`; devuelve probabilidades por fila, estable numéricamente.
2. `entropia_cruzada(logits, etiquetas)`: pérdida **promedio** del lote, con `etiquetas` enteras `(n,)`. Debe ser estable incluso con logits de 1000 (usa log-sum-exp, no `log(softmax)`).
3. `grad_logits(logits, etiquetas)`: gradiente de esa pérdida promedio respecto a los logits: `(softmax − one_hot) / n`.

Es exactamente lo que hace `nn.CrossEntropyLoss` por dentro.
""",
                    "inicial": "import numpy as np\n\ndef softmax(logits):\n    pass\n\n\ndef entropia_cruzada(logits, etiquetas):\n    pass\n\n\ndef grad_logits(logits, etiquetas):\n    pass\n",
                    "pruebas": [
                        ["softmax suma 1 y es estable", "p = softmax(np.array([[1000.0, 1001.0, 1002.0], [0.0, 0.0, 0.0]]))\nassert not np.isnan(p).any() and np.allclose(p.sum(axis=1), 1)\nassert np.allclose(p[1], 1 / 3) and np.allclose(p[0], [0.09003057, 0.24472847, 0.66524096])"],
                        ["Entropía cruzada", "z = np.array([[2.0, 1.0, 0.1], [0.5, 2.5, 0.3]]); y = np.array([0, 1])\nesperado = -np.mean(np.log(np.exp(z[[0, 1], y]) / np.exp(z).sum(axis=1)))\nassert np.isclose(entropia_cruzada(z, y), esperado)"],
                        ["Estable con logits grandes", "L = entropia_cruzada(np.array([[1000.0, 0.0]]), np.array([1]))\nassert np.isfinite(L) and np.isclose(L, 1000.0)"],
                        ["Gradiente vs numérico", "rng = np.random.default_rng(0)\nz = rng.normal(size=(4, 3)); y = np.array([0, 2, 1, 2])\ng = grad_logits(z, y)\nh = 1e-6; num = np.zeros_like(z)\nfor i in range(4):\n    for j in range(3):\n        e = np.zeros_like(z); e[i, j] = h\n        num[i, j] = (entropia_cruzada(z + e, y) - entropia_cruzada(z - e, y)) / (2 * h)\nassert np.allclose(g, num, atol=1e-6)"],
                    ],
                    "pistas": [
                        "Resta a cada fila su máximo (`keepdims=True`) antes de exponenciar.",
                        "log-softmax = z − max − log(Σ exp(z − max)). Para tomar un elemento distinto en cada fila investiga el *fancy indexing* con dos arrays de índices.",
                        "Para el one-hot puedes reutilizar tu idea de la lección de NumPy.",
                    ],
                },
            ],
        },
        {
            "id": "dl-cnn",
            "titulo": "Dataset, DataLoader y redes convolucionales",
            "nivel": "avanzado",
            "repos": ["PENGWIN_PelvicFracSeg", "Taller_3_RPN_H-brido_Multi_Objeto"],
            "notebook": NB + "03_dataset_dataloader_cnn.ipynb",
            "concepto": r"""
## Datos en PyTorch
- `Dataset`: implementa `__len__` y `__getitem__(i)` → `(x, y)`. Es tu protocolo de iteración de Python avanzado.
- `DataLoader(dataset, batch_size, shuffle=True, num_workers)`: arma lotes, baraja y paraleliza la carga.
- `transforms` (torchvision) para normalizar y aumentar datos.

## Convolución 2D
Un filtro (kernel) `k×k` se desliza sobre la imagen y en cada posición calcula un producto punto. Tamaño de salida:

`salida = ⌊(entrada + 2·padding − kernel) / stride⌋ + 1`

- `nn.Conv2d(canales_in, canales_out, kernel_size, stride, padding)`: aprende `canales_out` filtros.
- `nn.MaxPool2d` reduce resolución; `nn.BatchNorm2d` normaliza; `nn.Dropout` regulariza.
- Formato de tensores de imagen en PyTorch: `(N, C, H, W)`.

## Arquitecturas que usaste
- PENGWIN: segmentación (tipo U-Net) sobre cortes de TC + tu propia cabeza de detección.
- Taller RPN: Region Proposal Network de Faster R-CNN, anclas + NMS.

## Transfer learning
Cargar un modelo preentrenado de `torchvision.models` (ResNet), congelar capas y reentrenar la cabeza: el atajo práctico cuando hay pocos datos.
""",
            "ejemplo": r"""
import numpy as np

def tamano_salida(n, k, s=1, p=0):
    return (n + 2 * p - k) // s + 1

print(tamano_salida(28, 3), tamano_salida(28, 3, p=1), tamano_salida(224, 7, s=2, p=3))

img = np.zeros((5, 5)); img[:, 2] = 1          # línea vertical
borde_vertical = np.array([[1, 0, -1]] * 3)
from numpy.lib.stride_tricks import sliding_window_view
ventanas = sliding_window_view(img, (3, 3))   # (3, 3, 3, 3)
print((ventanas * borde_vertical).sum(axis=(-2, -1)))
""",
            "recursos": [
                ["PyTorch: Datasets & DataLoaders", "https://pytorch.org/tutorials/beginner/basics/data_tutorial.html"],
                ["PyTorch: Training a Classifier (CIFAR-10)", "https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html"],
                ["CS231n: Convolutional Neural Networks", "https://cs231n.github.io/convolutional-networks/"],
                ["A guide to convolution arithmetic for deep learning (Dumoulin & Visin)", "https://arxiv.org/abs/1603.07285"],
                ["Paper: U-Net (Ronneberger et al., 2015)", "https://arxiv.org/abs/1505.04597"],
                ["Paper: Deep Residual Learning — ResNet (He et al., 2015)", "https://arxiv.org/abs/1512.03385"],
            ],
            "practicaTexto": "Calentamiento: la convolución 2D vectorizada en NumPy. En el notebook crearás un `Dataset` propio, un `DataLoader` y una CNN, y compararás tu convolución con `F.conv2d`.",
            "ejercicios": [
                {
                    "id": "dl-cnn-1",
                    "titulo": "Convolución 2D vectorizada",
                    "enunciado": r"""
Implementa `conv2d(imagen, kernel, stride=1, padding=0)` para una imagen 2D (un canal) y un kernel 2D cuadrado `k×k`, como lo hace `F.conv2d` (que en realidad es **correlación cruzada**: el kernel no se voltea).

- Aplica `padding` de ceros alrededor (`np.pad`).
- Devuelve un array de forma `((H + 2p − k)//s + 1, (W + 2p − k)//s + 1)`.
- Sin bucles de Python: usa `sliding_window_view` y luego toma cada `stride`.
""",
                    "inicial": "import numpy as np\nfrom numpy.lib.stride_tricks import sliding_window_view\n\ndef conv2d(imagen, kernel, stride=1, padding=0):\n    pass\n",
                    "pruebas": [
                        ["Caso simple", "img = np.arange(16.0).reshape(4, 4)\nk = np.array([[1.0, 0], [0, -1]])\nr = conv2d(img, k)\nassert r.shape == (3, 3) and np.allclose(r, -5), r"],
                        ["Padding mantiene el tamaño", "img = np.random.default_rng(0).normal(size=(6, 7))\nassert conv2d(img, np.ones((3, 3)), padding=1).shape == (6, 7)"],
                        ["Stride 2", "img = np.random.default_rng(1).normal(size=(9, 9))\nr = conv2d(img, np.ones((3, 3)), stride=2)\nassert r.shape == (4, 4) and np.isclose(r[1, 2], img[2:5, 4:7].sum())"],
                        ["Coincide con implementación directa", "rng = np.random.default_rng(2)\nimg = rng.normal(size=(8, 10)); k = rng.normal(size=(3, 3))\np = np.pad(img, 1)\nref = np.array([[(p[i:i+3, j:j+3] * k).sum() for j in range(0, 10, 2)] for i in range(0, 8, 2)])\nassert np.allclose(conv2d(img, k, stride=2, padding=1), ref)"],
                    ],
                    "pistas": [
                        "`sliding_window_view(x, (k, k))` tiene forma `(H−k+1, W−k+1, k, k)`.",
                        "El stride es slicing `[::s, ::s]` sobre los dos primeros ejes.",
                        "Multiplica las ventanas por el kernel (broadcasting) y suma sobre los ejes del kernel. `np.einsum` también sirve: [guía](https://numpy.org/doc/stable/reference/generated/numpy.einsum.html).",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
        {
            "id": "dl-atencion",
            "titulo": "Atención y Transformers",
            "nivel": "avanzado",
            "repos": ["Tarea-Transformers", "SistemaRAGMultimodal"],
            "notebook": NB + "04_atencion_transformers.ipynb",
            "concepto": r"""
## La idea de la atención
Cada token "pregunta" (**query**) a todos los demás (**keys**) qué tan relevantes son y combina sus **values** según esa relevancia:

`Atención(Q, K, V) = softmax(Q·Kᵀ / √d_k) · V`

- Dividir por `√d_k` evita que los productos punto crezcan con la dimensión y saturen el softmax.
- **Máscara causal**: en modelos generativos (GPT), un token no puede ver los futuros → se pone `−∞` en esas posiciones antes del softmax.
- **Multi-head**: varias atenciones en paralelo con proyecciones distintas, luego se concatenan.

## El bloque Transformer
Atención multi-cabeza → suma residual + LayerNorm → red feed-forward → suma residual + LayerNorm. Más **codificación posicional** porque la atención no conoce el orden.

## Familias
- **Encoder** (BERT): entiende texto; clasificación, embeddings.
- **Decoder** (GPT, Llama, Claude): genera texto.
- **Encoder-decoder** (T5): traducción, resumen.

En Tarea-Transformers usaste Hugging Face (`transformers`, `datasets`) para fine-tuning. En el notebook vas a usar `pipeline`, tokenizers y el `Trainer`.
""",
            "ejemplo": r"""
import numpy as np

tokens = ["el", "gato", "duerme"]
rng = np.random.default_rng(0)
X = rng.normal(size=(3, 4))             # embeddings de 3 tokens, dimensión 4
scores = X @ X.T / np.sqrt(4)
mascara = np.triu(np.ones((3, 3), dtype=bool), k=1)
scores = np.where(mascara, -np.inf, scores)
pesos = np.exp(scores - scores.max(axis=1, keepdims=True))
pesos /= pesos.sum(axis=1, keepdims=True)
print(np.round(pesos, 3))               # triangular inferior: nadie mira al futuro
""",
            "recursos": [
                ["Paper: Attention Is All You Need (Vaswani et al., 2017)", "https://arxiv.org/abs/1706.03762"],
                ["The Illustrated Transformer (Jay Alammar)", "https://jalammar.github.io/illustrated-transformer/"],
                ["The Annotated Transformer (Harvard NLP)", "https://nlp.seas.harvard.edu/annotated-transformer/"],
                ["Hugging Face LLM Course (gratis, en español)", "https://huggingface.co/learn/llm-course/es/chapter1/1"],
                ["Karpathy: Let's build GPT from scratch (video)", "https://www.youtube.com/watch?v=kCc8FmEb1nY"],
                ["torch.nn.functional.scaled_dot_product_attention", "https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html"],
            ],
            "practicaTexto": "Calentamiento: atención escalada con máscara en NumPy. En el notebook la compararás con `F.scaled_dot_product_attention`, armarás multi-head y harás fine-tuning ligero con Hugging Face.",
            "ejercicios": [
                {
                    "id": "dl-att-1",
                    "titulo": "Scaled dot-product attention",
                    "enunciado": r"""
Implementa `atencion(Q, K, V, causal=False)` en NumPy:

- `Q` tiene forma `(..., n_q, d)`, `K` `(..., n_k, d)`, `V` `(..., n_k, d_v)`: puede haber dimensiones extra al inicio (lote, cabezas).
- Devuelve `(salida, pesos)` con `salida` de forma `(..., n_q, d_v)` y `pesos` `(..., n_q, n_k)`.
- Si `causal=True`, la posición `i` solo puede atender a posiciones `j <= i` (asume `n_q == n_k`).
- Softmax estable. Sin bucles.
""",
                    "inicial": "import numpy as np\n\ndef atencion(Q, K, V, causal=False):\n    pass\n",
                    "pruebas": [
                        ["Formas con lote y cabezas", "rng = np.random.default_rng(0)\nQ = rng.normal(size=(2, 4, 5, 8)); K = rng.normal(size=(2, 4, 6, 8)); V = rng.normal(size=(2, 4, 6, 3))\ns, p = atencion(Q, K, V)\nassert s.shape == (2, 4, 5, 3) and p.shape == (2, 4, 5, 6)\nassert np.allclose(p.sum(-1), 1)"],
                        ["Valores correctos", "rng = np.random.default_rng(1)\nQ, K, V = rng.normal(size=(3, 4)), rng.normal(size=(5, 4)), rng.normal(size=(5, 2))\nz = Q @ K.T / 2.0\nw = np.exp(z - z.max(1, keepdims=True)); w /= w.sum(1, keepdims=True)\ns, p = atencion(Q, K, V)\nassert np.allclose(p, w) and np.allclose(s, w @ V)"],
                        ["Máscara causal", "rng = np.random.default_rng(2)\nX = rng.normal(size=(4, 4))\ns, p = atencion(X, X, X, causal=True)\nassert np.allclose(np.triu(p, 1), 0) and np.allclose(p[0], [1, 0, 0, 0])"],
                        ["Estable con valores grandes", "Q = np.array([[100.0, 100.0]]); K = np.array([[100.0, 100.0], [-100.0, -100.0]])\ns, p = atencion(Q, K, np.eye(2))\nassert np.isfinite(p).all() and np.allclose(p, [[1, 0]])"],
                    ],
                    "pistas": [
                        "Para transponer solo las dos últimas dimensiones revisa `np.swapaxes`. El operador `@` hace producto matricial por lotes.",
                        "Para la máscara causal revisa `np.triu` y su parámetro `k`. ¿Qué valor, antes del softmax, hace que un peso quede en 0?",
                    ],
                    "etiquetas": ["vector"],
                },
            ],
        },
        {
            "id": "dl-rag",
            "titulo": "Embeddings y RAG (Retrieval-Augmented Generation)",
            "nivel": "avanzado",
            "repos": ["SistemaRAGMultimodal"],
            "notebook": NB + "05_embeddings_rag.ipynb",
            "concepto": r"""
## ¿Qué es RAG?
Un LLM no conoce tus documentos. RAG (tu **SistemaRAGMultimodal**) le pasa en el prompt los fragmentos relevantes:

1. **Ingesta**: extraer texto (PyMuPDF), dividir en **chunks** con solapamiento, calcular **embeddings** (sentence-transformers) y guardarlos en una base vectorial (Qdrant).
2. **Recuperación**: embebir la pregunta y buscar los k chunks más **similares** (coseno).
3. **Generación**: armar el prompt con esos chunks + la pregunta y pedir al LLM que responda **citando** las fuentes.

## Similitud coseno
`cos(a, b) = a·b / (‖a‖·‖b‖)`. Si normalizas los vectores a norma 1, es solo un producto punto → `matriz_documentos @ consulta` da todas las similitudes de una vez.

## Decisiones que importan
- Tamaño de chunk y solapamiento (demasiado pequeño pierde contexto; demasiado grande diluye).
- Búsqueda **híbrida** (vectorial + palabras clave BM25) y **re-ranking**.
- Evaluación: ¿el chunk correcto está en el top-k? (*recall@k*), ¿la respuesta es fiel al contexto?
- Índices aproximados (HNSW) cuando hay millones de vectores.
""",
            "ejemplo": r"""
import numpy as np

docs = np.array([[0.9, 0.1, 0.0], [0.1, 0.9, 0.2], [0.7, 0.3, 0.1]])
consulta = np.array([1.0, 0.0, 0.0])

docs_n = docs / np.linalg.norm(docs, axis=1, keepdims=True)
q_n = consulta / np.linalg.norm(consulta)
sim = docs_n @ q_n
print(sim.round(3), "-> orden:", np.argsort(-sim))

texto = "abcdefghijklmnopqrstuvwxyz"
print([texto[i:i + 10] for i in range(0, len(texto), 10 - 3)])   # chunks de 10 con solape 3
""",
            "recursos": [
                ["Paper: Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al., 2020)", "https://arxiv.org/abs/2005.11401"],
                ["Paper: Sentence-BERT (Reimers & Gurevych, 2019)", "https://arxiv.org/abs/1908.10084"],
                ["Sentence Transformers: documentación", "https://sbert.net/"],
                ["Qdrant: documentación", "https://qdrant.tech/documentation/"],
                ["Anthropic: Contextual Retrieval", "https://www.anthropic.com/news/contextual-retrieval"],
                ["Paper: HNSW — Efficient and robust approximate nearest neighbor search (2016)", "https://arxiv.org/abs/1603.09320"],
            ],
            "practicaTexto": "Calentamiento: chunking con solapamiento y recuperación top-k vectorizada. En el notebook usarás sentence-transformers para embeber, evaluarás recall@k y armarás el prompt final.",
            "ejercicios": [
                {
                    "id": "dl-rag-1",
                    "titulo": "Chunking y recuperación top-k",
                    "enunciado": r"""
1. `dividir(texto, tamano, solape)`: divide el texto en **palabras** (separadas por espacios) y devuelve una lista de chunks (cadenas) de `tamano` palabras, donde cada chunk comparte `solape` palabras con el anterior. El último chunk puede ser más corto, pero no generes un chunk que solo repita palabras del anterior. Si `solape >= tamano`, lanza `ValueError`.

2. `top_k(embeddings, consulta, k)`: `embeddings` es `(n, d)` y `consulta` `(d,)`. Devuelve `(indices, similitudes)` de los `k` documentos con mayor **similitud coseno**, ordenados de mayor a menor. Sin bucles.
""",
                    "inicial": "import numpy as np\n\ndef dividir(texto, tamano, solape):\n    pass\n\n\ndef top_k(embeddings, consulta, k):\n    pass\n",
                    "pruebas": [
                        ["dividir", "t = ' '.join(f'p{i}' for i in range(10))\nr = dividir(t, 4, 1)\nassert r == ['p0 p1 p2 p3', 'p3 p4 p5 p6', 'p6 p7 p8 p9'], r"],
                        ["dividir: último chunk corto", "t = ' '.join(f'p{i}' for i in range(7))\nassert dividir(t, 4, 2) == ['p0 p1 p2 p3', 'p2 p3 p4 p5', 'p4 p5 p6'], dividir(t, 4, 2)"],
                        ["dividir: solape inválido", "try:\n    dividir('a b c', 2, 2); raise AssertionError('debía lanzar ValueError')\nexcept ValueError:\n    pass"],
                        ["top_k", "E = np.array([[1.0, 0], [0, 1.0], [1.0, 1.0], [-1.0, 0]])\ni, s = top_k(E, np.array([2.0, 0.1]), 2)\nassert list(i) == [0, 2] and np.allclose(s, [np.cos(np.arctan(0.05)), np.cos(np.pi / 4 - np.arctan(0.05))]), (i, s)"],
                        ["top_k no depende de la norma", "rng = np.random.default_rng(0)\nE = rng.normal(size=(50, 8)); q = rng.normal(size=8)\ni1, _ = top_k(E, q, 5); i2, _ = top_k(E * rng.uniform(1, 100, (50, 1)), q * 7, 5)\nassert list(i1) == list(i2)"],
                    ],
                    "pistas": [
                        "El paso entre inicios de chunk es `tamano − solape`.",
                        "Detente cuando el chunk actual ya llegó al final del texto.",
                        "Normaliza filas y consulta; luego ordena las similitudes de mayor a menor con `argsort` y quédate con k.",
                    ],
                },
            ],
        },
    ],
}
