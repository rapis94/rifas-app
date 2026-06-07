import { Package2, PlusCircle } from "lucide-react";
import ModalBase from "../layout/BaseModal";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import { Collapse, ItemCollapse } from "../formElements/Collapse";
import ButtonCustom from "../formElements/Button";
import api from "../../network/api";
import { ModalCategoria } from "./Categoria";

export default function CategoriaSelect({ onSelect, onClose }) {
    const { user } = useContext(LoginContext);
    const [add, setAdd] = useState(false);
    const [categorias, setCategorias] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseCat = await api.post("/admin/categoria/list");
            if (!responseCat.ok)
                throw Error("No se pudo cargar categorías");
            setCategorias(responseCat.data.categorias);
        } catch (error) {
            console.error(error);
        }

    }

    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])

    return <ModalBase
        height="90vh"
        width="100%"
        maxWidth="1000px"
        icon={<Package2></Package2>}
        onClose={onClose}
        title="Categoria de artículo"
        subtitle="Seleccion una de las Categorias disponibles"
    >
        <div className="w-full h-full overflow-auto">
            <div className="p-2 mb-3 flex justify-end">
                <ButtonCustom onClick={()=>setAdd(true)}><PlusCircle size={14}></PlusCircle> Agregar categoría</ButtonCustom>
            </div>
            {categorias.map(c => {
                return <Collapse key={c.id} label={<div className="w-full flex justify-between"><span>{c.Nombre} {c.hijos.length > 0 ? <i className="font-normal text-gray-400">(click para ver mas)</i> : ""}</span> <ButtonCustom onClick={() => { onSelect(c); onClose(); }} className="bg-green-600">Seleccionar</ButtonCustom></div>}>
                    {c?.hijos && c.hijos.map(h => <ItemCollapse className="flex justify-between" key={h.id} >{h.Nombre} <ButtonCustom onClick={() => { onSelect(h); onClose(); }} className="bg-green-600">Seleccionar</ButtonCustom></ItemCollapse>)}
                </Collapse>
            })}


        </div>
        {add && <ModalCategoria onSuccess={cargaInicial} onClose={()=>setAdd(false)}></ModalCategoria>}
            
    </ModalBase>
}