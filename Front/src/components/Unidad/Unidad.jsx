import { useContext, useEffect, useState } from "react";
import ButtonCustom from "../formElements/Button";
import InputCustom from "../formElements/Input";
import SearchBox2 from "../formElements/SearchBox2";
import ModalBase from "../layout/BaseModal";
import { Tt1, Tt3 } from "../layout/titles";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { Grid2X2 } from "lucide-react";

export default function Unidad({ unidad = null, onClose = () => { }, onSuccess = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);

    const [data, setData] = useState(unidad || {
        Nombre: "",
        simbolo: "",
    })

    const [unidades, setUnidades] = useState([]);
   

    const send = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(unidad ? "/admin/unidad/update":"/admin/unidad/add", { ...data });
            if (!response.ok) {
                const msg = response?.data?.mensaje || "No fue posible ingresar la categoría";
                throw new Error(msg);
            }

            if (!response?.data?.exito) {
                const msg = response?.data?.mensaje || "No se pudo cargar categorías";
                throw new Error(msg);
            }

            Swal.fire({
                title: "Éxito",
                text: "Categoría guardada correctamente",
                icon: "success"
            });

            onSuccess();
            onClose();

        } catch (error) {
            const message = error?.message || error?.toString() || "Error desconocido";
            Swal.fire({
                title: "Error",
                text: message,
                icon: "error"
            });
            console.error(error);
        }
    }

    const handleChange = (e) => {
        setData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
  
    return <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq">
        {!modal && <div className="w-full max-w-[800px]">
            <Tt1>{!unidad ? "Nueva unidad" : "Modificar unidad"}</Tt1>
            <Tt3 className="text-gray-400">{!unidad ? "Creando una nueva unidad de artículos en el sistema" : ("Modificando unidad" + unidad.Nombre)}</Tt3>
        </div>}
        <form className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-1" onSubmit={send}>
            <InputCustom label="Nombre" onChange={handleChange} name="Nombre" value={data.Nombre}></InputCustom>
            <InputCustom label="Símbolo" onChange={handleChange} placeHolder="cm²" name="simbolo" value={data.simbolo}></InputCustom>
            <div className="w-full mt-16 flex justify-end col-span-full">
                <ButtonCustom className="w-full max-w-[200px] justify-center">Guardar</ButtonCustom>
            </div>
        </form>
    </div >
}

export function ModalUnidad({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<Grid2X2></Grid2X2>}
        title={!props.unidad ? "Nueva unidad" : "Modificar unidad"}
        subtitle={!props.unidad ? "Creando una nueva unidad de artículos en el sistema" : ("Modificando unidad: " + props.unidad.Nombre)}
        onClose={props.onClose}
    >
        <Unidad modal={true} {...props}></Unidad>
    </ModalBase>
}