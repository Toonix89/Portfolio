export const proyectosData = [
  {
    id: 'sign-language-recognition',
    titulo: 'Sign-Language-Recognition-LSE',
    subtitulo: 'Reconocimiento de Lengua de Signos Española',
    descripcionCorta: 'Sistema de reconocimiento de Lengua de Signos Española (LSE) basado en visión por computador y modelos de aprendizaje profundo.',
    descripcionLarga: [
      "**Sign-Link** es un proyecto de ingeniería multimedia que permite **traducir la Lengua de Signos Española (LSE) a voz y texto en tiempo real** durante una simulación de videollamada. Mediante el uso de una cámara web, la plataforma procesa los gestos de la persona usuaria y los convierte en **oraciones naturales sintetizadas en audio**, al tiempo que transcribe la voz del interlocutor en subtítulos en pantalla. El sistema busca **eliminar las barreras de comunicación** entre personas sordas y oyentes en entornos digitales, ofreciendo una experiencia **fluida, accesible e inclusiva** sin depender de hardware especializado.",
      "A nivel técnico, la aplicación combina un frontend en **React** y **Tailwind CSS** con un backend en **Python** y **Flask**, comunicados de forma síncrona mediante **WebSockets**. La arquitectura de inteligencia artificial utiliza **MediaPipe** para la detección y seguimiento vectorial de los puntos clave de las manos, una red neuronal **BiLSTM en TensorFlow** para la clasificación de los gestos en glosas y el modelo **Llama 3.2 mediante Ollama** para traducir esa secuencia de signos a frases coherentes en español. La solución se completa integrando la API de **Google Cloud Text-to-Speech** para la generación de voz sintética y la **Web Speech API** para el subtitulado del habla entrante."
    ],
    tecnologias: ['Python','React', 'OpenCV', 'TensorFlow', 'Flask', 'WebSockets', 'FastAPI'],
    githubUrl: 'https://github.com/Toonix89/Sign-Language-Recognition-LSE-.git',
    imagen: '/proyectos/lse.png'
  },
  {
    id: 'react-web-ai-predictor',
    titulo: 'React_Web-AI_Predictor',
    subtitulo: 'Predicciones en tiempo real con IA',
    descripcionCorta: 'Plataforma predictiva de viabilidad comercial para videojuegos indie en Steam basada en modelos de aprendizaje profundo y explicabilidad con SHAP.',
    descripcionLarga: [
    "**Steam Predictor (IndieScope)** es una herramienta web interactiva diseñada para evaluar la **viabilidad comercial de proyectos de videojuegos indie** antes de su lanzamiento en Steam. A través de un formulario dinámico, la plataforma analiza parámetros clave del desarrollo (precio, géneros, etiquetas, plataformas, localización e hitos de contenido) y los procesa mediante un **modelo de inteligencia artificial entrenado con miles de títulos reales**. El sistema ofrece un **veredicto multiclase en tiempo real** (Fracaso, Moderado o Alto éxito), muestra la probabilidad de éxito comercial del título y desglosa mediante técnicas de explicabilidad cuáles son los **factores específicos que potencian o penalizan su impacto comercial**, permitiendo a desarrolladores e inversores tomar decisiones estratégicas fundamentadas.",
    "A nivel técnico, la arquitectura se estructura en un modelo de microservicios dividido en tres capas principales: un frontend ágil desarrollado en **React** que gestiona la experiencia de usuario y los formularios; un servidor intermedio en **Node.js con Express** que valida las solicitudes con **Zod** y gestiona el historial en **MongoDB Atlas**; y un microservicio de Inteligencia Artificial en **Python con FastAPI**. Este último mantiene cargado en memoria un pipeline de **LightGBM** para calcular las probabilidades de predicción y utiliza la librería **SHAP** para generar en tiempo real las atribuciones de características (top features) que explican el veredicto del modelo."
    ],
    tecnologias: ['Python', 'React', 'Node.js', 'Express', 'FastAPI', 'LightGBM', 'SHAP', 'MongoDB', 'Zod'],
    githubUrl: 'https://github.com/Toonix89/React_Web-AI_Predictor.git',
    imagen: '/proyectos/react_web_ai_predictor.png'
  },
  {
    id: 'ai-videogame-success-predictor',
    titulo: 'AI-VideogameSuccessPredictor',
    subtitulo: 'Predicción del éxito comercial de videojuegos',
    descripcionCorta: 'Pipeline de Machine Learning para predecir el éxito comercial de videojuegos indie en Steam utilizando únicamente señales previas al lanzamiento.',
    descripcionLarga: [
    "**AI Videogame Success Predictor** es un pipeline de inteligencia artificial y ciencia de datos diseñado para evaluar la **viabilidad comercial de videojuegos indie en Steam antes de su lanzamiento**. A partir de un dataset de más de 90.000 juegos reales filtrado a **13.105 títulos independientes**, el sistema analiza 60 variables que un desarrollador conoce en fase de diseño (precio, etiquetas, géneros, capturas, soporte de plataformas e índice de localización por mercado) y determina el potencial comercial del proyecto en **modo binario** (Fracaso vs Éxito) o **multiclase** (Fracaso, Moderado o Alto Éxito).",
    "A nivel técnico, la metodología garantiza **cero filtración de datos** (*no data leakage*), calculando la métrica de éxito a partir de datos posteriores al lanzamiento (ventas estimadas, pico de jugadores simultáneos y valoraciones) que se excluyen durante la predicción. El sistema implementa y compara cuatro modelos de Machine Learning (**Random Forest, XGBoost, Regresión Logística y LightGBM**) validados mediante **5-fold cross-validation**, donde LightGBM destaca como el modelo de producción con mayor estabilidad y un AUC-ROC de 0,732. El proyecto se completa con una herramienta de línea de comandos (CLI) interactiva y basada en archivos JSON para ejecutar inferencias locales."
    ],
    tecnologias: ['Python', 'LightGBM', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Joblib', 'Parquet'],
    githubUrl: 'https://github.com/Toonix89/AI-VideogameSuccessPredictor.git',
    imagen: '/proyectos/ai_videogame_success_predictor.png'
  },
  {
    id: 'ai-emotion-classifier',
    titulo: 'AI-Emotion-Classifier',
    subtitulo: 'Clasificación de emociones humanas',
    descripcionCorta: 'Sistema de reconocimiento de emociones en la voz (SER) mediante procesamiento de señales de audio y aprendizaje automático.',
    descripcionLarga: [
    "**AI Emotion Classifier** es un proyecto de aprendizaje automático enfocado en la **clasificación de emociones humanas a partir de grabaciones de voz**. A través del análisis de señales de audio, la plataforma examina patrones acústicos clave (tono, intensidad, frecuencia y ritmo) para identificar estados emocionales como alegría, tristeza, enfado, miedo, asco y neutralidad. Utilizando una submuestra del dataset **CREMA-D** (compuesto por miles de grabaciones de actores con diversos niveles de intensidad emocional), el sistema evalúa la viabilidad del procesamiento del habla para la detección afectiva.",
    "A nivel técnico, el proyecto implementa un pipeline completo de análisis de audio y Machine Learning desarrollado en un notebook interactivo de **Jupyter**. La arquitectura abarca desde el preprocesamiento y la extracción de características acústicas mediante **MFCCs** (coeficientes cepstrales en las frecuencias de Mel), hasta la reducción de dimensionalidad con **PCA** y el entrenamiento de modelos como **Random Forest**. El flujo se completa con la normalización de datos, la generación de matrices de confusión y la visualización del rendimiento del modelo para la inferencia de emociones."
    ],
    tecnologias: ['Python', 'Jupyter', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    githubUrl: 'https://github.com/Toonix89/AI-Emotion-Classifier.git',
    imagen: '/proyectos/ai_emotion_classifier.gif',
    fit: 'contain'
  },
  {
    id: 'digital-content-protection-system',
    titulo: 'Digital-Content-Protection-System',
    subtitulo: 'Plataforma de protección de contenido digital',
    descripcionCorta: 'Sistema de gestión de derechos digitales (DRM) distribuido para la protección, licencias y descifrado seguro de contenidos multimedia.',
    descripcionLarga: [
    "**Digital Content Protection System** es una arquitectura orientada a la **protección de la propiedad intelectual y gestión de derechos digitales (DRM)** inspirada en estándares comerciales como Google Widevine. El sistema simula un flujo completo de distribución multimedia donde un **servidor de contenidos**, un **servidor de licencias**, un módulo **CDM (Content Decryption Module)** y una **aplicación de usuario (UA)** cooperan para garantizar un acceso controlado a imágenes y vídeos. La plataforma implementa un mecanismo de **marcado de agua visible dinámico** para rastrear la identidad del cliente que solicita el contenido y mitigar la redistribución no autorizada.",
    "A nivel técnico, la solución está construida en **Python** utilizando sockets TCP distribuidos y la librería **cryptography** para asegurar las transmisiones mediante esquemas criptográficos híbridos. La comunicación entre clientes y servidores se canaliza a través de un intercambio seguro de claves empleando cifrado asimétrico **RSA-2048**, mientras que la carga multimedia y las credenciales se encriptan con **AES-128 en modo CBC** con relleno PKCS7. El módulo CDM se encarga de generar **firmas digitales** para la autenticación de solicitudes, almacenar claves en JSONs cifrados y ejecutar el descifrado del contenido en un entorno seguro antes de devolver la representación reconstruida (vía **Base64**) a la aplicación cliente."
    ],
    tecnologias: ['Python', 'Sockets', 'AES (CBC)', 'RSA', 'Cryptography', 'Pillow (PIL)', 'JSON'],
    githubUrl: 'https://github.com/Toonix89/Digital-Content-Protection-System.git',
    imagen: '/proyectos/digital_content_protection_system.png'
  },
  {
    id: 'promu',
    titulo: 'Promu',
    subtitulo: 'Proyecto Multidisciplinar de Tecnología Digital y Multimedia',
    descripcionCorta: 'Aplicación IoT y de análisis físico con GUI en Python que mide métricas de salto vertical mediante acelerómetros de Smartphone y sincronización con un servidor competitivo.',
    descripcionLarga: [
    "**Proyecto Multidisciplinar GTDM (Promu)** es una aplicación desarrollada como parte de la metodología de aprendizaje basado en proyectos (ABP) para integrar conocimientos de Física, Arquitectura de Redes, Matemáticas y Programación. El sistema transforma un Smartphone en un dispositivo de medición deportiva capaz de **capturar la fuerza, potencia y altura alcanzada en un salto vertical** a través de su acelerómetro interno. La plataforma procesa los datos físicos recogidos y ofrece una experiencia al **enviar los resultados a un servidor centralizado**, donde se almacenan y comparan con las marcas de otros usuarios.",
    "A nivel técnico, la solución está desarrollada en **Python** e implementa métodos matemáticos de procesamiento numérico y tratamiento de ficheros para limpiar las señales del sensor y calcular la cinemática del salto con precisión. La arquitectura cuenta con una interfaz gráfica de usuario (GUI) intuitiva construida mediante la librería **Guizero** y utiliza **sockets/módulos de red TCP** para la comunicación síncrona con el servidor remoto, gestionando la transmisión de datos físicos y el registro en la tabla de clasificaciones."
    ],
    tecnologias: ['Python', 'Guizero', 'NumPy', 'Matplotlib', 'Sockets'],
    githubUrl: 'https://github.com/Toonix89/Promu.git',
    imagen: '/proyectos/promu.png'
  }
];