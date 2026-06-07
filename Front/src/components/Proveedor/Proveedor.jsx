import { CircleQuestionMark, User } from "lucide-react";
import InputCustom from "../formElements/Input";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { useContext, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import Swal from "sweetalert2";
import api from "../../network/api";

export default function Proveedor({ proveedor = null, onSucces = () => { }, onClose = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState(proveedor || {
        Nombre: "",
        telefono: "",
        rut: "",
        direccion: "",
    });
    const send = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(proveedor ? "/admin/proveedor/update" : "/admin/proveedor/add", {...data});
            if(!response?.data?.exito){
                Swal.fire("Error", "Hubo un error en el servidor al ingresar el proveedor", "error")
                return
            }
            Swal.fire("Éxito", !proveedor ? "Proveedor ingresado con éxito" : "Proveedor actualizado con éxito", "success")
            onSucces();

        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar el proveedor", "error");
        }
    }

    const onChange = (e)=>{
        setData(prev=>({...prev, [e.target.name]: e.target.value}));
    }
    return <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={send}>
        {!modal && <Tt3 className="col-span-full text-center mt-4">Nuevo proveedor</Tt3>}
        <div className="w-full bg-blue-300 col-span-full px-4 py-4 rounded-2xl gap-4 flex">
            <CircleQuestionMark className="text-white inline-block"></CircleQuestionMark> <p className="text-gray-700 "><b>Consejo:</b> Asegúrese de guardar un celular con acceso a Whatsapp</p>
        </div>
        <InputCustom label="Nombre" name="Nombre" value={data.Nombre} onChange={onChange}></InputCustom>
        <InputCustom label="Dirección"  name="direccion" value={data.direccion} onChange={onChange}></InputCustom>
        <InputCustom label="Celular" name="telefono" value={data.telefono} onChange={onChange}></InputCustom>
        <InputCustom label="Rut" name="rut" value={data.rut} onChange={onChange}></InputCustom>
        <div></div>
        <ButtonCustom>Guardar</ButtonCustom>
    </form>
}

export function ModalProveedor({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<User></User>}
        title={!props.proveedor ? "Nueva Proveedor" : "Modificar Proveedor"}
        subtitle={!props.proveedor ? "Creando un nuevo proveedor en el sistema" : ("Modificando proveedor: " + props.proveedor.Nombre)}
        onClose={props.onClose}
    >
        <Proveedor modal={true} {...props}></Proveedor>
    </ModalBase>
}