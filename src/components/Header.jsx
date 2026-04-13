import { Link } from "react-router-dom"
import useAuth from "../hooks/useAuth"

const Header = () => {

    const { logOut } = useAuth()

    return (
        <header className="py-10 bg-indigo-600">
            <div className="container mx-auto flex flex-col lg:flex-row justify-between gap-3 lg:gap-0  items-center text-center"
            >
                <h1 className="font-bold text-2xl text-indigo-200">Administrador de Pacientes de {''}
                    <span className="text-white">
                        Veterinaria
                    </span>
                </h1>
                <nav className="flex flex-col items-center lg:flex-row gap-4 ">
                    <Link to="/admin" className="text-white text-sm font-bold uppercase">Pacientes</Link>
                    <Link to="/admin/perfil" className="text-white text-sm font-bold uppercase">Perfil</Link>
                    <button type="button" className="text-white text-sm font-bold uppercase" onClick={logOut}>
                        Cerrar sesión
                    </button>
                </nav>
            </div>
        </header>
    )
}

export default Header