import { Pencil, PhoneOutgoing, PlusCircle, Search, User, User2 } from "lucide-react";
import ModalBase from "../layout/BaseModal";
import InputCustom from "../formElements/Input";
import api, { server } from "../../network/api";
import { useCallback, useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import ButtonCustom from "../formElements/Button";
import Usuario, { ModalUsuario } from "./Vendedor";
import useDataManager from "../system/DataManager/dataManager";
import Pager from "../system/DataManager/Pager";

export default function UsuarioSelect({ onSelect = null, onClose = () => { } }) {
    const { user } = useContext(LoginContext);
    const [usuarios, setUsuarios] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedUsuario, setSelectedUsuario] = useState(null);
    const cargaInicial = async () => {
        const response = await api.post("/admin/usuario/list", { search });
        if (!response?.data) {
            setUsuarios([]);
            return;
        }
        setUsuarios(response.data);

    }
    const select = (c) => {
        if (onSelect) {
            onSelect(c);
            return
        }
        setSelectedUsuario(c)
    }
    const [pagerConf, setPagerConf] = useState({
        pagina: 1,
        elementos: 10
    })
    const dataRender = useDataManager({
        datos: usuarios,
        pagina: pagerConf.pagina,
        filtro: useCallback((compra) => {

            return true;
        }, [search]),
        elementosPorPagina: pagerConf.elementos,
    });
    const [modal, setModal] = useState(false);
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    const tipos = ["", "Adminsitrador", "Operador", "Vendedor"];

    return <div className="p-4 m-auto text-xs md:text-sm">
        <div className="w-full grid grid-cols-[1fr_125px]  gap-4">
            <InputCustom icon={<Search size={14}></Search>} label="Buscar" placeHolder="Nombre, telefono o documento"></InputCustom>
            <ButtonCustom className="mt-4" onClick={() => setModal(true)}> <PlusCircle size={14}></PlusCircle>Nuevo usuario</ButtonCustom>
        </div>
        <Pager total={dataRender.total} pagerConf={pagerConf} setPagerConf={setPagerConf} ></Pager>

        <div className="w-full border-gray-300 p-2 rounded-lg shadow-lg mt-4">
            <table className="w-full rounded-lg overflow-hidden">
                <thead className="bg-blue-600 text-white text-left [&_th]:p-2 ">
                    <tr>
                        <th>#</th>
                        <th></th>
                        <th>Usuario</th>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Email</th>
                        <th>Tipo</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody className="[&_td]:p-2">
                    {dataRender.salida.map(c => <tr className="hover:bg-blue-300 cursor-pointer" onClick={() => { select(c); onClose(); }} key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.profPic ? <img width={56} src={user ? server : "" + "/fotos/profile" + c.profPic}></img> : <div className="p-4 rounded-full w-[56px] bg-gray-200"><User2></User2></div>}</td>
                        <td>{c.Nombre}</td>
                        <td>{c.fullNombre}</td>
                        <td><ButtonCustom className="bg-green-600 w-[120px] justify-between cursor-pointer" onClick={(e) => { e.stopPropagation(); window.open("https://wa.me/598" + c.telefono) }} >{c.telefono} <PhoneOutgoing size={14}></PhoneOutgoing> </ButtonCustom></td>
                        <td>{c.email}</td>
                        <td>{tipos[c.tipoUsuario]}</td>
                        <td><button type="button" onClick={(e) => { setSelectedUsuario(c); e.stopPropagation(); }} className="bg-white hover:scale-[1.2] p-1 rounded-lg shadow-lg border border-gray-300"><Pencil size={14}></Pencil></button></td>
                    </tr>)}
                </tbody>
            </table>

            {modal && <ModalUsuario usuario={selectedUsuario} onClose={() => { setModal(false); setSelectedUsuario(false) }} onSucces={() => { cargaInicial(); setSelectedUsuario(false); setModal(false) }}></ModalUsuario>}
            {selectedUsuario && <ModalUsuario usuario={selectedUsuario} onClose={() => { setSelectedUsuario(false) }} onSucces={() => { cargaInicial(); setSelectedUsuario(false); }}></ModalUsuario>}
        </div>
    </div>
}

export function ModalUsuarioSelect({ ...props }) {
    return <ModalBase
        icon={<User></User>}
        title="Seleccionar usuario"
        subtitle="Seleccione un usuario del listado"
        width="100%"
        maxWidth="980px"
        onClose={props.onClose}
        height="95vh"
    >
        <UsuarioSelect {...props}></UsuarioSelect>
    </ModalBase>
}