import { CircleQuestionMark, User } from "lucide-react";
import InputCustom from "../formElements/Input";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { useContext, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import Swal from "sweetalert2";
import api from "../../network/api";

export default function Cliente({ cliente = null, onSucces = () => { }, onClose = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState(cliente || {
        Nombre: "",
        telefono: "",
        documento: "",
        direccion: "",
    });
    const send = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(cliente ? "/admin/cliente/update" : "/admin/cliente/add", {...data});
            if(!response?.data?.exito){
                Swal.fire("Error", "Hubo un error en el servidor al ingresar el cliente", "error")
                return
            }
            Swal.fire("Éxito", !cliente ? "Cliente ingresado con éxito" : "Cliente actualizado con éxito", "success")
            onSucces();

        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar el cliente", "error");
        }
    }

    const onChange = (e)=>{
        setData(prev=>({...prev, [e.target.name]: e.target.value}));
    }
    return <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={send}>
        {!modal && <Tt3 className="col-span-full text-center mt-4">Nuevo cliente</Tt3>}
        <div className="w-full bg-blue-300 col-span-full px-4 py-4 rounded-2xl gap-4 flex">
            <CircleQuestionMark className="text-white inline-block"></CircleQuestionMark> <p className="text-gray-700 "><b>Consejo:</b> Asegúrese de guardar un celular con acceso a Whatsapp</p>
        </div>
        <InputCustom label="Nombre" name="Nombre" value={data.Nombre} onChange={onChange}></InputCustom>
        <InputCustom label="Dirección"  name="direccion" value={data.direccion} onChange={onChange}></InputCustom>
        <InputCustom label="Celular" name="telefono" value={data.telefono} onChange={onChange}></InputCustom>
        <InputCustom label="Documento" name="documento" value={data.documento} onChange={onChange}></InputCustom>
        <div></div>
        <ButtonCustom>Guardar</ButtonCustom>
    </form>
}

export function ModalCliente({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<User></User>}
        title={!props.cliente ? "Nueva Cliente" : "Modificar Cliente"}
        subtitle={!props.cliente ? "Creando un nuevo cliente en el sistema" : ("Modificando cliente: " + props.cliente.Nombre)}
        onClose={props.onClose}
    >
        <Cliente modal={true} {...props}></Cliente>
    </ModalBase>
}