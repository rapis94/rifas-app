import { useCallback, useContext, useEffect, useState } from "react";
import { Tt1, Tt3 } from "../../../components/layout/titles";
import { LoginContext } from "../../../context/LoginContext";
import api from "../../../network/api";
import CategoriaSelect from "../../../components/Categoria/ModalSelect";
import ButtonCustom from "../../../components/formElements/Button";
import useDataManager from "../../../components/system/DataManager/dataManager";
import { EraserIcon } from "lucide-react";
import Swal from "sweetalert2";

export default function StockValorado({ }) {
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
        const response = await api.post("/admin/estadistica/stock-valorado", { ...filters })
        if (!response.ok)
            return Swal.fire("Error", "Error al cargar el stock valorado", "error")
        setArticulos(response.data.articulos)
        setTotal(response.data.total.total)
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
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user, filters]);
    return <div className="entrarIzq w-full gap-4 mt-4 p-4">
        <div className="col-span-full">
            <Tt1>Stock Valorado</Tt1>
            <p className="text-xs md:text-sm text-gray-600">Visualice el valor actual de su Stock en base a los costos definidos actualmente en la mercadería. Utilice los filtros para obtener información mas específica.</p>
            <ButtonCustom
                onClick={!filters.idCategoria ?
                    () => setModalCategoria(true) :
                    () => setFilters(prev => ({ ...prev, idCategoria: "" }))}
                className={(filters.idCategoria ? "bg-red-600" : "") + " mt-4"}

            >
                {filters.idCategoria ? <EraserIcon size={16}></EraserIcon> : null}
                {filters.idCategoria ? filters.nombreCategoria : "Seleccionar categoría"}
            </ButtonCustom>

            {filters.idCategoria && <Tt3>{filters?.nombrePadre && <b>{filters.nombrePadre}/</b>}{filters.nombreCategoria}</Tt3>}
            <div className={`w-full gap-2 overflow-auto text-xs md:text-sm mt-4`}>
                <table className="w-full min-w-[600px]"  >
                    <thead>
                        <tr className="text-left border-b border-gray-300">
                            <th>#</th>
                            <th>Nombre</th>
                            <th>Categoria</th>
                            <th>Stock</th>
                            <th>Costo</th>
                            <th>Total Stock</th>
                            <th>Precio</th>
                            <th>Valorado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articulos.map((c, i) => {
                            return <tr key={c.id} className={(i % 2 ? " bg-gray-100" : "") + " p-2"}>
                                <td className="px-2">{c.id} </td>
                                <td>{c.Nombre} </td>
                                <td>{c.nombrePadre}/{c.nombreCategoria} </td>
                                <td>{c.stock} </td>
                                <td>$ {c.precioCosto} </td>
                                <td>$ {c.valorado} </td>
                                <td>$ {c.precioVenta} </td>
                                <td>$ {c.precioVenta * c.stock} </td>

                            </tr>

                        })}
                    </tbody>
                </table>


            </div>
            <div className="w-full text-right">
                <Tt1>Total {filters.idCategoria ? "en "+filters.nombreCategoria : ""}: $ {total}</Tt1>
            </div>
            <div className="h-[150px]"></div>

            {modalCategoria && <CategoriaSelect onClose={() => setModalCategoria(false)}
                onSelect={(cat) => {
                    setModalCategoria(false);
                    setFilters(prev => ({ ...prev, idCategoria: cat.id, nombreCategoria: cat.Nombre }));
                    cargaInicial();

                }}
            ></CategoriaSelect>}
        </div>
    </div>
}