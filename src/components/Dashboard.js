import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"


export function Dashboard() {
    const navigate = useNavigate();

    








    const logout = () => {
        localStorage.removeItem('token')
        alert("Você saiu")
        navigate("/")
    }



    return (

        <div>


            <button onClick={logout} > Logout</button>


        </div>
    )
}