# 📘 Estudio

Plataforma personal para repasar todo lo que he programado como **ingeniero de datos e IA**, construida a partir de mis propios repositorios.

**👉 Abrir la plataforma:** https://juanhoyos329.github.io/estudio/ (en computador)

## Cómo se usa

1. Elige la ruta: **🛠️ Ingeniero de Datos** o **🧠 Ingeniero de IA**.
2. Cada lección es una semana (≈ 2 horas): **Concepto → Ejemplo → Recursos → Práctica**.
3. En la práctica escribe tu código en el editor:
   - `Ctrl+Enter` ejecuta, `Shift+Enter` verifica contra las pruebas ocultas.
   - Si todo pasa, recibes **feedback** (líneas de más, palabras clave, malas prácticas).
   - Las pistas se abren de a una. **Nunca muestran la solución**: solo qué investigar y dónde.
4. El progreso se guarda en el navegador. Usa **Exportar / Importar** para respaldarlo o pasarlo a otro computador.

Python corre en el navegador con [Pyodide](https://pyodide.org) (NumPy, Pandas, Matplotlib, scikit-learn, SciPy, SQLite). Lo que no corre en el navegador va aparte:

| Práctica | Dónde | Cómo se verifica |
|---|---|---|
| PyTorch, Transformers, RAG | `site/notebooks/ia/*.ipynb` (botón *Abrir en Colab*) | Celda de pruebas + feedback dentro del notebook |
| PySpark | `site/notebooks/datos/06_pyspark.ipynb` | Igual que arriba |
| Java para Big Data | `java/` (Maven + JUnit) | GitHub Actions → workflow **Java Big Data** (resumen por prueba) |

> El workflow de Java aparecerá en rojo hasta que implementes los ejercicios: es lo esperado.

## Contenido

| Módulo | Ruta | Niveles |
|---|---|---|
| Python | Datos + IA | básico → avanzado |
| NumPy, Pandas, Visualización | Datos + IA | básico → avanzado |
| SQL (consultas, ventanas, modelado estrella) | Datos | básico → avanzado |
| Ingeniería de datos (calidad, ETL, orquestación, streaming) | Datos | intermedio → avanzado |
| Big Data (MapReduce, Java, PySpark) | Datos | avanzado |
| Estadística | IA | intermedio → avanzado |
| Scikit-learn | IA | intermedio → avanzado |
| Deep Learning (PyTorch, atención, RAG) | IA | avanzado |

## Estructura

```
site/            Web estática que publica GitHub Pages
  assets/        App (JS), worker de Pyodide y estilos
  py/            Arnés de pruebas y reglas de feedback (Python)
  content/       curso.js generado (no editar a mano)
  notebooks/     Prácticas para Colab
contenido/       Lecciones y ejercicios (un módulo .py por tema)
tools/build.py   Valida contenido/ y genera site/content/curso.js
java/            Ejercicios de Big Data en Java con JUnit
.github/         Workflows: publicar la web y correr pruebas de Java
```

Para agregar o cambiar lecciones: edita `contenido/mXX_*.py`, corre `python tools/build.py` y haz push. El workflow **Publicar plataforma** vuelve a generar y desplegar el sitio.

## Regla de la plataforma

Ninguna parte de este repo contiene las soluciones. Las pruebas dicen *qué* falla; las pistas dicen *qué investigar*. El código lo escribo yo.
