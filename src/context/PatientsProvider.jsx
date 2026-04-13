import { createContext, useEffect, useState } from "react";
import axiosClient from "../config/axios";
import useAuth from "../hooks/useAuth";

const PatientsContext = createContext()

const PatientsProvider = ({children}) => {

    const [patients, setPatients] = useState([])
    const [patient, setPatient] = useState({})

    const { auth } = useAuth()

    useEffect(() => {
        const getPatients = async () => {

            try {
                const token = localStorage.getItem('token')
            
                if(!token) return

                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }

                const { data } = await axiosClient.get('/patients/', config); 
                setPatients(data)

            } catch (error) {
                console.log(error)
            }
        }

        getPatients()
    }, [auth])

    const savePatient = async (patient)=> {

        const token = localStorage.getItem('token')
            
        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }

        if(patient.id){
            const { data } = await axiosClient.put(`patients/${patient.id}`, patient, config);
            const result = patients.map( patientState => patientState._id === data._id ? data : patientState)
            setPatients(result)

        }else{

            try {
        
                const { data } = await axiosClient.post('/patients', patient, config)
                
                const { createdAt, updatedAt, __v, ...pacienteAlmacenado } = data;
        
                setPatients([pacienteAlmacenado, ...patients]);
        
            } catch (error) {
                console.log(error.response.data.message)
            }
        }

    }
    
    const setPatientToUpdate = (patient) => {
        setPatient(patient)
    }

    const deletePatient = async id => {
        const isTryingToDeletePatient = confirm(`¿Deseas eliminar el paciente con el id ${id}?`)
        
        if(isTryingToDeletePatient){
            try {
                const token = localStorage.getItem('token')
            
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }

                const { data } = await axiosClient.delete(`/patients/${id}`, config)
                const updatedPatients = patients.filter( patientState => patientState._id !== id ); 
                setPatients(updatedPatients)

            } catch (error) {
                console.log(error)
            }
        }

    }

    

    return (
        <PatientsContext.Provider value={{patients, savePatient, setPatientToUpdate, patient, deletePatient}}>
            {children}
        </PatientsContext.Provider>
    )
}


export {
    PatientsProvider
}

export default PatientsContext;