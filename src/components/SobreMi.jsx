import FadeIn from './FadeIn'
import { Code2, FileText, CpuIcon, MonitorPlayIcon, Bot, Code, Terminal, Layout, Server, Database } from 'lucide-react'
import miFoto from '../assets/fotopfp.png'

export default function SobreMi() {
  //Stack Tecnológico
  const categoriasStack = [
    {
      titulo: 'Lenguajes',
      icono: Terminal,
      colorIcono: 'text-amber-600',
      colorBadge: 'bg-amber-50 text-amber-700 border-amber-200',
      colorBorderHover: 'hover:border-amber-400 hover:bg-amber-500/5 hover:shadow-amber-50',
      tecnologias: ['JavaScript', 'Python', 'C++', 'HTML5', 'CSS3', 'Java']
    },
    {
      titulo: 'Frontend & Maquetación',
      icono: Code,
      colorIcono: 'text-blue-600',
      colorBadge: 'bg-blue-50 text-blue-700 border-blue-200',
      colorBorderHover: 'hover:border-blue-400 hover:bg-blue-500/5 hover:shadow-blue-50',
      tecnologias: ['React', 'Tailwind CSS', 'Vite', 'Angular']
    },
    {
      titulo: 'UI/UX & Prototipado',
      icono: Layout,
      colorIcono: 'text-pink-600',
      colorBadge: 'bg-pink-50 text-pink-700 border-pink-200',
      colorBorderHover: 'hover:border-pink-400 hover:bg-pink-500/5 hover:shadow-pink-50',
      tecnologias: ['Figma', 'Diseño de Interfaces', 'Accesibilidad Web']
    },
    {
      titulo: 'Backend & APIs',
      icono: Server,
      colorIcono: 'text-indigo-600',
      colorBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      colorBorderHover: 'hover:border-indigo-400 hover:bg-indigo-500/5 hover:shadow-indigo-50',
      tecnologias: ['Node.js', 'Express', 'Flask', 'REST APIs', 'WebSockets']
    },
    {
      titulo: 'IA & Análisis de Datos',
      icono: Bot,
      colorIcono: 'text-emerald-600',
      colorBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      colorBorderHover: 'hover:border-emerald-400 hover:bg-emerald-500/5 hover:shadow-emerald-50',
      tecnologias: ['TensorFlow', 'OpenCV', 'NumPy', 'Pandas']
    },
    {
      titulo: 'Bases de Datos, Cloud & Herramientas',
      icono: Database,
      colorIcono: 'text-purple-600',
      colorBadge: 'bg-purple-50 text-purple-700 border-purple-200',
      colorBorderHover: 'hover:border-purple-400 hover:bg-purple-500/5 hover:shadow-purple-50',
      tecnologias: ['MySQL / SQL', 'MongoDB', 'AWS', 'Git', 'GitHub']
    }
  ]


  return (
    <div className="max-w-6xl mx-auto space-y-20 pb-16 px-4 md:px-0">

        {/* Sección de presentación */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center pt-8">

            {/* Imagen de perfil */}
            <div className="md:col-span-5 lg:col-span-4 flex justify-center md:-translate-x-6">
              <FadeIn>
                <div className="flex flex-col items-center text-center">
      
                  <div className="w-48 h-48 rounded-full bg-blue-50 border-4 border-blue-100 overflow-hidden mb-5 flex items-center justify-center">
                    <img 
                      src={miFoto} 
                      alt="Foto de perfil de Pablo" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                  Pablo Colomino Granell
                </h2>
                <p className="text-lg md:text-xl text-blue-600 font-semibold mt-2">
                  Tecnología Digital y Multimedia
                </p>

              </div>
            </FadeIn>
          </div>

          {/* Texto de inicio */}
          <div className="md:col-span-7 lg:col-span-8 space-y-8">
            <FadeIn delay={200}>
              <div className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-blue-600 uppercase px-3.5 py-1.5">
                <span>Sobre mí</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mt-3">
                Transformando ideas en <span className="text-blue-600">experiencias digitales</span>
              </h1>
            </FadeIn>

            <FadeIn delay={400}>
            <p className="text-lg text-gray-600 leading-relaxed">
              Graduado en <strong className="text-gray-900 font-semibold">Tecnología Digital y Multimedia</strong> por la Universidad Politécnica de Valencia. Combino el desarrollo <strong className="text-gray-900 font-semibold">back-end</strong> con la <strong className="text-gray-900 font-semibold">creación de interfaces</strong>, utilizando diversos lenguajes de programación y <strong className="text-gray-900 font-semibold">visión artificial</strong> para resolver retos complejos.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mt-3">
              Cuento con experiencia en el desarrollo de prototipos tecnológicos y busco integrar soluciones en productos digitales que aporten un valor diferencial.
            </p>
          </FadeIn>

          <FadeIn delay={600}>
              <div className="flex gap-4 pt-3">
                <a 
                  href={`${import.meta.env.BASE_URL}cv-pablo-colomino.pdf`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-semibold text-base px-6 py-3.5 transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  <FileText size={22} />
                  <span>Ver Currículum</span>
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Sección de Especialidades */}
        <section className="space-y-8">
        <FadeIn>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 border-b border-gray-200 pb-4">
            Especialidades
          </h3>
          
        </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={100}>
              <div className="w-12 h-12 text-blue-600 rounded-xl flex items-center justify-center mb-5">
                <CpuIcon size={26} />
              </div>
              <h4 className="font-bold text-gray-900 text-xl mb-2">IA & Visión Artificial</h4>
              <p className="text-base text-gray-600 leading-relaxed">Integración de algoritmos de Inteligencia Artificial y Visión por Computador.</p>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="w-12 h-12 text-blue-600 rounded-xl flex items-center justify-center mb-5">
                <Code2 size={26} />
              </div>
              <h4 className="font-bold text-gray-900 text-xl mb-2">Desarrollo Web & Back-end </h4>
              <p className="text-base text-gray-600 leading-relaxed">Creación de aplicaciones web completas, desde la interfaz visual hasta el servidor y la base de datos, adaptadas a cualquier dispositivo.</p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="w-12 h-12 text-blue-600 rounded-xl flex items-center justify-center mb-5">
                <MonitorPlayIcon size={26} />
              </div>
              <h4 className="font-bold text-gray-900 text-xl mb-2">Desarrollo Multimedia</h4>
              <p className="text-base text-gray-600 leading-relaxed">Programación de aplicaciones interactivas e integración de contenido audiovisual aplicando técnicas de computación.</p>
            </FadeIn>
          </div>
        </section>

        {/* Sección de Stack Tecnológico */}
        <section className="space-y-10">
      <FadeIn>
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 border-b border-gray-200 pb-4">
            Stack Tecnológico
          </h3>
          <p className="text-base text-gray-500 mt-2">
            Tecnologías y herramientas trabajadas a lo largo de mi formación.
          </p>
        </div>
      </FadeIn>

      <div className="space-y-8">
        {categoriasStack.map((cat, idxCat) => {
          const IconoComponente = cat.icono

          return (
            <FadeIn key={cat.titulo} delay={idxCat * 100}>
              <div className="space-y-4">
                {/* Encabezado */}
                <div className="flex items-center gap-2.5">
                  <IconoComponente size={22} className={cat.colorIcono} />
                    <span className={`text-base font-bold ${cat.colorIcono}`}>
                      {cat.titulo}
                    </span>
                </div>

                {/* Grid de Tecnologías */}
                <div className="flex flex-wrap gap-3">
                  {cat.tecnologias.map((tec) => (
                    <span
                      key={tec}
                      className={`px-4 py-2 bg-white border border-gray-200 text-sm font-medium text-gray-800 transition-all duration-200 ${cat.colorBorderHover} hover:-translate-y-0.5 cursor-default shadow-xs`}
                    >
                      {tec}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </section>
      </div>

  )

}