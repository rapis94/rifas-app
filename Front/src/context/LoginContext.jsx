import { createContext, useEffect, useState } from "react";
import api from "../network/api";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


export const LoginContext = createContext();

export default function LoginContextProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(null);
    const [usuario, setUsuario] = useState(null);
    const location = useLocation();
    const navigator = useNavigate();
     const [foreData, setForeData] = useState({
        categorias: [],
        propiedades: []
    })
    const decodeToken = async () => {
        if (token) {
            if(user?.tipoUsuario == 0)
                return
            const response = await api.post("/admin/auth/tokenDecode");
            if (response.ok) {
                if (!response?.data?.tipoUsuario) {
                    localStorage.clear();
                    navigator("/");
                    Swal.fire({
                        title: "Sesión expirada",
                        text: "El tiempo de sesión expiró, por favor inicie una nueva"
                    })
                    return
                }
                setUser(response.data);
                setUsuario(response.data);
                api.setBranch(response.data.idSucursal);
                if (location.pathname == "/") {
                    navigator("/dashboard");
                }
            } else {
                if (location.pathname != "/") {
                    navigator("/");
                }
                setUser(null)
            }
        }
    }

    useEffect(() => {
        decodeToken();
    }, [location])
    return <LoginContext.Provider
        value={{
            token, setToken, user, setUser, usuario, setUsuario, 
        }}
    >
        {children}
    </LoginContext.Provider>
}