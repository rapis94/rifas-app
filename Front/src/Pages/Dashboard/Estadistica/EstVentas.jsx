import { useCallback, useContext, useEffect, useState } from "react";
import { Tt1, Tt3 } from "../../../components/layout/titles";
import { LoginContext } from "../../../context/LoginContext";
import api from "../../../network/api";
import CategoriaSelect from "../../../components/Categoria/ModalSelect";
import ButtonCustom from "../../../components/formElements/Button";
import useDataManager from "../../../components/system/DataManager/dataManager";
import { EraserIcon, Search } from "lucide-react";
import Swal from "sweetalert2";
import InputCustom from "../../../components/formElements/Input";
import { transformDateSQL } from "../../../hooks/useGetData";


export default function EstadisticasVentas({ }) {
    const { user } = useContext(LoginContext);
    const [filters, setFilters] = useState({
        idCategoria: ""
    });

    const [pagina, setPagina] = useState(1);
    const [elementosPorPagina, setElementosPorPagina] = useState(10);
    const [articulos, setArticulos] = useState([]);
    const [total, setTotal] = useState(0);
    const [modalCategoria, setModalCategoria] = useState(false);
    const cargaInicial = async () => {
        const response = await api.post("/admin/estadistica/ventas", { ...filters, ...dataEff })
        if (!response.ok)
            return Swal.fire("Error", "Error al cargar el stock valorado", "error")
        setArticulos(response.data.articulos)
        setTotal(response.data.total)
    }

    const dataRender = useDataManager({
        datos: articulos,
        deps: [filters],
        pagina,
        filtro: useCallback((articulo) => {

            return true

        }, [filters]),
        elementosPorPagina,
    })
    const [data, setData] = useState({});
    const [dataEff, setDataEff] = useState({});
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user, filters, dataEff]);
    const sendSearch = (e) => {
        e.preventDefault();
        setDataEff({ ...data })
    }
    return <div className="entrarIzq w-full gap-4 mt-4 p-4">
        <div className="col-span-full">
            <Tt1>Estadisticas de Ventas</Tt1>
            <p className="text-xs md:text-sm text-gray-600">Aquí podrá visualizar las ventas de los articulos del sistema en los periodos que seleccione</p>
        </div>
        {filters.idCategoria && <Tt3>{filters?.nombrePadre && <b>{filters.nombrePadre}/</b>}{filters.nombreCategoria}</Tt3>}
        <ButtonCustom
            onClick={!filters.idCategoria ?
                () => setModalCategoria(true) :
                () => setFilters(prev => ({ ...prev, idCategoria: "" }))}
            className={(filters.idCategoria ? "bg-red-600" : "") + " mt-4"}

        >
            {filters.idCategoria ? <EraserIcon size={16}></EraserIcon> : null}
            {filters.idCategoria ? filters.nombreCategoria : "Seleccionar categoría"}
        </ButtonCustom>
        <div className="flex flex-wrapjustify-center md:justify-between items-center">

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
                <ButtonCustom className="mt-4 px-4"><Search></Search></ButtonCustom>
            </form>
        </div>

        <div className={`w-full gap-2 overflow-auto text-xs md:text-sm mt-4`}>
            <table className="w-full min-w-[600px]"  >
                <thead>
                    <tr className="text-left border-b border-gray-300">
                        <th>#</th>
                        <th>Nombre</th>
                        <th>Categoria</th>
                        <th>Cantidad</th>
                        <th>Costo</th>
                        <th>Invertido</th>
                        <th>Precio</th>
                        <th>Venta</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {articulos.map((c, i) => {
                        return <tr key={c.id} className={(i % 2 ? " bg-gray-100" : "") + " p-2"}>
                            <td className="px-2">{c.id} </td>
                            <td>{c.Nombre} </td>
                            <td>{c.nombrePadre}/{c.nombreCategoria} </td>
                            <td>{c.cantidad} </td>
                            <td>$ {c.precioCosto} </td>
                            <td>$ {c.totalCosto} </td>
                            <td>$ {c.precioVenta} </td>
                            <td>$ {c.totalVenta} </td>

                        </tr>

                    })}
                </tbody>
            </table>


        </div>

        <div className="w-full text-right">
            <Tt1>Total de Inversión {filters.idCategoria ? "en " + filters.nombreCategoria : ""}: $ {total.totalCosto}</Tt1>
            <Tt1>Total de Ventas {filters.idCategoria ? "en " + filters.nombreCategoria : ""}: $ {total.totalVenta}</Tt1>
        </div>
        <p className="text-red-600 mt-4">(*) El total de inversión está basado en el ultimo precio ingresado como "Costo" en el artículo, por lo tanto es una estimación. para valores exactos consulte inversiones</p>
        <p className="text-red-600 mt-4">(*) El total de ventas está basado en el precio ingresado en cada venta en particular como "Precio Venta" en el momento de cierre de la misma, por lo tanto es exacto</p>
        <div className="h-[150px]"></div>

        {modalCategoria && <CategoriaSelect onClose={() => setModalCategoria(false)}
            onSelect={(cat) => {
                setModalCategoria(false);
                setFilters(prev => ({ ...prev, idCategoria: cat.id, nombreCategoria: cat.Nombre }));
                cargaInicial();

            }}
        ></CategoriaSelect>}
    </div>
}