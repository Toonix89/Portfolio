import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Code2 } from 'lucide-react'
import FadeIn from './FadeIn'
import { proyectosData } from '../data/proyectosData'

export default function ProyectoDetalle() {
  const { id } = useParams()
  const proyecto = proyectosData.find((p) => p.id === id) 

  // Si el proyecto no existe
  if (!proyecto) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-6 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Proyecto no encontrado</h2>
        <Link to="/proyectos" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline">
          <ArrowLeft size={18} /> Volver a proyectos
        </Link>
      </div>
    )
  }

  // Gestionar "**" como texto en negrita
  const renderTextoConNegrita = (texto) => {
  if (typeof texto !== 'string') return texto
  
  const partes = texto.split(/(\*\*.*?\*\*)/g)
  return partes.map((parte, index) => {
    if (parte.startsWith('**') && parte.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-gray-900">
          {parte.slice(2, -2)}
        </strong>
      )
    }
    return parte
  })
}

  return(
    <div className="max-w-5xl mx-auto space-y-10 pb-24 px-6 md:px-0 pt-8">
        <FadeIn>
            {/*Boton de volver*/}
            <Link 
                to="/proyectos"
                className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors mb-6"
            >
                <ArrowLeft size={18} />
                Volver a Proyectos
            </Link>

            {/*Titulo y enlace a GitHub*/}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900">
                        {proyecto.titulo}
                    </h1>
                    {proyecto.subtitulo && (
                    <p className="text-lg text-blue-600 font-semibold mt-1">
                        {proyecto.subtitulo}
                    </p>
                    )}
                </div>

                <a
                    href={proyecto.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white font-semibold text-sm hover:bg-blue-600 transition-colors shrink-0"
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                    </svg>
                    <span>Ver Repositorio</span>
                </a>
            </div>
        </FadeIn>

        {/*Imagen principal*/}
        <FadeIn delay={100}>
            <div className="relative aspect-16/9 w-full bg-gray-100 border border-gray-200 overflow-hidden shadow-xs">
                {proyecto.imagen ? (
                    <img
                        src={`${import.meta.env.BASE_URL}${proyecto.imagen.replace(/^\//, '')}`}
                        alt={`Imagen de ${proyecto.titulo}`}
                        className={`w-full h-full object-center ${
                            proyecto.fit === 'contain' 
                                ? 'object-contain p-4' 
                                : 'object-cover'
                        }`}
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-gray-400">
                        <Code2 size={64} strokeWidth={1.5} />
                        <span className="text-sm font-semibold uppercase tracking-widest mt-3">
                            Vista previa del proyecto
                        </span>
                    </div>
                )}
            </div>
        </FadeIn>

        {/*Stack tecnológico del proyecto*/}
        <FadeIn delay={200}>
            <div className="space-y-3">
                <h2 className="text-l font-bold text-gray-900">
                    Stack Tecnológico:
                </h2>
                <div className="flex flex-wrap gap-2.5">
                {proyecto.tecnologias.map((tech) => (
                    <span
                        key={tech}
                        className="text-sm font-semibold bg-blue-50 text-blue-700 px-3.5 py-1.5 border border-blue-200 rounded-none shadow-2xs"
                    >
                        {tech}
                    </span>
                    ))}
                </div>
            </div>
        </FadeIn>

        {/*Descripcion*/}
        <FadeIn delay={300}>
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900">
            Descripción del proyecto
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            {Array.isArray(proyecto.descripcionLarga) ? (
                proyecto.descripcionLarga.map((parrafo, index) => (
                <p key={index}>{renderTextoConNegrita(parrafo)}</p>
                ))
            ) : (
                <p>{renderTextoConNegrita(proyecto.descripcionLarga)}</p>
            )}
          </div>
        </div>
      </FadeIn>

    </div>
  )
}