import { useEffect, useRef, useState } from 'react'

export default function FadeIn({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false)
  const domRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setIsVisible(true)
            }
        })
    })

    const {current} = domRef
    if (current) {
        observer.observe(current)
    
    return () => observer.unobserve(current)
    }
  }, [])

    return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  )
}