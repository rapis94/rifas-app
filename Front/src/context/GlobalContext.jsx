import { createContext, useEffect, useState } from "react";
import api from "../network/api";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


export const GlobalContext = createContext();

export default function GlobalContextProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const decodeToken = async () => {
        if (token) {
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
    return <GlobalContext.Provider
        value={{
            
        }}
    >
        {children}
    </GlobalContext.Provider>
}