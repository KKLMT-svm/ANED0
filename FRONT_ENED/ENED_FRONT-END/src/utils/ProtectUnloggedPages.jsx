import { Outlet, Navigate } from "react-router-dom";

const ProtectUnloggedPages = () => {
    const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1];
    console.log(localStorage.getItem('token'))

    return token ? <Outlet/> : <Navigate to="/home"/>
}

export default ProtectUnloggedPages