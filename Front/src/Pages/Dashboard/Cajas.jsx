import { BadgeDollarSign, Ban, CameraOff, Check, ChevronLeftCircle, Eye, MessageCircleDashed, MessageCircleMore, MessageCircleReply, MessageSquareDot, Package, Pencil, PhoneOutgoing, PictureInPicture2, PlusCircle, Search, ShoppingBag, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../../components/formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../../components/layout/titles";
import { ENUMTipos, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import Visualizer from "../../components/system/Visualizer";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import InputCustom from "../../components/formElements/Input";
import Caja from "../../components/Caja/Caja";
import ModalBase from "../../components/layout/BaseModal";
import { VerCajaModal } from "../../components/Caja/VerCaja";
import useDataManager from "../../components/system/DataManager/dataManager";
import Pager from "../../components/system/DataManager/Pager";

export default function Cajas() {
    const { user } = useContext(LoginContext);
    const [comentarios, setComentarios] = useState(null);
    const [cajas, setCajas] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseProp = await api.post("/admin/caja/list", { ...data });
            if (!responseProp.ok)
                throw Error("No se pudo cargar cajas");
            setCajas(responseProp.data.cajas);
        } catch (error) {
            console.error(error);
        }

    }
    const [newCaja, setNewCaja] = useState(false);
    const [data, setData] = useState({});
    const [dataEff, setDataEff] = useState({});
    const [selectedCaja, setSelectedCaja] = useState(null);
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])

    const sendSearch = (e) => {
        e.preventDefault();
        setDataEff({ ...data })
        cargaInicial();
    }
    const [pagerConf, setPagerConf] = useState({
        pagina: 1,
        elementos: 10
    })
    const dataRender = useDataManager({
        datos: cajas,
        pagina: pagerConf.pagina,
        filtro: useCallback((compra) => {

            return true;
        }, [data]),
        elementosPorPagina: pagerConf.elementos,
    });

    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4 mt-4 p-4">
        <div className="w-full">
            <Tt3 className="text-2xl">Cajas</Tt3>
            <p className="text-gray-600">Gestionar las cajas de los artículos manera eficiente mejora la experiencia de usuario.</p>
        </div>
        <div className="flex gap-4 items-center flex-wrap justify-end w-full">
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/articulos")}><Package size={15}></Package> Ir a artículos</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/ventas")}><ShoppingBag size={15}></ShoppingBag> Ir a ventas</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/compras")}><ShoppingBag size={15}></ShoppingBag> Ir a compras</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/cajas/view")}><Package size={15}></Package> Ir a caja abierta</ButtonCustom>
        </div>

        <div className="font-medium" onClick={() => { setData({ desde: false, hasta: false }); setDataEff({}); cargaInicial(); }}>
            Viendo: Cajas
            {dataEff?.desde && " desde " + transformDateSQL(dataEff.desde)}
            {dataEff?.hasta && " hasta " + transformDateSQL(dataEff.hasta)}&nbsp;
            {!dataEff?.hasta && !dataEff?.desde ? " de hoy" : <a className="text-red-600">x</a>}
        </div>
        <form className="flex flex-col md:flex-row md:justify-center gap-4 md:items-center w-full" onSubmit={sendSearch}>
            <b className="mt-4">Fitrar: </b>
            <InputCustom type="date" value={data.desde} onChange={(e) => setData({ desde: e.target.value })} label="Desde"></InputCustom>
            <InputCustom type="date" value={data.hasta} onChange={(e) => setData({ hasta: e.target.value })} label="Hasta"></InputCustom>
            <ButtonCustom className="mt-4 px-4"><Search></Search></ButtonCustom>
        </form>
        <Pager total={dataRender.total} pagerConf={pagerConf} setPagerConf={setPagerConf} ></Pager>

        <div className={`w-full gap-2 overflow-auto text-xs md:text-sm`}>
            <table className="w-full min-w-[600px]"  >
                <thead>
                    <tr className="text-left border-b border-gray-300">
                        <th>Fecha</th>
                        <th>Cierre</th>
                        <th>Saldo Inicial</th>
                        <th>Saldo/Cierre</th>
                        <th>Observaciones</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cajas.map((c, i) => {
                        return <tr key={c.id} className={(i % 2 ? " bg-gray-100" : "") + " [&_td]:p-2"}>
                            <td>{transformDateSQL(c.fecha)} </td>
                            <td>{c.cierre ? transformDateSQL(c.cierre) : <b className="text-green-600">Abierta</b>}</td>
                            <td>$ {c.saldo_inicial} </td>
                            <td>$ {c.saldo} </td>
                            <td><ButtonCustom onClick={() => setComentarios(<VerObs comentarios={c.observaciones} onClose={() => setComentarios(null)}></VerObs>)}><MessageCircleMore size={14}></MessageCircleMore></ButtonCustom></td>
                            <td>
                                <ButtonCustom className="bg-white border-gray-300 !text-black shadow-md" onClick={c.cierre ? () => setSelectedCaja(c) : () => navigator("/dashboard/cajas/view")}> <Eye size={15}></Eye> </ButtonCustom>
                            </td>
                        </tr>

                    })}
                </tbody>
            </table>

        </div>
        {comentarios}
        <div className="h-[150px]"></div>

        {selectedCaja && <VerCajaModal caja={selectedCaja} onSuccess={() => { cargaInicial(); }} onClose={() => { setSelectedCaja(null) }}></VerCajaModal>}
        {newCaja && <Caja onSuccess={() => { cargaInicial(); setNewCaja(null) }} onClose={() => { setNewCaja(null) }}></Caja>}
        <FloatButtonContainer>
            <FloatButton className=" flex gap-2" onClick={() => setNewCaja(true)}>
                <PlusCircle></PlusCircle> Caja
            </FloatButton>
        </FloatButtonContainer>
    </div>
}

export function VerObs({ comentarios = "[]", onClose }) {
    const json = JSON.parse(comentarios);
    return <ModalBase
        icon={<MessageCircleMore></MessageCircleMore>}
        title="Comentarios de la venta"
        subtitle=""
        onClose={onClose}
    >
        <div className="w-full">
            {json.map(c => <p className="p-4 border border-gray-300 shadow-lg mb-3 w-full">{c}</p>)}
        </div>

    </ModalBase>
}