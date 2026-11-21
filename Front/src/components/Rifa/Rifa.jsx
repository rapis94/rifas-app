import { CircleQuestionMark, Home, User } from "lucide-react";
import InputCustom from "../formElements/Input";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import Swal from "sweetalert2";
import api from "../../network/api";
import { NavLink } from "react-router-dom";
import { ModalPremios } from "../Articulo/PremioSelect";

export default function Rifa({ rifa = null, onSucces = () => { }, onClose = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState({ ...rifa } || {
        Nombre: "",
        fecha_sorteo: "",
        numeros: "",
        precio: "",
        premio: null,
        idPremio: "",
        descr: "",
    });

    const load = async () => {
        const result = await api.post("/admin/premio/load", { id: data.idPremio });
        setData(prev => ({ ...prev, premio: result.data.articulo }))
    }

    const [showPremios, setShowPremios] = useState(false);
    const send = async (e) => {
        e.preventDefault();
        try {
            console.log(rifa);
            console.log(data);
            if (rifa && rifa.numeros != data.numeros) {
                const { isConfirmed } = await Swal.fire({
                    title: "Atención!",
                    text: "Estás a punto de modificar la cantidad de números de una rifa, ¿Estas seguro?",
                    showCancelButton: true,
                    icon: "warning"
                })
                if (!isConfirmed)
                    return
            }
            const response = await api.post(rifa ? "/admin/rifas/update" : "/admin/rifas/add", { ...data });
            if (!response?.data?.exito) {
                Swal.fire("Error", "Hubo un error en el servidor al ingresar el rifa", "error")
                return
            }
            Swal.fire("Éxito", !rifa ? "Rifa ingresado con éxito" : "Rifa actualizado con éxito", "success")
            onSucces();

        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar el rifa", "error");
        }
    }

    const deletePremio = () => {
        setData(prev => ({
            ...prev,
            premio: null,
            idPremio: null
        }))
    }

    useEffect(() => {
        if (data.idPremio && !data?.premio) {
            load();
        }
    }, [rifa])

    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    return <div>
        <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[800px] m-auto" onSubmit={send}>
            {!modal && <div className="col-span-full w-full">
                <Tt3 className=" text-center mt-4">Nuevo rifa</Tt3>
                <div>
                    <NavLink to="/dashboard/"><ButtonCustom><Home size={16}></Home>Volver al inicio</ButtonCustom></NavLink>
                </div>
            </div>}
            {/*  <div className="w-full bg-blue-300 col-span-full px-4 py-4 rounded-2xl gap-4 flex">
            <CircleQuestionMark className="text-white inline-block"></CircleQuestionMark> <p className="text-gray-700 "><b>Consejo:</b> Asegúrese de guardar un celular con acceso a Whatsapp</p>
        </div> */}
            <InputCustom label="Nombre" required name="Nombre" value={data.Nombre} onChange={onChange}></InputCustom>
            <InputCustom label="Fecha del sorteo" required name="fecha_sorteo" type="date" value={data.fecha_sorteo} onChange={onChange}></InputCustom>
            <InputCustom label="Cantidad de Numeros" name="numeros" type="number" value={data.numeros} onChange={onChange}></InputCustom>
            <ButtonCustom type="button" className={"mt-4" + (data?.premio ? " bg-green-600" : "")} onClick={!data?.premio ? () => setShowPremios(true) : () => deletePremio()}>{data.premio ? data.premio.Nombre : "Seleccionar premio"}</ButtonCustom>
            <InputCustom label="Precio" name="precio" type="number" value={data.precio} onChange={onChange}></InputCustom>
            <div></div>
            <div></div>
            <ButtonCustom>Guardar</ButtonCustom>
        </form>
        {showPremios && <ModalPremios onClose={() => setShowPremios(false)} onSelect={(premio) => { setData(prev => ({ ...prev, premio, idPremio: premio.id })); setShowPremios(false) }}></ModalPremios>}
    </div>
}

export function ModalRifa({ ...props }) {
    console.log(props)
    return <ModalBase
        icon={<User></User>}
        title={!props.rifa ? "Nueva Rifa" : "Modificar Rifa"}
        subtitle={!props.rifa ? "Creando un nuevo rifa en el sistema" : ("Modificando rifa: " + props.rifa.Nombre)}
        onClose={props.onClose}
    >
        <Rifa modal={true} {...props}></Rifa>
    </ModalBase>
}