import { useState, createContext, useEffect } from "react";
import axiosClient from "../config/axios";


const AuthContext = createContext()

//auth provider almacena los datos que van a ser globales 
const AuthProvider = ({children}) => {

    const [auth, setAuth] = useState({})
    const [isLoading, setIsLoading] = useState(true)

    useEffect( () => {
        const authUser = async() => {

            const token = localStorage.getItem('token');
            

            if (!token){
                setIsLoading(false)
                return
            }

            const config = {
                headers: {
                    "Content-Type": "application/json", 
                    Authorization: `Bearer ${token}`
                }

            }

            try {
                const { data } = await axiosClient('/vets/profile', config)
                setAuth(data.vet)
            } catch (error) {
                console.log(error.response.data.message)
                setAuth({})
            }

            setIsLoading(false)

        }

        authUser()

    }, [])

    const logOut = ()=>{
        localStorage.removeItem('token')
        setAuth({})
    }

    const updateProfile = async (profile) => {
        const token = localStorage.getItem('token');
            

        if (!token){
            setIsLoading(false)
            return
        }

        const config = {
            headers: {
                "Content-Type": "application/json", 
                Authorization: `Bearer ${token}`
            }
        }

        try {
            const { data } = await axiosClient.put( `/vets/profile/${profile._id}`,profile, config)
            setAuth(data)
            return {
                msg: 'Veterinario actualizado correctamente', 
                type: 'success'
            }
        } catch (error) {
            // console.log(error.response.data.message)
            return {
                msg: error.response.data.message, 
                type: 'error'
            }
        }
    }

    const saveNewPassword = async (password) => {
        const token = localStorage.getItem('token');
            

        if (!token){
            setIsLoading(false)
            return
        }

        const config = {
            headers: {
                "Content-Type": "application/json", 
                Authorization: `Bearer ${token}`
            }
        }

        try {
            const { data } = await axiosClient.put('/vets/update-password', password, config)
            return {
                msg: data.message, 
                type: 'success'
            }
        } catch (error) {
            return {
                msg: error.response.data.message, 
                type: 'error'
            }
        }
    }


    return (
        <AuthContext.Provider
            value={{auth, setAuth, isLoading, logOut, updateProfile, saveNewPassword}}
        >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider }

export default AuthContext;