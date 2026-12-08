import { useState, useEffect, useRef } from 'react'
import { Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom'
import { User, FileText, Mail } from 'lucide-react'
import MenuIcon from './components/MenuIcon'
import SobreMi from './components/SobreMi'
import Contacto from './components/Contacto'
import Proyectos from './components/Proyectos'
import ProyectoDetalle from './components/ProyectoDetalle'

function App() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const location = useLocation()
  const mainRef = useRef(null)

  // Reinicio scroll al cambiar ruta
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0)
    }
  }, [location.pathname])

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800 font-sans overflow-hidden">

      {/* Barra Lateral (Sidebar) */}
      <aside className={`bg-white border-r border-gray-200 flex flex-col items-center py-6 justify-between select-none transition-all duration-300 ease-in-out ${
          menuAbierto ? 'w-24 md:w-24' : 'w-16 md:w-16'
        }`}>

        {/* Boton icono menu */}
        <button 
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="hover:bg-blue-50 p-2 rounded-lg transition-colors cursor-pointer"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        >
          <MenuIcon isOpen={menuAbierto} />
        </button>

        {/* Opciones de navegación */}
        <nav className={`flex flex-col w-full transition-all duration-300 ease-in-out ${
          menuAbierto ? 'gap-8' : 'gap-3'
        }`}>

          {/* Botón "Sobre mí" */}
          <NavLink
            to="/sobre-mi"
            className={({ isActive }) =>
              `flex flex-col items-center py-3 transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'text-blue-600 font-semibold border-r-4 border-blue-600 bg-blue-50/50'
                  : 'text-gray-500 hover:text-blue-500'
              }`
            }
          >
            <User size={24} className="transition-transform duration-300" />
            <div className={`grid transition-all duration-300 ease-in-out ${
              menuAbierto ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}>
              <span className="text-xs md:text-sm whitespace-nowrap overflow-hidden">
                Sobre mí
              </span>
            </div>
          </NavLink>

          {/* Botón "Proyectos" */}
          <NavLink
            to="/proyectos"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'text-blue-600 font-semibold border-r-4 border-blue-600 bg-blue-50/50'
                  : 'text-gray-500 hover:text-blue-500'
              }`
            }
          >
            <FileText size={24} className="transition-transform duration-300" />
            <div className={`grid transition-all duration-300 ease-in-out ${
              menuAbierto ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}>
              <span className="text-xs md:text-sm whitespace-nowrap overflow-hidden">
                Proyectos
              </span>
            </div>
          </NavLink>

          {/* Botón "Contacto" */}
          <NavLink
            to="/contacto"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'text-blue-600 font-semibold border-r-4 border-blue-600 bg-blue-50/50'
                  : 'text-gray-500 hover:text-blue-500'
              }`
            }
          >
            <Mail size={24} className="transition-transform duration-300" />
            
            <div className={`grid transition-all duration-300 ease-in-out ${
              menuAbierto ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}>
              <span className="text-xs md:text-sm whitespace-nowrap overflow-hidden">
                Contacto
              </span>
            </div>
          </NavLink>
        </nav>

        {/* Situar secciones en el centro */}
        <div className="h-7" />

      </aside>

      {/* Contenido principal vinculado a la referencia mainRef */}
      <main ref={mainRef} className="flex-1 p-6 md:p-12 overflow-y-auto scroll-smooth">
        <Routes>
          <Route path="/" element={<Navigate to="/sobre-mi" replace />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/proyectos/:id" element={<ProyectoDetalle />} />
          <Route path="*" element={<Navigate to="/sobre-mi" replace />} />
        </Routes>
      </main>

    </div>
  )
}

export default App