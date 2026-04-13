import { useState } from "react"
import { Link } from "react-router-dom"
import { Alert } from "../components/Alert"
import axiosClient from "../config/axios"

export const ForgotPassword = () => {

    const [email, setEmail] = useState('')
    const [alert, setAlert] = useState({})

    const handleSubmit = async(e) => {
        e.preventDefault()
        if(email === ''){
            setAlert({msg: 'El correo electronico es obligatorio', type: 'error'})
            return
        }
        setAlert({})

        try {
            const {data} = await axiosClient.post('/vets/reset-password', {email})
            setAlert({msg: data.message, type: 'success'})
        } catch (error) {
            setAlert({msg: error.response.data.message, type: 'error'})
        }

    }

    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">Recupera tu Acceso y no Pierdas tus
                    <span className="text-black"> Pacientes</span>
                </h1>
            </div>
            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
                <form action="" onSubmit={handleSubmit}>
                    {alert.msg && <Alert alert={alert} setAlert={setAlert} />}

                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Correo electronico</label>
                        <input type="email" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu correo electronico" value={email} onChange={ e => setEmail(e.target.value)} />
                    </div>
                    <input type="submit" value="Enviar Instrucciones" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto" />
                </form>
                <nav className="mt-10 lg:flex lg:justify-between">
                    <Link
                        className="block text-center my-5 text-gray-500"
                        to="/">¿Ya tienes una cuenta? Inicia sesión
                    </Link>
                    <Link
                        className="block text-center my-5 text-gray-500"
                        to="/registrar">¿No tienes cuenta? Registrate
                    </Link>
                </nav>
            </div>
        </>
    )
}
