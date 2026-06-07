import { useContext, useEffect, useState } from "react";
import SelectCustom from "../formElements/Select";
import { getTodayLocal, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { Tt3, Tt4 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import ClienteSelect, { ModalClienteSelect } from "../Cliente/ClienteSelect";
import { BadgeDollarSign, Eraser, Eye, PlusCircle, ShoppingBag, ShoppingCart, Trash, X } from "lucide-react";
import InputCustom from "../formElements/Input";
import TextAreaCustom from "../formElements/TextArea";
import ArticulosSelect, { ModalSelect } from "../Articulo/ArticulosSelect";
import ModalBase from "../layout/BaseModal";
import HistorialStock from "../Articulo/HistorialStock";

export default function Caja({ caja = null, onClose = () => { }, onSuccess = () => { } }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState({
        saldo_inicial: 0,
        observaciones: "",
    });


    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const sendCaja = async (e) => {
        e.preventDefault();
        try {

            const response = await api.post("/admin/caja/add", { ...data });
            if(response?.data?.caja){
                return Swal.fire("Atención", "Ya hay una caja abierta", "warning");
            }
            if (!response?.data?.exito)
                return Swal.fire("Error", "Hubo un error al ingresar la caja", "error")
           
            Swal.fire("Éxito", "Caja ingresada con éxito", "success");
            onSuccess();
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar la caja", "error")
        }
    }
    return <ModalBase
        icon={<BadgeDollarSign></BadgeDollarSign>}
        title={caja ? "Modificando caja" : "Nueva Caja"}
        subtitle="Modificando datos en caja"
        onClose={onClose}
    >
        <form onSubmit={sendCaja} className="entrarIzq w-full gap-2 border-gray-300 shadow-md p-1 md:p-4  place-items-center text-xs md:text-normal">
            <Tt3 className="col-span-full">Información de caja</Tt3>

            <InputCustom label="Saldo Inicial" icon="$" name="saldo_inicial" value={data.saldo_inicial} onChange={onChange}></InputCustom>
            <TextAreaCustom label="Observaciones" name="observaciones" value={data.observaciones} onChange={onChange} wrapperClass="col-span-full"></TextAreaCustom>
            <ButtonCustom>Guardar</ButtonCustom>
        </form>
    </ModalBase>
}