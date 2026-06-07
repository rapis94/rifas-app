import { Ban, Camera, CameraOff, Check, Eraser, EraserIcon, Package, Package2, Pencil, PictureInPicture2, PlusCircle, Recycle, Search, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../../components/formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../../components/layout/titles";
import { transformDate, transformDateSQL } from "../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import Visualizer from "../../components/system/Visualizer";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import api, { server } from "../../network/api";
import { LoginContext } from "../../context/LoginContext";
import useDataManager from "../../components/system/DataManager/dataManager";
import Pager from "../../components/system/DataManager/Pager";
import CategoriaSelect from "../../components/Categoria/ModalSelect";
import InputCustom from "../../components/formElements/Input";
import { ModalArticulo } from "./Articulo/AddArticulo";
import HistorialStock from "../../components/Articulo/HistorialStock";
import { VerVentaModal } from "../../components/Venta/Venta";
import { VerCompraModal } from "../../components/Compra/Compra";
import Swal from "sweetalert2";
export default function Articulos() {
    const [grid, setGrid] = useState("grid-cols-1");
    const { user } = useContext(LoginContext);
    const [selectedArticulo, setSelectedArticulo] = useState(null);
    const [verHistorial, setVerHistorial] = useState(false);
    const [verVenta, setVerVenta] = useState(false);
    const [verCompra, setVerCompra] = useState(false);
    const [pagina, setPagina] = useState(1);
    const [elementosPorPagina, setElementosPorPagina] = useState(10);
    const [modalCategoria, setModalCategoria] = useState(false);
    const [articulos, setArticulos] = useState([]);
    const [filters, setFilters] = useState({
        idCategoria: "",
        activos: true,
    });
    const [search, setSearch] = useState("");
    const cargaInicial = async () => {
        try {
            const response = await api.post("/admin/articulo/list", { ...filters });
            setArticulos(response.data.articulos);
        } catch (error) {
            console.error("Error fetching articulos:", error);
        }
    };

    const cambiarEstado = async (articulo, estado) => {
        const response = await api.post("/admin/articulo/estado", { idArt: articulo.id, estado });
        if (!response.ok)
            Swal.fire("Error", "Hubo un error al cambiar el estado del artículo", "error");

        cargaInicial();
    }

    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user, filters]);


    const dataRender = useDataManager({
        datos: articulos,
        deps: [filters],
        pagina,
        filtro: useCallback((articulo) => {
            if (search) {
                const inNombre = articulo.Nombre.toLowerCase().includes(search.toLowerCase());
                const inDescr = articulo.descr.toLowerCase().includes(search.toLowerCase());
                return inNombre || inDescr;
            }
            return true

        }, [search, filters]),
        elementosPorPagina,
    })

    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4 mt-4 p-4">
        <div className="w-full grid grid-cols-1 md:grid-cols-2">
            <div>
                <Tt3 className="text-2xl">Articulos</Tt3>
                <p className="text-gray-600">Gestioná tus articulos de manera eficiente.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-end">
                <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700 w-[120px]" onClick={() => navigator("/dashboard/ventas")}><Package size={15}></Package> Ir a compras</ButtonCustom>
                <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700 w-[120px]" onClick={() => navigator("/dashboard/compras")}><Package2 size={15}></Package2> Ir a ventas</ButtonCustom>
                <ButtonCustom className="!bg-[transparent] !text-cyan-700 border-2 !border-cyan-700 w-[200px]" onClick={() => navigator("/dashboard/propiedades")}><PictureInPicture2 size={15}></PictureInPicture2> Gestionar propiedades</ButtonCustom>
            </div>
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 place-items-start items-center border-t border-gray-200 pt-4 mt-4">

            <InputCustom wrapperClass="w-[280px]" icon={<Search size={16}></Search>} label="Buscar en resultados" placeholder="Buscar artículo por nombre o descripción..." value={search} onChange={(e) => setSearch(e.target.value)}></InputCustom>
            <div className="flex md:flex-row col-span-2 flex-col gap-4 items-center justify-end w-full">
                <div>
                    <span>Filtros:</span>
                    <div className="flex gap-2">
                        <label><input type="checkbox" checked={filters.activos} onChange={(e) => setFilters(prev => ({ ...prev, activos: e.target.checked }))}></input> Activos</label>
                        <label><input type="checkbox" checked={filters.inactivos} onChange={(e) => setFilters(prev => ({ ...prev, inactivos: e.target.checked }))}></input> Inactivos</label>
                        <label><input type="checkbox" checked={filters.archivados} onChange={(e) => setFilters(prev => ({ ...prev, archivados: e.target.checked }))}></input> Archivados</label>
                    </div>
                </div>
                <ButtonCustom
                    onClick={!filters.idCategoria ?
                        () => setModalCategoria(true) :
                        () => setFilters(prev => ({ ...prev, idCategoria: "" }))}
                    className={(filters.idCategoria ? "bg-red-600" : "") + " mt-4"}

                >
                    {filters.idCategoria ? <EraserIcon size={16}></EraserIcon> : null}
                    {filters.idCategoria ? filters.nombreCategoria : "Seleccionar categoría"}
                </ButtonCustom>
            </div>
        </div>

        <Pager setPagina={setPagina} pagina={pagina} total={dataRender.total} elementosPorPagina={elementosPorPagina} setElementosPorPagina={setElementosPorPagina}>

        </Pager>
        <div className={`w-full max-w-[800px] grid grid-cols-1 lg:${grid} lg:max-w-full gap-2`}>

            {dataRender.salida.map((articulo, index) => {
                const foto = JSON.parse(articulo.fotos || "[]");
                return <div key={index} className="grid grid-cols-1  md:grid-cols-[150px_1fr] bg-white shadow-md rounded-lg gap-2 p-4 mb-4">
                    <div className="flex aspect-[1/1] w-full justify-center items-center bg-gray-200">
                        {foto.length > 0 ? <img className="aspect-[1/1] " style={{ objectFit: "contain" }} src={server + "/fotos/articulos/" + foto[0]}></img> : <CameraOff></CameraOff>}
                    </div>
                    <div className="text-xs  md:text-sm h-full flex flex-col justify-between">
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_350px]">
                            <div>
                                <div className="">
                                    <div className="text-slate-700">{articulo.nombrePadre ? <span><b onClick={() => setFilters(prev => ({ ...prev, idCategoria: articulo.idPadre, nombreCategoria: articulo.nombrePadre }))}>{articulo.nombrePadre}</b> / <i onClick={() => setFilters(prev => ({ ...prev, idCategoria: articulo.idCategoria, nombreCategoria: articulo.nombreCategoria }))}>{articulo.nombreCategoria}</i></span> : articulo.nombreCategoria} </div>
                                </div>
                                <div className="">
                                    <p className="text-slate-700 font-bold">{articulo.Nombre}</p>
                                </div>
                                <p className="text-gray-600">{articulo.descr}</p>

                                <span className={`inline-block px-2 py-1 mt-4 font-semibold rounded-full ${articulo.estado === "inactivo" ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                                    {articulo.estado}
                                </span>
                            </div>
                            <div className="w-full ">
                                <div className="max-w-[600px] m-1 flex gap-2 grid grid-cols-2 md:grid-cols-3 items-center ">
                                    <ButtonCustom className="!bg-black" onClick={() => setSelectedArticulo(articulo)}><Pencil size={12}></Pencil>Editar</ButtonCustom>
                                    {articulo.estado == "archivado" ?
                                        <ButtonCustom className="bg-green-600" onClick={() => cambiarEstado(articulo, "activo")}><Recycle size={12}></Recycle>  Recuperar</ButtonCustom>

                                        :
                                        <>
                                            {articulo.estado == "activo" ?
                                                <ButtonCustom className="bg-yellow-600" onClick={() => cambiarEstado(articulo, "inactivo")}><Ban size={12}></Ban>  Desactivar</ButtonCustom>
                                                :
                                                <ButtonCustom className="bg-green-600" onClick={() => cambiarEstado(articulo, "activo")}><Check size={12}></Check>  Activar</ButtonCustom>
                                            }
                                            <ButtonCustom className="bg-red-600" onClick={() => cambiarEstado(articulo, "archivado")}><Trash size={12}></Trash>  Eliminar</ButtonCustom>
                                        </>
                                    }
                                    <ButtonCustom onClick={() => setVerHistorial(articulo)}>Stock: {articulo.stock}</ButtonCustom>

                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-1 md:grid-cols-[1fr_350px] mt-2">
                                <div className="">

                                    <p className="font-semibold">Propiedades:</p>
                                    {articulo.propiedades && articulo.propiedades.length > 0 &&

                                        <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-3">
                                            {articulo.propiedades.map((prop, i) => (
                                                <div key={i} className={"text-gray-600 p-1 " + (i % 2 ? 'bg-gray-200' : 'bg-white')}>
                                                    <b className="text-black">{prop.nombrePropiedad}: &nbsp;</b> <span>{prop.valor} {prop.unidad}</span>
                                                </div>
                                            ))}
                                        </div>
                                    }
                                </div>

                                <div>
                                    <div>
                                        <p className="text-gray-800 text-right font-bold">IVA:  <span className="!text-gray-500">{articulo.iva}%</span></p>
                                        <p className="text-gray-800 text-right font-bold">Precio Costo:  <span className="!text-gray-500">$ {articulo.precioCosto}</span></p>
                                        <p className="text-gray-800 text-right font-bold">Precio Venta:  <span className="!text-gray-500">$ {articulo.precioVenta}</span></p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-gray-600 text-right">Creado en: {transformDateSQL(articulo.created)}</p>
                        </div>
                    </div>
                </div>
            })}
            <div className="w-full h-[200px]"></div>
            {modalCategoria && <CategoriaSelect onClose={() => setModalCategoria(false)}
                onSelect={(cat) => {
                    setModalCategoria(false);
                    setFilters(prev => ({ ...prev, idCategoria: cat.id, nombreCategoria: cat.Nombre }));
                    cargaInicial();

                }}
            ></CategoriaSelect>}
            {selectedArticulo && <ModalArticulo articulo={selectedArticulo} onClose={() => setSelectedArticulo(null)} onSuccess={() => { cargaInicial() }}></ModalArticulo>}
        </div>
        {verHistorial && <HistorialStock onSelectC={(a) => setVerCompra({ Nombre: a.Nombre, id: a.idCompra, fecha: a.fecha })} onSelectV={(a) => setVerVenta({ Nombre: a.Nombre, id: a.idVenta, fecha: a.fecha })} articulo={verHistorial} onClose={() => setVerHistorial(false)}></HistorialStock>}
        {verVenta && <VerVentaModal onSelectC={(a) => setVerCompra({ Nombre: a.Nombre, id: a.idCompra, fecha: a.fecha })} onSelectV={(a) => setVerVenta({ Nombre: a.Nombre, id: a.idVenta, fecha: a.fecha })} venta={verVenta} onClose={() => { setVerVenta(null) }}></VerVentaModal>}
        {verCompra && <VerCompraModal onSelectC={(a) => setVerCompra({ Nombre: a.Nombre, id: a.idCompra, fecha: a.fecha })} onSelectV={(a) => setVerVenta({ Nombre: a.Nombre, id: a.idVenta, fecha: a.fecha })} compra={verCompra} onClose={() => { setVerCompra(null) }}></VerCompraModal>}
        <FloatButtonContainer>
            <FloatButton onClick={() => {
                navigator("/dashboard/articulos/add")
            }}>
                <PlusCircle></PlusCircle>
            </FloatButton>
        </FloatButtonContainer>
    </div>
}