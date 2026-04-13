import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Alert } from "../components/Alert"
import axiosClient from "../config/axios"

export const NewPassword = () => {


  const { token } = useParams()
  const [password, setPassword] = useState('')
  const [alert, setAlert] = useState({})
  const [isValidToken, setIsValidToken] = useState(false)
  const [isPasswordUpdated, setIsPasswordUpdated] = useState(false)
  
  useEffect(() => {
    const validateToken = async () => {
      try {
        await axiosClient(`vets/reset-password/${token}`)
        setAlert({
          msg: 'Escribe tu nueva contraseña', 
          type: 'success'
        })
        setIsValidToken(true)
      } catch (error) {
        setAlert({
          msg: error.response.data.message, 
          type: 'error'
        })
      }
      
    }

    validateToken()
  }, [])
  

  const handleSubmit = async(e) => {
    e.preventDefault()

    if(password.length < 6){
      setAlert({
        msg: 'La contraseña debe ser minimo 6 caracteres', 
        type: 'error'
      })
      return
    }

    try {
      const url = `vets/reset-password/${token}`
      const {data} = await axiosClient.post(url, {password})

      setAlert({
        msg: data.message,
        type: 'success'
      })

      setIsPasswordUpdated(true)

    } catch (error) {
      setAlert({
        msg: error.response.data.message, 
        type: 'error'
      })
    }

  }

  const {msg} = alert;

  return (
    <>
        <div>
            <h1 className="text-indigo-600 font-black text-6xl">Recupera tu Acceso y no Pierdas tus
                <span className="text-black"> Pacientes</span>
            </h1>
        </div>
        <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">

        {/* if msg is not empty then show the alert component */}
        {msg && <Alert alert={alert} setAlert={setAlert}/>}
        {isValidToken && (
          <>
            <form action="" onSubmit={handleSubmit}>
              <div className="my-5">
                  <label htmlFor="" className="uppercase text-gray-800 block text-xl font-bold">Nueva contraseña</label>
                  <input type="password" className="border w-full p-3 mt-3 bg-gray-50 rounded-xl" placeholder="Tu nueva contraseña" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  />
              </div>
              <input type="submit" value="Guardar nueva contraseña" className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto" />
            </form>

            {isPasswordUpdated && (
              <nav className="mt-10 lg:flex lg:justify-between">
                <Link
                    className="block text-center my-5 text-gray-500"
                    to="/"> Inicia sesión
                </Link>
              </nav>
            )}
          </>
        )}
        </div>

    </>
  )
}
