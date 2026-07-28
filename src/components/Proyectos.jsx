import FadeIn from './FadeIn'
import { ExternalLink, Code2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { proyectosData } from '../data/proyectosData'

export default function Proyectos() {
  const listaProyectos = [
    {
      id: 'sign-language-recognition',
      titulo: 'Sign-Language-Recognition-LSE',
      descripcion: 'Sistema de reconocimiento de Lengua de Signos Española (LSE) basado en visión por computador y modelos de aprendizaje profundo.',
      githubUrl: 'https://github.com/Toonix89/Sign-Language-Recognition-LSE-.git',
      imagen: '/proyectos/lse.png'
    },
    {
      id: 'react-web-ai-predictor', 
      titulo: 'React_Web-AI_Predictor',
      descripcion: 'Plataforma predictiva del éxito comercial para videojuegos indie basada en modelos de aprendizaje profundo y explicabilidad.',
      githubUrl: 'https://github.com/Toonix89/React_Web-AI_Predictor.git',
      imagen: '/proyectos/react_web_ai_predictor.png'
    },
    {
      id: 'ai-videogame-success-predictor',
      titulo: 'AI-VideogameSuccessPredictor',
      descripcion: 'Herramienta de análisis de datos e IA orientada a predecir el éxito comercial de un videojuego indie basado en sus métricas.',
      githubUrl: 'https://github.com/Toonix89/AI-VideogameSuccessPredictor.git',
      imagen: '/proyectos/ai_videogame_success_predictor.png'
    },
    {
      id: 'ai-emotion-classifier',
      titulo: 'AI-Emotion-Classifier',
      descripcion: 'Clasificador de emociones humanas a través del procesamiento de lenguaje natural mediante visión artificial.',
      githubUrl: 'https://github.com/Toonix89/AI-Emotion-Classifier.git',
      imagen: '/proyectos/ai_emotion_classifier.gif',
      fit: 'contain'
    },
    {
      id: 'digital-content-protection-system',
      titulo: 'Digital-Content-Protection-System',
      descripcion: 'Sistema de gestión de derechos digitales (DRM) distribuido para la protección, licencias y descifrado seguro de contenidos multimedia.',
      githubUrl: 'https://github.com/Toonix89/Digital-Content-Protection-System.git',
      imagen: '/proyectos/digital_content_protection_system.png'
    },
    {
      id: 'promu',
      titulo: 'Promu',
      descripcion: 'Proyecto Multidisciplinar que combina diferentes conocimientos impartidos durante el primer curso de GTDM.',
      githubUrl: 'https://github.com/Toonix89/Promu.git',
      imagen: '/proyectos/promu.png'
    },
  ]

    return (
      <div className="max-w-7xl mx-auto space-y-20 pb-24 px-6 md:px-0">
        <section className="space-y-6 pt-12">
          <FadeIn>
            <div className="inline-flex items-center gap-2 text-base font-bold tracking-wider text-blue-600 uppercase px-4 py-2">
              <span>Proyectos</span>
            </div>
          </FadeIn>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {listaProyectos.map((proyecto, index) => (
            <FadeIn key={proyecto.id} delay={index * 100}>
              <Link to={`/proyectos/${proyecto.id}`} className="group cursor-pointer block">

                <div className="relative aspect-16/9 w-full bg-gray-100 border border-gray-200 overflow-hidden shadow-xs transition-all duration-300 group-hover:border-blue-500 group-hover:shadow-md">

                  {/* Imagen del proyecto */}
                  {proyecto.imagen ? (
                    <img
                      src={proyecto.imagen}
                      alt={`Vista previa de ${proyecto.titulo}`}
                      className={`w-full h-full object-center group-hover:scale-105 transition-transform duration-500 ${
                        proyecto.fit === 'contain' 
                          ? 'object-contain p-2' 
                          : 'object-cover'
                      }`}
                    />
                  ) : (
                    /* Fondo por defecto si no hay imagen */
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-gray-400 group-hover:text-blue-500 transition-colors">
                      <Code2 size={48} strokeWidth={1.5} />
                      <span className="text-xs font-semibold uppercase tracking-widest mt-2">
                        Vista previa
                      </span>
                    </div>
                  )}

                    {/* Información del proyecto */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/90 via-white/60 to-transparent backdrop-blur-md p-6 pt-24 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out flex flex-col justify-end">
                        <div className="space-y-4">
                            <p className="text-base text-gray-800 leading-relaxed font-medium">
                            {proyecto.descripcion}
                            </p>

                            <div className="inline-flex items-center gap-2 text-base font-bold text-blue-600 hover:text-blue-700 transition-colors">
                            <span>Leer más</span>
                            <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Título */}
                <div className="mt-4 flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {proyecto.titulo}
                    </h3>
                    
                    <div className="flex items-center gap-3 text-gray-400 group-hover:text-gray-700 transition-colors shrink-0">
                        <a
                            href={proyecto.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver código de ${proyecto.titulo} en GitHub`}
                            className="p-1 hover:text-blue-600 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <svg className="w-5 h-5 fill-current hover:text-blue-600 transition-colors" viewBox="0 0 24 24">
                                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                            </svg>
                        </a>
                    </div>
                </div>
              </Link>              
            </FadeIn>
          ))}
        </div>
      </div>
    )

}