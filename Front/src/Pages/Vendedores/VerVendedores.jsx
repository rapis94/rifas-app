import { useState, useEffect, useCallback } from "react";
import api from "../../network/api";
import { cargarRifas } from "../../components/system/data";
import ButtonCustom from "../../components/formElements/Button";
import useDataManager from "../../components/system/DataManager/dataManager";
import Pager from "../../components/system/DataManager/Pager";
import { PlusCircle } from "lucide-react";
import { data, Link, NavLink, useNavigate } from "react-router-dom";
import SelectCustom from "../../components/formElements/Select";
import InputCustom from "../../components/formElements/Input";

export default function VerVendedores() {
    const [vendedores, setVendedores] = useState([]);
    const [loading, setLoading] = useState(false);
    const [rifas, setRifas] = useState([]);
    const [filtros, setFiltros] = useState({
        search: ""
    });
    const [pagerConfig, setPagerConfig] = useState({
        pagina: 1,
        elementos: 25,

    });

    async function cargaVendedores() {
        setLoading(true);
        try {
            const data = await api.post("/admin/vendedores/list", filtros);
            setVendedores(data.data);
            const rifas = await cargarRifas();
            setRifas(rifas);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        cargaVendedores();
    }, []);

    function handleChange(e) {
        setFiltros({ ...filtros, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        cargaVendedores();
    }

    const dataManager = useDataManager({
        datos: vendedores,
        filtro: useCallback((compra) => {

            return true;
        }, [filtros.search]),
        pagina: pagerConfig.pagina,
        elementosPorPagina: pagerConfig.elementos
    })

    const navigate = useNavigate();

    return (
        <div className="p-4">
            <h1 className="text-4xl font-black my-4 px-8 text-blue-600 border-b ">Vendedores</h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-wrap gap-3 items-end mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
            >
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="flex flex-col">

                        <InputCustom
                            name="search"
                            label="Buscar"
                            value={filtros.search}
                            onChange={handleChange}
                            placeholder="Nombre o telefono"
                        />
                    </div>
                    <div className="flex flex-col">
                        <SelectCustom label="Rifa" name="rifa" value={filtros.rifa} onChange={handleChange}  >
                            <option value={""}>Ninguna</option>
                            {rifas.map(rifa => <option value={rifa.id} key={rifa.id}>{rifa.Nombre}</option>)}
                        </SelectCustom>
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700"
                >
                    Filtrar
                </button>
            </form>
            <NavLink to="/dashboard/vendedores/add"><ButtonCustom > <PlusCircle size={14}></PlusCircle> Nuevo</ButtonCustom></NavLink>

            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <Pager pagerConf={pagerConfig} setPagerConf={setPagerConfig} total={dataManager.total}></Pager>
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="px-3 py-2">Nombre</th>
                           {filtros?.rifa && <th className="px-3 py-2">Ventas</th>}
                            {filtros?.rifa && <th className="px-3 py-2">Recaudación</th>}
                            <th className="px-3 py-2">Teléfono</th>
                            <th className="px-3 py-2">Nombre de Link</th>
                            <th className="px-3 py-2">Compartir Enlace</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan={6} className="px-3 py-4 text-center text-gray-500">
                                    Cargando...
                                </td>
                            </tr>
                        )}

                        {!loading && dataManager.total === 0 && (
                            <tr>
                                <td colSpan={6} className="px-3 py-4 text-center text-gray-500">
                                    Sin resultados
                                </td>
                            </tr>
                        )}

                        {!loading &&
                            dataManager.salida.map((v) => (
                                <tr key={v.id} className="border-t border-gray-200">
                                    <td className="px-3 py-2">{v.Nombre}</td>
                                    {filtros?.rifa &&<td className="px-3 py-2">{v.Ventas}</td>}
                                    {filtros?.rifa && <td className="px-3 py-2">$ {v.Ventas * 100}</td>}
                                    <td className="px-3 py-2">{v.Telefono}</td>
                                    <td className="px-3 py-2">{v.link_name}</td>
                                    <td className="px-3 py-2">
                                        <ButtonCustom onClick={() => window.open("https://wa.me/?text=" + encodeURIComponent("https://ligatotal.mew.uy/" + v.link_name),)}>Compartir</ButtonCustom>
                                    </td>

                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}