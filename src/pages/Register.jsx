import { Link } from "react-router-dom"
import { useState } from "react"
import { Alert } from "../components/Alert"
import axiosClient from "../config/axios"

export const Register = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [alert, setAlert] = useState({})

    const handleSubmit = async(e) => {
        e.preventDefault()
        if([name, email, password, confirmPassword].includes('')){
            setAlert({msg: 'Todos los campos son obligatorios', type: 'error'})
            return
        }

        if(password !== confirmPassword){
            setAlert({msg: 'Las contraseñas no coinciden', type: 'error'})
            return
        }

        if(password.length < 6){
            setAlert({msg: 'La contraseña debe tener al menos 6 caracteres', type: 'error'})
            return
        }

        setAlert({})

        try {
            await axiosClient.post('/vets', {name, email, password})
            setAlert({msg: 'Usuario creado correctamente', type: 'success'})
        } catch (error) {
            setAlert({msg: error.response.data.message, type: 'error'})
        }
    }

    const {msg} = alert;



    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">Crea tu Cuenta y Administra tus 
                    <span className="text-black"> Pacientes</span>
                </h1>
            </div>
            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">

                {/* if msg is not empty then show the alert component */}
                {msg && <Alert alert={alert} setAlert={setAlert}/>}

                <form action="" onSubmit={handleSubmit}>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Nombre</label>
                        <input type="text" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu nombre"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Correo electronico</label>
                        <input type="email" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu correo electronico"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Contraseña</label>
                        <input type="password" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu contraseña" 
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="my-5">
                        <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Repetir contraseña</label>
                        <input type="password" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Repite tu contraseña"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <input type="submit" value="Registrarse" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto" />
                </form>
                <nav className="mt-10 lg:flex lg:justify-between">
                        <Link
                            className="block text-center my-5 text-gray-500"
                            to="/">¿Ya tienes una cuenta? Inicia sesión
                        </Link>
                </nav>
            </div>
        </>
    )
}
