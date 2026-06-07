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

export default function Categoria({ categoria = null, onClose = () => { }, onSuccess = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);

    const [data, setData] = useState(categoria || {
        Nombre: "",
        idPadre: null,
    })
    const [categorias, setCategorias] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseCat = await api.post("/admin/categoria/list", { soloPadres: true });
            if (!responseCat.ok)
                throw Error("No se pudo cargar categorías");
            setCategorias(responseCat.data.categorias);
        } catch (error) {
            console.error(error);
        }

    }

    const send = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(categoria ? "/admin/categoria/update":"/admin/categoria/add", { ...data });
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
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    return <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq">
        {!modal && <div className="w-full max-w-[800px]">
            <Tt1>{!categoria ? "Nueva categoria" : "Modificar categoria"}</Tt1>
            <Tt3 className="text-gray-400">{!categoria ? "Creando una nueva categoria de artículos en el sistema" : ("Modificando categoria" + categoria.Nombre)}</Tt3>
        </div>}
        <form className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-1" onSubmit={send}>
            <InputCustom label="Nombre" onChange={handleChange} name="Nombre" value={data.Nombre}></InputCustom>
            <SearchBox2 label="Subcategoría de..."
                onSelect={(categoria) => {
                    setData(prev => ({
                        ...prev,
                        padre: categoria,
                        idPadre: categoria.id
                    }))
                }}
                onClean={() => {
                    setData(prev => ({
                        ...prev,
                        padre: null,
                        idPadre: null
                    }))
                }}
                value={categoria?.padre ? categoria?.padre?.Nombre || categoria.padre : ""}
                data={categorias} propsToShow={["Nombre"]}
                matchList={["Nombre"]}
                placeholder={"Ninguna"}
                icon={"$"}>

            </SearchBox2>
            <div className="h-[50px]"></div>
            <div className="w-full mt-16 flex justify-end col-span-full">
                <ButtonCustom className="w-full max-w-[200px] justify-center">Guardar</ButtonCustom>
            </div>
        </form>
    </div >
}

export function ModalCategoria({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<Grid2X2></Grid2X2>}
        title={!props.categoria ? "Nueva categoria" : "Modificar categoria"}
        subtitle={!props.categoria ? "Creando una nueva categoria de artículos en el sistema" : ("Modificando categoria: " + props.categoria.Nombre)}
        onClose={props.onClose}
    >
        <Categoria modal={true} {...props}></Categoria>
    </ModalBase>
}