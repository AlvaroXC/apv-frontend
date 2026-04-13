import { useState, useEffect } from "react"
import AdminNav from "../components/AdminNav"
import useAuth from "../hooks/useAuth"
import { Alert } from "../components/Alert"

const EditProfile = () => {


    const { auth, updateProfile } = useAuth()
    const [profile, setProfile] = useState({})
    const [alert, setAlert] = useState({})

    // se ejecuta inmediatamente despues de que se renderiza el componente, y cada vez que auth cambie
    useEffect( () => {
        setProfile(auth)
    }, [auth])

    const handleSubmit = async(e) => {
        e.preventDefault(); 

        const { name, email } = profile; 

        if([name, email].includes('')){
            setAlert({
                msg: 'El nombre y el correo son obligatorios', 
                type: 'error'
            })
            return
        }

        setAlert({})
        const result = await updateProfile(profile)
        setAlert(result)
    }

    const { msg } = alert; 

    return (
        <>
            <AdminNav/>
            <h2 className="font-black text-3xl text-center mt-10">Editar perfil</h2>
            <p className="text-xl mt-5 mb-10 text-center">
                Modifica tu {''}
                <span className="text-indigo-600 font-bold">información aquí</span>
            </p>
            <div className="flex justify-center">
                <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
                    <form onSubmit={handleSubmit}>
                        {msg && <Alert alert={alert} setAlert={setAlert} />}

                        <div className="my-3">
                            <label htmlFor="" className="uppercase font-bold text-gray-600">Nombre</label>
                            <input type="text"
                                className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                                name="name"
                                value={profile.name || ''}
                                onChange={ (e) => setProfile({
                                    ...profile, 
                                    [e.target.name]: e.target.value
                                })}
                            />
                        </div>
                        <div className="my-3">
                            <label htmlFor="" className="uppercase font-bold text-gray-600">Sitio Web</label>
                            <input type="text"
                                className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                                name="web"
                                value={profile.web || ''}
                                onChange={ (e) => setProfile({
                                    ...profile, 
                                    [e.target.name]: e.target.value
                                })}
                            />
                        </div>
                        <div className="my-3">
                            <label htmlFor="" className="uppercase font-bold text-gray-600">Teléfono</label>
                            <input type="text"
                                className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                                name="phone"
                                value={profile.phone || ''}
                                onChange={ (e) => setProfile({
                                    ...profile, 
                                    [e.target.name]: e.target.value
                                })}
                            />
                        </div>
                        <div className="my-3">
                            <label htmlFor="" className="uppercase font-bold text-gray-600">Correo eléctronico</label>
                            <input type="text"
                                className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                                name="email"
                                value={profile.email || ''}
                                onChange={ (e) => setProfile({
                                    ...profile, 
                                    [e.target.name]: e.target.value
                                })}
                            />
                        </div>
                        <input type="submit" value='Guardar Cambios' className="bg-indigo-700 px-10 py-3 font-bold text-white rounded-lg uppercase w-full mt-5"/>

                    </form>
                </div>
            </div>
        </>
    )
}

export default EditProfile