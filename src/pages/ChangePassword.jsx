import { useState } from "react";
import AdminNav from "../components/AdminNav"
import { Alert } from "../components/Alert";
import useAuth from "../hooks/useAuth";

const ChangePassword = () => {

  const { saveNewPassword } = useAuth()

  const [alert, setAlert] = useState({})
  const [password, setPassword] = useState({
    current_password: '',
    new_password: ''
  })

  const handleSubmit= async (e) => {
    e.preventDefault();

    if(Object.values(password).some( field => field === '')){
      setAlert({
        msg: 'Todos los campos son obligatorios', 
        type: 'error'
      })
      return
    }

    if(password.new_password.length < 6){
      setAlert({
        msg: 'La nueva contraseña debe tener al menos 6 caracteres', 
        type: 'error'
      })
      return
    }

    const result = await saveNewPassword(password)
    setAlert(result)

  }

  const { msg } = alert; 


  return (
    <>
      <AdminNav/>
      <h2 className="font-black text-3xl text-center mt-10">Cambiar Contraseña</h2>
      <p className="text-xl mt-5 mb-10 text-center">
        Modifica tu {''}
        <span className="text-indigo-600 font-bold">Contraseña aquí</span>
      </p>
      <div className="flex justify-center">
          <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
              <form onSubmit={handleSubmit}>
                  {msg && <Alert alert={alert} setAlert={setAlert} />}

                  <div className="my-3">
                      <label htmlFor="" className="uppercase font-bold text-gray-600">Contraseña actual</label>
                      <input type="text"
                          className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                          name="current_password"
                          placeholder="Escribe tu contraseña actual"
                          onChange={ e => setPassword({
                            ...password, 
                            [e.target.name]: e.target.value
                          })}
                      />
                  </div>

                  <div className="my-3">
                      <label htmlFor="" className="uppercase font-bold text-gray-600">Nueva contraseña</label>
                      <input type="text"
                          className="border bg-gray-100 w-full p-2 mt-5 rounded-lg border-transparent"
                          name="new_password"
                          placeholder="Escribe tu nueva contraseña"
                          onChange={ e => setPassword({
                            ...password, 
                            [e.target.name]: e.target.value
                          })}
                      />
                  </div>

                  <input type="submit" value='Guardar Cambios' className="bg-indigo-600 hover:bg-indigo-700 px-10 py-3 font-bold text-white rounded-lg uppercase w-full mt-5"/>

              </form>
          </div>
      </div>
    </>
  )
}

export default ChangePassword