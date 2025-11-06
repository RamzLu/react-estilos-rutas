import { useState } from "react";
import { HiHome, HiUser, HiViewColumns, HiEnvelope } from "react-icons/hi2";
export const Navbar = () => {
  // Opcional: Estado para saber qué link está activo
  const [active, setActive] = useState("Inicio");

  const links = ["Inicio", "Acerca", "Proyectos", "Contacto"];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      {/* Este es el contenedor que crea el efecto "liquid glass"
       */}
      <div
        className="
        flex items-center justify-center gap-1
        px-4 py-3
        bg-white/5  /* Fondo blanco con 5% de opacidad */
        border border-white/10 /* Borde blanco sutil con 10% de opacidad */
        rounded-full /* Esta es la clase clave para el efecto ovalado/píldora */
        shadow-lg /* Una sombra suave para dar profundidad */
        backdrop-blur-lg /* El efecto de desenfoque del fondo */
      "
      >
        {/* Mapeo de los links de navegación */}
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setActive(link)}
            className={`
              px-4 py-1.5
              text-sm font-medium
              rounded-full
              transition-colors duration-300
              ${
                active === link
                  ? "bg-white text-gray-900" // Estilo del link activo
                  : "text-white/80 hover:text-white" // Estilo de links inactivos
              }
            `}
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  );
};
