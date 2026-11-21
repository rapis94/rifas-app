import { CircleQuestionMark, User } from "lucide-react";
import InputCustom from "../formElements/Input";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import Swal from "sweetalert2";
import api from "../../network/api";
import InputPassword from "../formElements/InputPassword";
import SelectCustom from "../formElements/Select";
import { NavLink } from "react-router-dom";

export default function Vendedor({ vendedor = null, onSucces = () => { }, onClose = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState(vendedor || {
        Nombre: "",
        link_name: "",
        telefono: "",
    });
    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") // quitar tildes
            .trim()
            .replace(/\s+/g, "-")           // espacios -> guion
            .replace(/-+/g, "-")            // múltiples guiones -> uno solo
            .replace(/^-|-$/g, "");         // quitar guiones al inicio/fin
    }

    function crearLink(){
    }
    useEffect(()=>{
        setData(prev=>({...prev, link_name: normalizarTexto(data.Nombre)}));
    },[data.Nombre])
    useEffect(()=>{
        setData(prev=>({...prev, link_name: normalizarTexto(data.link_name)}));
    },[data.link_name])
    const send = async (e) => {
        e.preventDefault();
        if (!data.Nombre)
            return Swal.fire("Atención!", "Debe ingresar un nombre de vendedor", "warning");

        if (!data.link_name)
            return Swal.fire("Atención!", "Debe ingresar un nombre de link de vendedor", "warning");

        try {
            const response = await api.post(vendedor ? "/admin/vendedores/update" : "/admin/vendedores/add", { ...data });
            if (!response?.data?.exito) {
                Swal.fire("Error", "Hubo un error en el servidor al ingresar el vendedor", "error")
                return
            }
            Swal.fire("Éxito", !vendedor ? "vendedor ingresado con éxito" : "vendedor actualizado con éxito", "success")
            setData({
                Nombre: "",
                link_name: "",
                telefono: "",
            })
            onSucces();

        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar el vendedor", "error");
        }
    }

    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    return <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4" onSubmit={send}>
        <NavLink to="/dashboard/vendedores/list"><ButtonCustom type="button"> Ver Vendedores</ButtonCustom></NavLink>

        {!modal && <Tt3 className="col-span-full text-center mt-4">Nuevo vendedor</Tt3>}
        <div className="w-full bg-blue-300 col-span-full px-4 py-4 rounded-2xl gap-4 flex">
            <CircleQuestionMark className="text-white inline-block"></CircleQuestionMark> <p className="text-gray-700 "><b>Consejo:</b> Asegúrese de guardar un celular con acceso a Whatsapp</p>
        </div>
        <InputCustom label="Nombre" name="Nombre" value={data.Nombre} onChange={onChange}></InputCustom>
        <InputCustom label="Link (minúsculas y sin espacios)" name="link_name" value={data.link_name} onChange={onChange}></InputCustom>
        <InputCustom label="Celular" name="telefono" value={data.telefono} onChange={onChange}></InputCustom>

        <ButtonCustom>Guardar</ButtonCustom>
    </form>
}

export function Modalvendedor({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<User></User>}
        title={!props.vendedor ? "Nuevo vendedor" : "Modificar vendedor"}
        subtitle={!props.vendedor ? "Creando un nuevo vendedor en el sistema" : ("Modificando vendedor: " + props.vendedor.Nombre)}
        onClose={props.onClose}
    >
        <Vendedor modal={true} {...props}></Vendedor>
    </ModalBase>
}