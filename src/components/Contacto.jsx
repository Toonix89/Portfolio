import FadeIn from './FadeIn'
import { Mail, MapPin, CheckCircle2, PhoneIcon } from 'lucide-react'
import { useRef, useState } from 'react'

const TIEMPO_MINIMO_MS = 3000
const MAX_MENSAJE = 2000

export default function Contacto() {
  const [enviado, setEnviado] = useState(false)
  const [cargando, setCargando] = useState(false)
  const inicio = useRef(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const form = e.target
    const data = new FormData(form)

    if (data.get('_honey')) {
      return
    }

    const mensaje = data.get('message')
    if (mensaje.length > MAX_MENSAJE) {
      alert(`El mensaje no puede superar los ${MAX_MENSAJE} caracteres.`)
      return
    }

    if (inicio.current === null) {
      inicio.current = Date.now()
    }

    if (Date.now() - inicio.current < TIEMPO_MINIMO_MS) {
      alert("El mensaje se ha enviado demasiado rápido. Espera unos segundos e inténtalo de nuevo.")
      return
    }

    setCargando(true)

    try {
      const response = await fetch("https://formspree.io/f/xlgqodea", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setEnviado(true)
        form.reset()
        setTimeout(() => setEnviado(false), 5000)
      } else {
        alert("Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.")
      }
    } catch {
      alert("Error de red. Inténtalo más tarde.")
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-20 pb-24 px-6 md:px-0">
        <section className="space-y-6 pt-12">
            <FadeIn>
                <div className="inline-flex items-center gap-2 text-base font-bold tracking-wider text-blue-600 uppercase px-4 py-2">
                    <span>Contacto</span>
                </div>
            </FadeIn>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            <div className="lg:col-span-5 space-y-10">
                <FadeIn delay={200}>
                    <div className="space-y-8">
                        <h3 className="text-3xl font-bold text-gray-900 border-b border-gray-200 pb-4">
                            Información de contacto
                        </h3>

                        <div className="space-y-6">
                            <a 
                                href="mailto:pablocolominogranell@gmail.com"
                                className="flex items-center gap-5 p-5 hover: transition-colors group"
                                >
                                    <div className="w-14 h-14 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                        <Mail size={28} />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider block">Email</span>
                                        <span className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors break-all">
                                        pablocolominogranell@gmail.com
                                        </span>
                                    </div>
                            </a>

                            <div className="flex items-center gap-5 p-5">
                                <div className="w-14 h-14 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                <MapPin size={28} />
                                </div>
                                <div>
                                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider block">Ubicación</span>
                                    <span className="text-lg font-semibold text-gray-800">
                                    Valencia, España
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 p-5">
                                <div className="w-14 h-14 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                <PhoneIcon size={28} />
                                </div>
                                <div>
                                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider block">Teléfono</span>
                                    <span className="text-lg font-semibold text-gray-800">
                                    +34 637 623 002
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>

                <FadeIn delay={400}>
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-900 pb-4">
                            Redes sociales
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">

                            {/* LinkedIn */}
                            <a
                            href="https://www.linkedin.com/in/pablo-colomino-granell-895860329"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-2 p-4 text-gray-700 font-semibold text-base hover:text-blue-600 hover:transition-colors transition-all duration-300 ease-in-out"
                            >
                                <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                                </svg>
                                <span className="truncate">LinkedIn</span>
                            </a>

                            {/* GitHub */}
                            <a
                                href="https://github.com/Toonix89"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 p-4 text-gray-700 font-semibold text-base hover:text-blue-600 hover:transition-colors transition-all duration-300 ease-in-out"
                                >
                                <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24">
                                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                                </svg>
                                <span className="truncate">GitHub</span>
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/pablo.col_90/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 p-4 text-gray-700 font-semibold text-base hover:text-blue-600 hover: transition-colors transition-all duration-300 ease-in-out"
                                >
                                <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                                <span className="truncate">Instagram</span>
                            </a>
                        </div>
                    </div>
                </FadeIn>
            </div>

            <div className="lg:col-span-7">
                <FadeIn delay={300}>
                    <div className="bg-white border border-gray-200 p-8 md:p-10 shadow-xs space-y-8">
                        <h3 className="text-3xl font-bold text-gray-900">
                            Enviar un mensaje
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <input
                                type="text"
                                name="_honey"
                                tabIndex="-1"
                                autoComplete="off"
                                aria-hidden="true"
                                className="hidden"
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-base font-semibold text-gray-700 block">
                                        Nombre
                                    </label>
                                    <input
                                        type="text"
                                        name="nombre"
                                        required
                                        className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 text-gray-800 text-base focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                                        />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-base font-semibold text-gray-700 block">
                                        Correo electrónico
                                    </label>
                                    <input
                                        type="email"
                                        name="email"    
                                        required
                                        className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 text-gray-800 text-base focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                                        />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-base font-semibold text-gray-700 block">
                                    Asunto
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 text-gray-800 text-base focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                                    />
                            </div>

                            <div className="space-y-3">
                                <label className="text-base font-semibold text-gray-700 block">
                                    Mensaje
                                </label>
                                <textarea
                                    rows="6"
                                    name="message"
                                    required
                                    maxLength={2000}
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 text-gray-800 text-base focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                                    />
                            </div>

                            <button
                                type="submit"
                                disabled={cargando}
                                className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 text-base transition-all shadow-sm hover:shadow cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                                {enviado ? (
                                    <>
                                    <CheckCircle2 size={22} />
                                    <span>Mensaje enviado</span>
                                    </>
                                ) : (
                                    <>
                                    <span>{cargando ? "Enviando..." : "Enviar mensaje"}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </FadeIn>
            </div>

        </div>

    </div>
  )
}