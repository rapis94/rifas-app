import { Ban, Camera, CameraOff, Eraser, EraserIcon, Package, Package2, Pencil, PictureInPicture2, Plus, PlusCircle, Search, ShoppingCart, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../layout/titles";
import { transformDate } from "../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../formElements/Button";
import Visualizer from "../system/Visualizer";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import api, { server } from "../../network/api";
import { LoginContext } from "../../context/LoginContext";
import useDataManager from "../system/DataManager/dataManager";
import Pager from "../system/DataManager/Pager";
import CategoriaSelect from "../Categoria/ModalSelect";
import InputCustom from "../formElements/Input";
import HistorialStock from "./HistorialStock";
import ModalBase from "../layout/BaseModal";
import TextAreaCustom from "../formElements/TextArea";
import Swal from "sweetalert2";
export default function ArticulosSelect({ onClose, onSelect, importaStock = true }) {
    const [grid, setGrid] = useState("grid-cols-1");
    const { user } = useContext(LoginContext);
    const [selectedArticulo, setSelectedArticulo] = useState(null);
    const [verHistorial, setVerHistorial] = useState(false);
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
            console.log(response.data.articulos);
        } catch (error) {
            console.error("Error fetching articulos:", error);
        }
    };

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
    return <ModalBase
        onClose={onClose}
        title="Seleccione un artículo"
        subtitle="Seleccione el/los artículos que deseee"
        icon={<Package2></Package2>}
        width="100%"
    >
        <div className="entrarIzq w-full h-full flex flex-col items-center gap-4">

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 place-items-center md:place-items-start items-center">
                <ButtonCustom className="!bg-black w-[200px] mt-4" onClick={() => navigator("/dashboard/propiedades")}><PictureInPicture2 size={15}></PictureInPicture2> Gestionar propiedades</ButtonCustom>
                <InputCustom wrapperClass="w-[280px]" icon={<Search size={16}></Search>} label="Buscar en resultados" placeholder="Buscar artículo por nombre o descripción..." value={search} onChange={(e) => setSearch(e.target.value)}></InputCustom>
                <div className="flex md:flex-row flex-col gap-4 items-center justify-between">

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
            <div className="w-full bg-gray-200 rounded-lg flex justify-between">

                <Visualizer setGrid={setGrid}></Visualizer>
            </div>
            <Pager setPagina={setPagina} pagina={pagina} total={dataRender.total} elementosPorPagina={elementosPorPagina} setElementosPorPagina={setElementosPorPagina}>

            </Pager>
            <div className={`w-full max-w-[800px] grid grid-cols-1 lg:${grid} lg:max-w-full gap-2`}>

                {dataRender.salida.map((articulo, index) => {
                    const foto = JSON.parse(articulo.fotos || "[]");
                    return <div key={index} onClick={() => setSelectedArticulo(articulo)} className={(articulo.stock > 0 ? "hover:bg-blue-300" : "!bg-red-300") + " grid grid-cols-[100px_1fr]  md:grid-cols-[150px_1fr] bg-white shadow-md rounded-lg gap-2 p-2"}>
                        <div className="flex aspect-[1/1] w-full justify-center items-center bg-gray-200 rounded-lg">
                            {foto.length > 0 ? <img src={server + "/fotos/articulos/" + foto[0]} className="w-full"></img> : <CameraOff></CameraOff>}
                        </div>
                        <div className="text-xs  md:text-sm flex flex-col justify-between">
                            <div>

                                <div className="">
                                    <div className="text-slate-700">{articulo.nombrePadre ? <span><b onClick={() => setFilters(prev => ({ ...prev, idCategoria: articulo.idPadre, nombreCategoria: articulo.nombrePadre }))}>{articulo.nombrePadre}</b> / <i onClick={() => setFilters(prev => ({ ...prev, idCategoria: articulo.idCategoria, nombreCategoria: articulo.nombreCategoria }))}>{articulo.nombreCategoria}</i></span> : articulo.nombreCategoria} </div>

                                    <p className="text-slate-700 font-bold">{articulo.Nombre}</p>
                                </div>
                                <p className="text-gray-600">{articulo.descr}</p>
                                <p className="text-gray-600">Stock: {articulo.stock}</p>
                                <p className="font-semibold">Propiedades:</p>
                                {articulo.propiedades && articulo.propiedades.length > 0 && <div className="mt-2">
                                    <div className="list-disc list-inside max-w-[400px]">
                                        {articulo.propiedades.map((prop, i) => (
                                            <div key={i} className={"text-gray-600 p-2 " + (i % 2 ? 'bg-gray-200/60' : 'bg-white/60')}>
                                                <b className="text-black">{prop.nombrePropiedad}: &nbsp;</b> <span>{prop.valor} {prop.unidad}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>}
                            </div>
                            <div>
                                {!importaStock &&
                                    <p className="text-gray-800 text-right font-bold">Precio Costo: $ {articulo.precioCosto}</p>
                                }
                                {/* <p className="text-gray-800 text-right font-bold">IVA:  <span className="!text-gray-500">{articulo.iva}%</span></p> */}
                                <p className="text-gray-800 text-right font-bold">Precio Venta: $ {articulo.precioVenta}</p>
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
                {selectedArticulo && <ModalSelect importaStock={importaStock} articulo={selectedArticulo} onClose={() => setSelectedArticulo(null)} onSelect={(a) => { onSelect(a); setSelectedArticulo(false); Swal.fire("Éxito", "Artículo agregado al carrito con éxito", "success") }}></ModalSelect>}
            </div>

        </div>

    </ModalBase>
}

export function ModalSelect({ articulo = {}, onClose, onSelect, importaStock = true }) {
    const [data, setData] = useState({ ...articulo, cantidad: articulo.cantidad ?? 1, costo: articulo.precioCosto, percent: 100, dto: 0 });
    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const [focus, setFocus] = useState("fijo");
    useEffect(() => {
        if (articulo.stock <= 0 && importaStock) {
            Swal.fire("Atención!", "No hay stock de " + articulo.Nombre, "warning");
            onClose();
        }

    }, [])
    const send = (e) => {
        e.preventDefault();
        onSelect(data);
    }


    useEffect(() => {
        if (focus == "fijo")
            setData(prev => ({
                ...prev,
                precioVenta: data.precioVenta > 0 ? data.precioVenta : 0,
                percent: articulo.precioVenta == data.precioVenta ? 100 : (data.precioVenta * 100 / articulo.precioVenta).toFixed(2),
                dto: articulo.precioVenta == data.precioVenta ? 0 : (100 - data.precioVenta * 100 / articulo.precioVenta).toFixed(2)
            }))
    }, [data.precioVenta])
    useEffect(() => {
        if (focus == "dto")
            setData(prev => ({
                ...prev,
                precioVenta: data.dto > 0 ? articulo.precioVenta - (articulo.precioVenta * data.dto / 100).toFixed(2) : articulo.precioVenta,
                percent: data.dto > 0 ? (100 - data.dto).toFixed(2) : 100,

            }))
    }, [data.dto])
    useEffect(() => {
        if (focus == "percent")
            setData(prev => ({
                ...prev,
                precioVenta: data.percent > 0 ? (articulo.precioVenta * data.percent / 100).toFixed(2) : 0,
                dto: data.percent > 0 ? (100 - data.percent).toFixed(2) : 100,

            }))
    }, [data.percent])

    return <ModalBase
        icon={<ShoppingCart></ShoppingCart>}
        title={"Agregando " + articulo?.Nombre}
        subtitle={"Agregando " + articulo?.Nombre + " al carrito"}
        onClose={onClose}
    >
        <form className="entrarIzq w-full grid grid-cols-2" onSubmit={send}>
            <p className="col-span-full"><b>Stock actual:</b> {articulo.stock}</p>
            <InputCustom label={articulo.nombreUnidad} max={importaStock ? articulo.stock : ""} name="cantidad" onChange={onChange} value={data.cantidad} type="number" step={1}></InputCustom>
            {!importaStock ? <InputCustom wrapperClass={articulo.precioCosto != data.costo ? "!bg-orange-200" : ""} label="Precio de Compra" name="costo" onChange={onChange} value={data?.costo} icon={"$"} type="number" step={0.01}></InputCustom> :
                <InputCustom onFocus={() => setFocus("fijo")} wrapperClass={articulo.precioVenta != data.precioVenta ? "!bg-orange-200" : ""} label={"Precio de Venta"} name="precioVenta" onChange={onChange} value={data?.precioVenta} icon={"$"} type="number" step={0.01}></InputCustom>}
            {importaStock && <> <InputCustom onFocus={() => setFocus("percent")} inputClass="text-right" label="Porcentaje del precio" iconRight={"%"} name="percent" value={data?.percent} onChange={onChange}></InputCustom>
                <InputCustom onFocus={() => setFocus("dto")} inputClass="text-right" label="Porcentaje del descuento" iconRight={"%"} name="dto" value={data?.dto} onChange={onChange}></InputCustom></>}
            <TextAreaCustom wrapperClass="col-span-full" label="Observaciones" name="obs" value={data.obs} onChange={onChange}></TextAreaCustom>
             <div className="p-2">
                <b>Total a pagar</b>
               {/* {importaStock && <Tt3>$ {(Number(data.precioVenta) + data.precioVenta * articulo.iva / 100)} iva incl.</Tt3>} */}
               <Tt3>$ {(Number(data.precioVenta) * data.cantidad)} </Tt3>
            </div> 
            <ButtonCustom className={"mt-4"}> <PlusCircle size={12}></PlusCircle>Agregar</ButtonCustom>
        </form>

    </ModalBase>
}