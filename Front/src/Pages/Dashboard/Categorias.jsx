import { Ban, CameraOff, Check, Pencil, PictureInPicture2, PlusCircle, Recycle, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../../components/formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../../components/layout/titles";
import { transformDate } from "../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import Visualizer from "../../components/system/Visualizer";
import { useContext, useEffect, useRef, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import { Collapse, ItemCollapse } from "../../components/formElements/Collapse";
import { ModalCategoria } from "../../components/Categoria/Categoria";
import Swal from "sweetalert2";

export default function Categorias() {
    const { user } = useContext(LoginContext);

    const [grid, setGrid] = useState("grid-cols-1");
    const [categorias, setCategorias] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseCat = await api.post("/admin/categoria/list");
            if (!responseCat.ok)
                throw Error("No se pudo cargar categorías");
            setCategorias(responseCat.data.categorias);
        } catch (error) {
            console.error(error);
        }

    }

    const cambiarEstado = async (e, cat, estado) => {
        e.stopPropagation();
        if (estado == "archivado") {
            const { isConfirmed } = await Swal.fire({
                title: "Atención",
                text: "Esta acción no se puede revertir. ¿Está seguro de querer continuar?",
                showCancelButton: true,
                cancelButtonText: "Cancelar",
                confirmButtonText: "Sí, continuar"
            })
            if (!isConfirmed)
                return
        }
        const response = await api.post("/admin/categoria/estado", { idCat: cat.id, estado });
        if (!response.ok)
            Swal.fire("Error", "Hubo un error al cambiar el estado del artículo", "error");

        cargaInicial();
    }


    const [selectedCategoria, setSelectedCategoria] = useState(null);

    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4 mt-4 p-4 text-xs md:text-sm">
        <div className="w-full">
            <Tt3 className="text-2xl">Categorias</Tt3>
            <p className="text-gray-600">Gestionar tus categorías de manera eficiente mejora la experiencia de usuario.</p>
        </div>
        <div className="w-full bg-gray-200 rounded-lg flex justify-between">
            <div></div>
        </div>
        <div className={`w-full max-w-[800px] grid grid-cols-1 lg:${grid} lg:max-w-full gap-2`}>

            <div className="w-full h-full overflow-auto">

                {categorias.map(c => {
                    return <Collapse key={c.id} label={
                        <div className="w-full grid md:grid-cols-2 grid-cols-1">
                            <span>{c.Nombre}  {c.hijos.length > 0 ? <i className="font-normal text-slate-600">(click para ver hijas)</i> : ""}</span>
                            <div className="m-1 flex gap-2 justify-end">
                                <ButtonCustom className="!bg-black" onClick={(e) => { e.stopPropagation(); setSelectedCategoria(c) }}>
                                    <Pencil size={12}></Pencil>
                                    <span className="hidden md:block">Editar</span>
                                </ButtonCustom>
                                {c.estado === "archivado" ?
                                    <ButtonCustom className="bg-green-600" onClick={(e) => cambiarEstado(e, c, "activo")} ><Recycle size={12}></Recycle> <span className="hidden md:block">Recuperar</span></ButtonCustom>
                                    :
                                    <>
                                        {c.estado === "activo" ?
                                            <ButtonCustom className="bg-yellow-600" onClick={(e) => cambiarEstado(e, c, "inactivo")} ><Ban size={12}></Ban> <span className="hidden md:block"> Desactivar</span></ButtonCustom>
                                            :
                                            <ButtonCustom className="bg-green-600" onClick={(e) => cambiarEstado(e, c, "activo")} ><Check size={12}></Check> <span className="hidden md:block">Activar</span></ButtonCustom>
                                        }
                                        <ButtonCustom className="bg-red-600" onClick={(e) => cambiarEstado(e, c, "archivado")} ><Trash size={12}></Trash> <span className="hidden md:block">Eliminar</span> ⚠️</ButtonCustom>
                                    </>
                                }
                            </div>
                        </div>}>
                        {c?.hijos &&c.hijos.map(h => <ItemCollapse className="grid grid-cols-1 md:grid-cols-2" key={h.id} >
                            {h.Nombre}
                            <div className="m-1 flex gap-2  justify-end">

                                <ButtonCustom className="!bg-black" onClick={(e) => { e.stopPropagation(); setSelectedCategoria(h) }}>
                                    <Pencil size={12}></Pencil>
                                    <span className="hidden md:block">Editar</span>
                                </ButtonCustom>
                                {h.estado === "archivado" ?
                                    <ButtonCustom className="bg-green-600" onClick={(e) => cambiarEstado(e, h, "activo")} ><Recycle size={12}></Recycle> <span className="hidden md:block">Recuperar</span></ButtonCustom>
                                    :
                                    <>
                                        {h.estado === "activo" ?
                                            <ButtonCustom className="bg-yellow-600" onClick={(e) => cambiarEstado(e, h, "inactivo")} ><Ban size={12}></Ban> <span className="hidden md:block"> Desactivar</span></ButtonCustom>
                                            :
                                            <ButtonCustom className="bg-green-600" onClick={(e) => cambiarEstado(e, h, "activo")} ><Check size={12}></Check> <span className="hidden md:block">Activar</span></ButtonCustom>
                                        }
                                        <ButtonCustom className="bg-red-600" onClick={(e) => cambiarEstado(e, h, "archivado")} ><Trash size={12}></Trash> <span className="hidden md:block">Eliminar</span> ⚠️</ButtonCustom>
                                    </>
                                }
                            </div>
                        </ItemCollapse>)}
                    </Collapse>
                })}


            </div>
            <div className="w-full h-[200px]"></div>
        </div>
        {selectedCategoria && <ModalCategoria categoria={selectedCategoria} onSuccess={() => { cargaInicial(); }} onClose={() => { setSelectedCategoria(null) }}></ModalCategoria>}
        <FloatButtonContainer>
            <FloatButton onClick={() => {
                navigator("/dashboard/categorias/add")
            }}>
                <PlusCircle></PlusCircle>
            </FloatButton>
        </FloatButtonContainer>
    </div>
}