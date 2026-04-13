import { useState, useEffect } from "react"
import { Alert } from "./Alert"
import usePatients from "../hooks/usePatients"

const Form = () => {

    const [id, setId] = useState(null)
    const [name, setName] = useState('')
    const [owner, setOwner] = useState('')
    const [email, setEmail] = useState('')
    const [alta, setAlta] = useState('')
    const [symptoms, setSymptoms] = useState('')

    const [alert, setAlert] = useState({})

    const { savePatient, patient } = usePatients(); 

    useEffect(() => {
        if(patient?._id){
            setName(patient.name); 
            setOwner(patient.owner); 
            setEmail(patient.email); 
            const fechaLimpia = patient.date ? patient.date.split('T')[0] : '';
            setAlta(fechaLimpia); 
            setSymptoms(patient.symptoms)
            setId(patient._id)
        }
    }, [patient])

    const handleSubmit = (e) => {
        e.preventDefault()

        if([name, owner, email, alta, symptoms].includes('')){
            setAlert({
                msg: 'Todos los campos son obligatorios', 
                type: 'error'
            })
            return
        }

        savePatient({name, owner, email, date:alta, symptoms, id})
        setAlert({
            msg: 'Guardado correctamente', 
            type: "success"
        })
        setName(''); 
        setOwner(''); 
        setEmail(''); 
        setAlta(''); 
        setSymptoms('')
        setId('')
    }

    const { msg } = alert;


    return (
        <>
            <h2 className="font-black text-3xl text-center">Administrador de Pacientes</h2>

            <p className="text-lg text-center mb-10 mt-5">
                Añade tus Pacientes y {''}
                <span className="text-indigo-700 font-bold">Administralos</span>
            </p>


            <form className="bg-white py-10 px-5 mb-10 lg:mb-0 shadow-md rounded-md" onSubmit={handleSubmit}>
                {msg && <Alert alert={alert} setAlert={setAlert}/>}
                <div className="mb-5">
                    <label htmlFor="name" className="font-bold text-gray-700 uppercase">Nombre Mascota</label>
                    <input 
                        type="text" 
                        placeholder="Nombre de la Mascota" 
                        id="name"
                        className="border-2 border-gray-300 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={name}
                        onChange={ e => setName(e.target.value)}
                    />
                </div>
                <div className="mb-5">
                    <label htmlFor="owner" className="font-bold text-gray-700 uppercase">Nombre Propietario</label>
                    <input 
                        type="text" 
                        placeholder="Nombre del Propietario" 
                        id="owner"
                        className="border-2 border-gray-300 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={owner}
                        onChange={ e => setOwner(e.target.value)}
                    />
                </div>
                <div className="mb-5">
                    <label htmlFor="email" className="font-bold text-gray-700 uppercase">Correo Propietario</label>
                    <input 
                        type="text" 
                        placeholder="Correo del Propietario" 
                        id="email"
                        className="border-2 border-gray-300 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={email}
                        onChange={ e => setEmail(e.target.value)}
                    />

                </div>
                <div className="mb-5">
                    <label htmlFor="alta" className="font-bold text-gray-700 uppercase">Fecha Alta</label>
                    <input 
                        type="date"  
                        id="alta"
                        className="border-2 border-gray-300 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={alta}
                        onChange={ e => setAlta(e.target.value)}
                    />
                </div>
                <div className="mb-5">
                <label htmlFor="symptoms" className="font-bold text-gray-700 uppercase">Síntomas</label>
                    <textarea 
                        type="text" 
                        placeholder="Síntomas de la Mascota" 
                        id="symptoms"
                        className="border-2 border-gray-300 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={symptoms}
                        onChange={ e => setSymptoms(e.target.value)}
                    />
                </div>
                <input type="submit" value={id ? "Guardar Cambios" :"Agregar Paciente"} className="uppercase bg-indigo-600 p-2 w-full text-white font-bold hover:bg-indigo-700 cursor-pointer transition-colors" />
            </form>
        </>

    )
}

export default Form