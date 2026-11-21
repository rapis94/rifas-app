import { Ban, Camera, CameraOff, Eraser, EraserIcon, Package, Package2, Pencil, PictureInPicture2, Plus, PlusCircle, Search, ShoppingCart, Trash, Trophy, X } from "lucide-react";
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
import { ModalPremio } from "./Premio";
export function Premios({ onClose = () => { }, onSelect = () => { } }) {
    const [grid, setGrid] = useState("lg:grid-cols-1");
    const { user } = useContext(LoginContext);
    const [selectedPremio, setSelectedPremio] = useState(null);
    const [nuevoPremio, setNuevoPremio] = useState(null);
    const [pagina, setPagina] = useState(1);
    const [elementosPorPagina, setElementosPorPagina] = useState(10);
    const [premios, setPremios] = useState([]);
    const [filters, setFilters] = useState({
        activos: true,
    });
    const [search, setSearch] = useState("");
    const cargaInicial = async () => {

        try {
            const response = await api.post("/public/data/cargar-premios", { ...filters });
            setPremios(response.data.premios);
            console.log(response.data.premios);
        } catch (error) {
            console.error("Error fetching premios:", error);
        }
    };

    useEffect(() => {
            cargaInicial();
    }, [user, filters]);

    const dataRender = useDataManager({
        datos: premios,
        pagina,
        filtro: useCallback((premio) => {
            if (search) {
                const inNombre = premio.Nombre.toLowerCase().includes(search.toLowerCase());
                const inDescr = premio.descr.toLowerCase().includes(search.toLowerCase());
                return inNombre || inDescr;
            }
            return true

        }, [search, filters]),
        elementosPorPagina,
    })

    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4">

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 place-items-center md:place-items-start items-center">
                <InputCustom wrapperClass="w-[280px]" icon={<Search size={16}></Search>} label="Buscar en resultados" placeholder="Buscar artículo por nombre o descripción..." value={search} onChange={(e) => setSearch(e.target.value)}></InputCustom>
                <div></div>
                {user?.tipoUsuario == 1 && <div className="w-full flex justify-end items-end h-full">
                    <ButtonCustom onClick={() => setNuevoPremio(true)}><PlusCircle size={16}></PlusCircle> Nuevo premio</ButtonCustom>
                </div>}
            </div>
            <div className="w-full bg-gray-200 rounded-lg flex justify-between">

                <Visualizer setGrid={setGrid}></Visualizer>
            </div>
            <Pager setPagina={setPagina} pagina={pagina} total={dataRender.total} elementosPorPagina={elementosPorPagina} setElementosPorPagina={setElementosPorPagina}>

            </Pager>
            <div className={`w-full grid grid-cols-1 ${grid} lg:max-w-full gap-2`}>

                {dataRender.salida.map((premio, index) => {
                    const foto = JSON.parse(premio.fotos || "[]");
                    return <div key={index} onClick={() => onSelect(premio)} className={" grid grid-cols-[100px_1fr] md:grid-cols-[150px_1fr] bg-white hover:bg-blue-300 cursor-pointer shadow-md rounded-lg gap-2 p-2"}>
                        <div className="flex aspect-[1/1] w-full justify-center items-center bg-gray-200 rounded-lg">
                            {foto.length > 0 ? <img src={server + "/fotos/premios/" + foto[0]} className="w-full"></img> : <CameraOff></CameraOff>}
                        </div>
                        <div className="text-xs  md:text-sm flex flex-col justify-between gap-2">
                            <div>
                                <p className="text-gray-900 font-bold">{premio.Nombre}</p>
                                <p className="text-gray-600">{premio.descr}</p>
                                {user?.tipoUsuario == 1 && <div className="flex flex-col gap-2 max-w-[300px]">
                                    <ButtonCustom onClick={(e) => { e.stopPropagation(); setSelectedPremio(premio) }}><Pencil size={16}></Pencil>Editar</ButtonCustom>
                                </div>}
                            </div>
                        </div>

                    </div>
                })}
                <div className="w-full h-[200px]"></div>
                {selectedPremio && <ModalPremio premio={selectedPremio} modal={true} onClose={() => setSelectedPremio(null)} onSuccess={() => cargaInicial()}></ModalPremio>}
                {nuevoPremio && <ModalPremio onClose={() => setNuevoPremio(false)} onSuccess={() => cargaInicial()}></ModalPremio>}
            </div>

        </div>

}

export function ModalPremios({ onClose, onSelect }) {
    return <ModalBase
        icon={<Trophy></Trophy>}
        title="Listado de premios"
        subtitle="Seleccione un premio"
        maxWidth="1400px"
        width="100%"
        onClose={onClose}
    >
        <Premios onClose={onClose} onSelect={onSelect}></Premios>

    </ModalBase>
}
