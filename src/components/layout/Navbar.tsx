import logo from "@/assets/logo.webp";
import Navlink from "@/components/UI/Navlink";

const Navbar = () => {
    return (
        <header className="flex justify-between min-w-5xl max-w-6xl mx-auto items-center relative">
            <img src={logo} alt="Logo de la policía nacional. Edición 200 años" />

            <nav className="flex w-1/2 justify-between font-sans">
                <Navlink title="Inicio" to="/" />
                <Navlink title="DNIe" to="/" />
                <Navlink title="Trámites" to="/" />
                <Navlink title="Certificados" to="/" />
                <Navlink title="Soporte" to="/" />

            </nav>
        </header >
    );
};

export default Navbar;

/*

Inicio
(sin submenú)

DNIe

    ¿Qué es?

    Ventajas y usos

    Preguntas frecuentes

Trámites

    Obtener por primera vez

    Renovar DNIe

    Cita previa

    Documentación y tasas

Certificados

    Activar o renovar certificados

    Cambiar PIN

    Bloqueo y recuperación

Soporte

    Descargar software y drivers

    Lectores compatibles / NFC

    Localizar puntos de atención

    Contacto
*/
