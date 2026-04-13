import { useEffect } from "react";

export const Alert = ({alert, setAlert}) =>{

    const {msg, type} = alert; 

    useEffect(() => {
        const timer = setTimeout(() => {
            setAlert({});
        }, 3000);

        return () => clearTimeout(timer);
    }, [alert, setAlert]);

    return (
        <div className={`${type=='error' ? 'from-red-400 to-red-500' : 'from-green-400 to-green-500'}           bg-linear-to-r text-center p-3 rounded-xl uppercase text-white font-bold text-sm mb-10`}
        >
            <p>{msg}</p>
        </div>
    )
}