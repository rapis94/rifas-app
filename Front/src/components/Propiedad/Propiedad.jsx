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
import SelectCustom from "../formElements/Select";
import { ENUMTipos } from "../../hooks/useGetData";
import fileToWebpResized, { blobToDataURL } from "../system/imageConverter";
export default function Propiedad({ propiedad = null, onClose = () => { }, onSuccess = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    
    const [data, setData] = useState(propiedad || {
        Nombre: "",
        unidad: "",
        tipo: "",
       
    })
    const [propiedades, setPropiedades] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseProp = await api.post("/admin/propiedad/list", { soloPadres: true });
            if (!responseProp.ok)
                throw Error("No se pudo cargar propiedades");
            setPropiedades(responseProp.data.propiedades);
        } catch (error) {
            console.error(error);
        }

    }

    const send = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(propiedad ? "/admin/propiedad/update" : "/admin/propiedad/add", { ...data });
            if (!response.ok) {
                const msg = response?.data?.mensaje || "No fue posible ingresar la categoría";
                throw new Error(msg);
            }

            if (!response?.data?.exito) {
                const msg = response?.data?.mensaje || "No se pudo cargar propiedades";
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



    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    return <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq">
        {!modal && <div className="w-full max-w-[800px]">
            <Tt1>{!propiedad ? "Nueva propiedad" : "Modificar propiedad"}</Tt1>
            <Tt3 className="text-gray-400">{!propiedad ? "Creando una nueva propiedad de artículos en el sistema" : ("Modificando propiedad" + propiedad.Nombre)}</Tt3>
        </div>}
        <form className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-1" onSubmit={send}>
            
            <InputCustom label="Nombre" onChange={handleChange} name="Nombre" value={data.Nombre}></InputCustom>
            <InputCustom label="Unidad" onChange={handleChange} name="unidad" value={data.unidad}></InputCustom>
            <SelectCustom label="Tipo de propiedad" onChange={handleChange} name="tipo" value={data.tipo || ""} >
                <option value="">Seleccionar tipo</option>
                <option value="text">Texto</option>
                <option value="number">Número</option>
                <option value="date">Fecha</option>
            </SelectCustom>

            <div className="w-full mt-16 flex justify-end col-span-full">
                <ButtonCustom className="w-full max-w-[200px] justify-center">Guardar</ButtonCustom>
            </div>
        </form>
    </div >
}

export function ModalPropiedad({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<Grid2X2></Grid2X2>}
        title={!props.propiedad ? "Nueva propiedad" : "Modificar propiedad"}
        subtitle={!props.propiedad ? "Creando una nueva propiedad de artículos en el sistema" : ("Modificando propiedad: " + props.propiedad.Nombre)}
        onClose={props.onClose}
    >
        <Propiedad modal={true} {...props}></Propiedad>
    </ModalBase>
}