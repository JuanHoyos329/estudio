/* Estructura base del curso: rutas, niveles y tus repositorios. */
window.CURSO = {
  modulos: [], // se llena desde curso.js (generado por tools/build.py)

  niveles: [
    { id: "basico", nombre: "Básico" },
    { id: "intermedio", nombre: "Intermedio" },
    { id: "avanzado", nombre: "Avanzado" },
  ],

  rutas: {
    datos: {
      nombre: "Ingeniero de Datos",
      icono: "🛠️",
      descripcion: "Python sólido, NumPy, Pandas, SQL, calidad de datos, ETL, orquestación, streaming y Big Data (Spark/Java).",
      modulos: ["python", "numpy", "pandas", "sql", "visualizacion", "ingenieria", "bigdata"],
    },
    ia: {
      nombre: "Ingeniero de IA",
      icono: "🧠",
      descripcion: "Python sólido, NumPy, Pandas, visualización, estadística, Scikit-learn, PyTorch y LLMs/RAG.",
      modulos: ["python", "numpy", "pandas", "visualizacion", "estadistica", "sklearn", "deep"],
    },
  },

  /* Tus repositorios, tal como están en GitHub (revisados uno por uno). */
  repos: [
    { nombre: "Healthcare-Data-Warehouse-ETL-Pipeline", cat: "datos", tec: "Pandas, MySQL, esquema estrella, logging, argparse" },
    { nombre: "Music-Analytics-ETL-Platform", cat: "datos", tec: "Airflow, Pandas, MySQL, SQLAlchemy, Google Drive (pydrive2)" },
    { nombre: "ODS3_SUICIDIO_Y_CONSUMO", cat: "datos", tec: "Airflow, Kafka, Pandas, MySQL, Docker" },
    { nombre: "Recruitment-Analytics-Data-Warehouse", cat: "datos", tec: "Pandas, MySQL, modelado dimensional, SQL analítico" },
    { nombre: "Data-Quality-ETL-Pipeline", cat: "datos", tec: "Great Expectations, Pandas, EDA" },
    { nombre: "Real-Time-Happiness-Prediction-Pipeline", cat: "datos", tec: "Kafka, Scikit-learn, MySQL, Plotly" },
    { nombre: "ETL_Class", cat: "datos", tec: "Pandas, XML/JSON, sqlite3, pytest" },
    { nombre: "uao_tec", cat: "datos", tec: "SQL, CSV" },
    { nombre: "datalife", cat: "datos", tec: "Flask, SQLAlchemy, pytest, ETL" },
    { nombre: "Vehicle-Marketplace-Platform", cat: "datos", tec: "Microservicios, Docker Swarm, Apache Spark, Java" },
    { nombre: "ProyectoAlmacenamiento", cat: "datos", tec: "Java, REST, modelo entidad-relación" },
    { nombre: "DocTicMongoDB", cat: "datos", tec: "Java, MongoDB" },
    { nombre: "Statistical-Data-Analysis-with-Python", cat: "ia", tec: "NumPy, SciPy, Matplotlib, Seaborn" },
    { nombre: "Estadistica", cat: "ia", tec: "NumPy, Pandas, Matplotlib, simulación" },
    { nombre: "Proyecto-1", cat: "ia", tec: "SciPy, Seaborn, pruebas estadísticas" },
    { nombre: "Proyecto-3", cat: "ia", tec: "statsmodels, Scikit-learn, series de tiempo" },
    { nombre: "Logistics-Delivery-Prediction-Platform", cat: "ia", tec: "Scikit-learn, XGBoost, SHAP, FastAPI, Streamlit" },
    { nombre: "Tarea-Transformers", cat: "ia", tec: "TensorFlow, Hugging Face Transformers, datasets" },
    { nombre: "PENGWIN_PelvicFracSeg", cat: "ia", tec: "PyTorch, SimpleITK, scikit-image, Streamlit" },
    { nombre: "Taller_3_RPN_H-brido_Multi_Objeto", cat: "ia", tec: "PyTorch, torchvision, detección de objetos" },
    { nombre: "lluvia-valle-kan", cat: "ia", tec: "PyTorch (KAN), datos funcionales, R" },
    { nombre: "SistemaRAGMultimodal", cat: "ia", tec: "RAG, sentence-transformers, Qdrant, FastAPI, OpenAI" },
  ],
};
