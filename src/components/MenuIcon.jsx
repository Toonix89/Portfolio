export default function MenuIcon({ isOpen }) {
  return (
    <div className="w-7 h-7 flex flex-col justify-center items-center gap-1.5 cursor-pointer">
      {/* Barra Superior */}
      <span
        className={`h-0.5 w-6 bg-blue-600 rounded-full transition-all duration-300 ease-in-out ${
          isOpen ? 'rotate-45 translate-y-2' : ''
        }`}
      />

      {/* Barra Central */}
      <span
        className={`h-0.5 w-6 bg-blue-600 rounded-full transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-0 scale-0' : 'opacity-100'
        }`}
      />

      {/* Barra Inferior */}
      <span
        className={`h-0.5 w-6 bg-blue-600 rounded-full transition-all duration-300 ease-in-out ${
          isOpen ? '-rotate-45 -translate-y-2' : ''
        }`}
      />
    </div>
  )
}