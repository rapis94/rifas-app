import ButtonCustom from "../components/formElements/Button";
import InputCustom from "../components/formElements/Input";
import InputPassword from "../components/formElements/InputPassword";
import { Tt1, Tt2 } from "../components/layout/titles";
import wallpaper from "../assets/rifap.jpg";
import logo from "../assets/rifap-logo.png";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../network/api";
export default function Login() {
    const { setToken, token, setUser } = useContext(LoginContext);

    const [data, setData] = useState({
        email: "",
        pass: ""
    })
    const navigator = useNavigate()
    const handleChange = (e) => [
        setData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    ]
    const invitado = () => {
        setUser({
            id: 0,
            Nombre: "invitado",
            tipoUsuario: 0,
            email: ""
        })

        navigator("/dashboard/");
    }
    const sendData = async (e) => {
        try {
            e.preventDefault();
            const response = await api.post("/public/login", {
                ...data
            })

            if (response.status == 401)
                return Swal.fire({
                    title: "Atención!",
                    text: "El usuario y/o contraseña no son correctos",
                    icon: "warning"
                })
            if (response.status > 299)
                return Swal.fire({
                    title: "Atención!",
                    text: "Error al tratar de ingresar al sistema",
                    icon: "error"
                })
            const { sesion } = response.data;
            setToken(sesion.token)
            localStorage.setItem("token", sesion.token)
            setUser(sesion.usuario);
            api.setBranch(sesion.usuario.idSucursal);
            navigator("/dashboard");
            return Swal.fire({
                title: "Éxito",
                text: "Datos verificados, bienvenido/a " + sesion.usuario.Nombre,
                icon: "success"
            });


        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        console.log(token)
    }, [token])
    return <div className="relative w-full h-[100vh] flex flex-col gap-4 items-center pt-8 px-4"
    >
        <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${wallpaper})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/40 to-white/70" />
        <div className="relative z-10 mt-4 bg-white/90 p-4 pb-8 rounded-2xl w-full max-w-[600px]">
            <img src={logo} width={250} className="m-auto"></img>

            <form onSubmit={sendData} className="w-full max-w-[350px] mt-4 bg-zinc-100 rounded-2xl shadow-xl p-4 m-auto">
                <Tt2 className="text-center">Iniciar Sesión</Tt2>
                <InputCustom label="Usuario" value={data.email} onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}></InputCustom>
                <InputPassword label="Contraseña" value={data.pass} onChange={(e) => setData(prev => ({ ...prev, pass: e.target.value }))}></InputPassword>
                <ButtonCustom className="w-full justify-center mt-4">Ingresar</ButtonCustom>

                <ButtonCustom className="w-full justify-center mt-4" variant="invert" type="button" onClick={()=>invitado()}>Ingresar como invitado</ButtonCustom>
            </form>
        </div>
    </div>
}