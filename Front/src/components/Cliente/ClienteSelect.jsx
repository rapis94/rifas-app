import { Pencil, PhoneOutgoing, PlusCircle, Search, User } from "lucide-react";
import ModalBase from "../layout/BaseModal";
import InputCustom from "../formElements/Input";
import api from "../../network/api";
import { useCallback, useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import ButtonCustom from "../formElements/Button";
import Cliente, { ModalCliente } from "./Cliente";
import Pager from "../system/DataManager/Pager";
import useDataManager from "../system/DataManager/dataManager";
import { transformDateSQL } from "../../hooks/useGetData";

export default function ClienteSelect({ onSelect = null, onClose = () => { } }) {
    const { user } = useContext(LoginContext);
    const [clientes, setClientes] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCliente, setSelectedCliente] = useState(null);
    const cargaInicial = async () => {
        const response = await api.post("/admin/cliente/list", { search });
        if (!response?.data?.clientes) {
            setClientes([]);
            return;
        }
        setClientes(response.data.clientes);

    }
    const select = (c) => {
        if (onSelect) {
            onSelect(c);
            return
        }
        setSelectedCliente(c)
    }
    const [modal, setModal] = useState(false);
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    const [pagerConf, setPagerConf] = useState({
        pagina: 1,
        elementos: 10
    })
    const dataRender = useDataManager({
        datos: clientes,
        pagina: pagerConf.pagina,
        filtro: useCallback((compra) => {

            return true;
        }, [search]),
        elementosPorPagina: pagerConf.elementos,
    });

    return <div className="max-w-[800px] m-auto text-xs md:text-sm">
        <div className="w-full grid grid-cols-[1fr_125px]  gap-4">
            <InputCustom icon={<Search size={14}></Search>} label="Buscar" placeHolder="Nombre, telefono o documento"></InputCustom>
            <ButtonCustom className="mt-4" onClick={() => setModal(true)}> <PlusCircle size={14}></PlusCircle>Nuevo cliente</ButtonCustom>
        </div>
        <Pager total={dataRender.total} pagerConf={pagerConf} setPagerConf={setPagerConf} ></Pager>

        <div className="w-full border-gray-300 p-2 rounded-lg shadow-lg mt-4">
            <table className="w-full rounded-lg overflow-hidden">
                <thead className="bg-blue-600 text-white text-left [&_th]:p-2 ">
                    <tr>
                        <th>#</th>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                        <th>Última compra</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody className="[&_td]:p-2">
                    {dataRender.salida.map(c => <tr className="hover:bg-blue-300 cursor-pointer" onClick={() => { select(c); onClose(); }} key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.Nombre}</td>
                        <td><ButtonCustom className="bg-green-600 w-[120px] justify-between cursor-pointer" onClick={(e) => { e.stopPropagation(); window.open("https://wa.me/598" + c.telefono) }} >{c.telefono} <PhoneOutgoing size={14}></PhoneOutgoing> </ButtonCustom></td>
                        <td>{c.direccion}</td>
                        <td>{transformDateSQL(c.fechaVenta)}</td>
                        <td><button type="button" onClick={(e) => { setSelectedCliente(c); e.stopPropagation(); }} className="bg-white hover:scale-[1.2] p-1 rounded-lg shadow-lg border border-gray-300"><Pencil size={14}></Pencil></button></td>
                    </tr>)}
                </tbody>
            </table>

            {modal && <ModalCliente cliente={selectedCliente} onClose={() => { setModal(false); setSelectedCliente(false) }} onSucces={() => { cargaInicial(); setSelectedCliente(false); setModal(false) }}></ModalCliente>}
            {selectedCliente && <ModalCliente cliente={selectedCliente} onClose={() => { setSelectedCliente(false) }} onSucces={() => { cargaInicial(); setSelectedCliente(false); }}></ModalCliente>}
        </div>
    </div>
}

export function ModalClienteSelect({ ...props }) {
    return <ModalBase
        icon={<User></User>}
        title="Seleccionar cliente"
        subtitle="Seleccione un cliente del listado"
        width="100%"
        maxWidth="980px"
        onClose={props.onClose}
        height="95vh"
    >
        <ClienteSelect {...props}></ClienteSelect>
    </ModalBase>
}