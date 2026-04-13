import { useState } from "react"
import Form from "../components/Form"
import PatientsList from "../components/PatientsList"

const PatientsManagement = () => {

    const [showForm, setShowForm] = useState(true)

    return (
        <div className="flex flex-col md:flex-row">

            <button type="button" className="bg-indigo-600 text-white font-bold uppercase mx-10 p-3 rounded-md mb-10 md:hidden" 
                onClick={ () => setShowForm(!showForm)}
            >
                {showForm ? 'Ocultar Formulario' : 'Mostrar Formulario'}
            </button>

            <div className={` ${showForm ? 'block': 'hidden'} md:flex-1/2 lg:flex-2/5`}>
                <Form/>
            </div>
            <div className="md:flex-1/2 lg:flex-3/5">
                <PatientsList/>
            </div>
        </div>
    )
}

export default PatientsManagement