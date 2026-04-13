import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom"
import { Alert } from "../components/Alert";
import axiosClient from "../config/axios";

export const ConfirmAccount = () => {

    const params = useParams()
    const { token } = params; 
    const [confirmedAccount, setConfirmedAccount] = useState(false)
    const [loading, setLoading] = useState(true)
    const [alert, setAlert] = useState({})


    useEffect(() => {

        const confirmarCuenta = async() => {
            try {
                const url = `/vets/confirm/${token}`
                const { data } = await axiosClient(url)
                setConfirmedAccount(true)
                setAlert({msg: data.message, type: 'success'})
            } catch (error) {
                setAlert({msg: error.response.data.message, type: 'error'})
            }

            setLoading(false)

        }

        confirmarCuenta()

    }, [])


    return (
        <>
            <div>
                <h1 className="text-indigo-600 font-black text-6xl">Confirma tu Cuenta y Empieza a Administrar tus 
                    <span className="text-black"> Pacientes</span>
                </h1>
            </div>
            <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
                {
                    !loading 
                    && 
                    <Alert
                        alert={alert}
                    />
                }

                {
                    confirmedAccount
                    &&
                    (
                        <Link
                            className="block text-center my-5 text-gray-500"
                            to="/">Iniciar Sesión
                        </Link>
                    )
                }
            </div>
        </>
    )
}
