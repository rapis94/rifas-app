import { CircleQuestionMark, User } from "lucide-react";
import InputCustom from "../formElements/Input";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { useContext, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import Swal from "sweetalert2";
import api from "../../network/api";
import InputPassword from "../formElements/InputPassword";
import SelectCustom from "../formElements/Select";

export default function Usuario({ usuario = null, onSucces = () => { }, onClose = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState(usuario || {
        Nombre: "",
        fullNombre: "",
        telefono: "",
        email: "",
        password: "",
        tipoUsuario: "",
        profPic: ""
    });
    const send = async (e) => {
        e.preventDefault();
        if(!data.Nombre)
            return Swal.fire("Atención!", "Debe ingresar un nombre de usuario", "warning");
        if(!data.email)
            return Swal.fire("Atención!", "Debe ingresar un e-mail", "warning");
        if(!data.telefono)
            return Swal.fire("Atención!", "Debe ingresar un celular", "warning");
        if(!data.newPassword && !data.newPassword2 && !usuario)
            return Swal.fire("Atención!", "Debe ingresar una contraseña para crear un usuario", "warning");
        if(data.newPassword != data.newPassword2)
            return Swal.fire("Atención!", "Las contraseñas no coinciden", "warning");
        try {
            const response = await api.post(usuario ? "/admin/usuario/update" : "/admin/usuario/add", {...data});
            if(!response?.data?.exito){
                Swal.fire("Error", "Hubo un error en el servidor al ingresar el usuario", "error")
                return
            }
            Swal.fire("Éxito", !usuario ? "Usuario ingresado con éxito" : "Usuario actualizado con éxito", "success")
            onSucces();

        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar el usuario", "error");
        }
    }

    const onChange = (e)=>{
        setData(prev=>({...prev, [e.target.name]: e.target.value}));
    }
    return <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={send}>
        {!modal && <Tt3 className="col-span-full text-center mt-4">Nuevo usuario</Tt3>}
        <div className="w-full bg-blue-300 col-span-full px-4 py-4 rounded-2xl gap-4 flex">
            <CircleQuestionMark className="text-white inline-block"></CircleQuestionMark> <p className="text-gray-700 "><b>Consejo:</b> Asegúrese de guardar un celular con acceso a Whatsapp</p>
        </div>
        <InputCustom label="Usuario" name="Nombre" value={data.Nombre} onChange={onChange}></InputCustom>
        <InputCustom label="Nombre Completo" name="fullNombre" value={data.fullNombre} onChange={onChange}></InputCustom>
        <InputCustom type="email" label="E-mail" name="email" value={data.email} onChange={onChange}></InputCustom>
        <InputCustom label="Celular" name="telefono" value={data.telefono} onChange={onChange}></InputCustom>
        <InputPassword label="Contaseña" name="newPassword" value={data.newPassword} onChange={onChange}></InputPassword>
        <InputPassword label="Repetir Contaseña" name="newPassword2" value={data.newPassword2} onChange={onChange}></InputPassword>
        <SelectCustom label="Tipo" name="tipoUsuario" value={data.tipoUsuario} onChange={onChange}>
            <option value="">Seleccione una opción</option>
            <option value="1">Administrador</option>
            <option value="2">Operador</option>
            <option value="3">Vendedor</option>
        </SelectCustom>
        <div></div>
        <ButtonCustom>Guardar</ButtonCustom>
    </form>
}

export function ModalUsuario({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<User></User>}
        title={!props.usuario ? "Nueva Usuario" : "Modificar Usuario"}
        subtitle={!props.usuario ? "Creando un nuevo usuario en el sistema" : ("Modificando usuario: " + props.usuario.Nombre)}
        onClose={props.onClose}
    >
        <Usuario modal={true} {...props}></Usuario>
    </ModalBase>
}