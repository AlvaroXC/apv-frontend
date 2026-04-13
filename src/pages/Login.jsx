import { Link, useNavigate } from "react-router-dom"
import { useState } from 'react'
import axiosClient from "../config/axios"
import { Alert } from "../components/Alert"
import useAuth from "../hooks/useAuth"


export const Login = () => {

    const [email, setEmail] = useState(''); 
    const [password , setPassword] = useState('')
    const [alert, setAlert] = useState({})

    const {setAuth} = useAuth()

    const navigate = useNavigate();

    const handleSubmit = async(e) => {
        e.preventDefault()

        if([email, password].includes('')){
            setAlert({
                msg: 'Todos los campos son obligatorios', 
                type: 'error'
            })
            return
        }

        try {

            const { data } = await axiosClient.post('vets/auth', {email, password})
            localStorage.setItem('token', data.token)
            setAuth(data)
            navigate('/admin')
            
        } catch (error) {
            setAlert({msg: error.response.data.message, type: 'error'})
        }

    }

    const { msg } = alert; 

    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">Inicia Sesión y Administra tus 
                    <span className="text-black"> Pacientes</span>
                </h1>
            </div>
            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">

                {msg && <Alert alert={alert} setAlert={setAlert}/>}

                <form action="" onSubmit={handleSubmit}>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Correo electronico</label>
                        <input type="email" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Correo de registro" value={email} onChange={ e => setEmail(e.target.value)} />
                    </div>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Contraseña</label>
                        <input type="password" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu contraseña" value={password} onChange={ e => setPassword(e.target.value)} />
                    </div>
                    <input type="submit" value="Iniciar sesión" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto" />
                </form>
                <nav className="mt-10 lg:flex lg:justify-between">
                    <Link
                        className="block text-center my-5 text-gray-500"
                        to="/registrar">¿No tienes cuenta? Registrate
                    </Link>

                    <Link 
                        className="block text-center my-5 text-gray-500"
                        to="/olvide-password">Olvide mi constraseña
                    </Link>
                </nav>
            </div>
        </>
    )
}