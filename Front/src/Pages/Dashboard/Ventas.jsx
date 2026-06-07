import { Ban, CameraOff, Check, ChevronLeftCircle, Eye, MessageCircleDashed, MessageCircleReply, MessageSquareDot, Package, Pencil, PhoneOutgoing, PictureInPicture2, PlusCircle, Search, ShoppingBag, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../../components/formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../../components/layout/titles";
import { ENUMTipos, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import Visualizer from "../../components/system/Visualizer";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import { Collapse, ItemCollapse } from "../../components/formElements/Collapse";
import { VerVentaModal } from "../../components/Venta/Venta";
import InputCustom from "../../components/formElements/Input";
import useDataManager from "../../components/system/DataManager/dataManager";
import Pager from "../../components/system/DataManager/Pager";

export default function Ventas() {
    const { user } = useContext(LoginContext);

    const [grid, setGrid] = useState("grid-cols-1");
    const [ventas, setVentas] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseProp = await api.post("/admin/venta/list", { ...data });
            if (!responseProp.ok)
                throw Error("No se pudo cargar ventas");
            setVentas(responseProp.data.ventas);
        } catch (error) {
            console.error(error);
        }

    }
    const [data, setData] = useState({});
    const [dataEff, setDataEff] = useState({});
    const [selectedVenta, setSelectedVenta] = useState(null);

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
    const [search, setSearch] = useState("");
    const dataRender = useDataManager({
        datos: ventas,
        pagina: pagerConf.pagina,
        filtro: useCallback((venta) => {
            if (search) {
                return venta.Nombre
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) || venta.telefono
                        ?.toLowerCase()
                        .includes(search.toLowerCase()) || venta.nombreVendedor
                            ?.toLowerCase()
                            .includes(search.toLowerCase())
            }
            return true;
        }, [search]),
        elementosPorPagina: pagerConf.elementos,
    });


    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4 mt-4 p-4">
        <div className="w-full">
            <Tt3 className="text-2xl">Ventas</Tt3>
            <p className="text-gray-600">Gestionar las ventas de los artículos manera eficiente mejora la experiencia de usuario.</p>
        </div>
        <div className="flex gap-4 items-center flex-wrap justify-end w-full">
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/cajas/")}><Package size={15}></Package> Ir a cajas</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/cajas/view")}><Package size={15}></Package> Ir a caja abierta</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/articulos")}><Package size={15}></Package> Ir a artículos</ButtonCustom>
            <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700" onClick={() => navigator("/dashboard/compras")}><ShoppingBag size={15}></ShoppingBag> Ir a compras</ButtonCustom>
        </div>

        <div className="flex w-full flex-wrap justify-center md:justify-between items-center">
            <div className="flex gap-2 items-center">
                <InputCustom label="Buscar en resultados..." onChange={(e) => setSearch(e.target.value)} value={search} placeHolder="Nombre, telefono, vendedor"></InputCustom>
                <ButtonCustom className="mt-4 p-2"><Search></Search></ButtonCustom>
            </div>
            <div className="font-medium mt-4" onClick={() => { setData({ desde: false, hasta: false }); setDataEff({}); cargaInicial(); }}>
                Viendo: Ventas
                {dataEff?.desde && " desde " + transformDateSQL(dataEff.desde)}
                {dataEff?.hasta && " hasta " + transformDateSQL(dataEff.hasta)}&nbsp;
                {!dataEff?.hasta && !dataEff?.desde ? " de hoy" : <a className="text-red-600">x</a>}
            </div>
            <form className="flex flex-col md:flex-row md:justify-center gap-4 md:items-center" onSubmit={sendSearch}>
                <b className="mt-4">Fitrar: </b>
                <InputCustom type="date" value={data.desde} onChange={(e) => setData({ desde: e.target.value })} label="Desde"></InputCustom>
                <InputCustom type="date" value={data.hasta} onChange={(e) => setData({ hasta: e.target.value })} label="Hasta"></InputCustom>
                <ButtonCustom className="mt-4 p-2"><Search></Search></ButtonCustom>
            </form>
        </div>
        <Pager total={dataRender.total} pagerConf={pagerConf} setPagerConf={setPagerConf} ></Pager>
        <div className={`w-full gap-2 overflow-auto text-xs md:text-sm  h-[100vh]`}>
            <table className="w-full min-w-[600px]"  >
                <thead>
                    <tr className="text-left border-b border-gray-300">
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Total</th>
                        <th>Vendedor</th>
                        <th>Estado</th>
                        <th>Ver</th>
                    </tr>
                </thead>
                <tbody>
                    {dataRender.salida.map((c, i) => {
                        return <tr key={c.id} className={(i % 2 ? " bg-gray-100" : "") + " p-2" + (c.idCaja ? "" : " !bg-orange-200") + (c.cancelada ? " line-through !text-gray-500" : "")}>
                            <td className="px-2">{transformDateSQL(c.fecha)} </td>
                            <td><div className="flex gap-4 items-center w-full justify-between pr-4">{c.Nombre} <ButtonCustom onClick={() => window.open("https://wa.me/598" + c.telefono)} className="bg-green-600 !p-1"><PhoneOutgoing></PhoneOutgoing>{c.telefono}</ButtonCustom></div> </td>
                            <td>$ {c.total} </td>
                            <td>{c.nombreVendedor} </td>
                            <td className="py-4">
                                {c.idCaja ? "Pago" : "Pendiente"}
                            </td>
                            <td>
                                <ButtonCustom className="bg-white border-gray-300 !text-black shadow-md" onClick={() => setSelectedVenta(c)}> <Eye size={15}></Eye> </ButtonCustom>
                            </td>
                        </tr>

                    })}
                </tbody>
            </table>

        </div>
        <div className="h-[150px]"></div>

        {selectedVenta && <VerVentaModal onSelectV={(a) => { setSelectedVenta({ Nombre: a.Nombre, id: a.idVenta, fecha: a.fecha }); }} venta={selectedVenta} onSuccess={() => { cargaInicial(); }} onClose={() => { setSelectedVenta(null) }}></VerVentaModal>}
        <FloatButtonContainer>
            <FloatButton onClick={() => {
                navigator("/dashboard/ventas/add")
            }}>
                <PlusCircle></PlusCircle>
            </FloatButton>
        </FloatButtonContainer>
    </div>
}