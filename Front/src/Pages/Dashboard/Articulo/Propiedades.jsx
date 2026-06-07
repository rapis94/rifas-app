import { Ban, CameraOff, Check, ChevronLeftCircle, Pencil, PictureInPicture2, PlusCircle, Trash, X } from "lucide-react";
import FloatButton, { FloatButtonContainer } from "../../../components/formElements/FloatButton";
import { Tt1, Tt3, Tt5 } from "../../../components/layout/titles";
import { ENUMTipos, transformDate } from "../../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../../components/formElements/Button";
import Visualizer from "../../../components/system/Visualizer";
import { useContext, useEffect, useRef, useState } from "react";
import { LoginContext } from "../../../context/LoginContext";
import api from "../../../network/api";
import { Collapse, ItemCollapse } from "../../../components/formElements/Collapse";
import { ModalPropiedad } from "../../../components/Propiedad/Propiedad";

export default function Propiedades() {
    const { user } = useContext(LoginContext);

    const [grid, setGrid] = useState("grid-cols-1");
    const [propiedades, setPropiedades] = useState([]);
    const cargaInicial = async () => {
        try {

            const responseProp = await api.post("/admin/propiedad/list");
            if (!responseProp.ok)
                throw Error("No se pudo cargar propiedades");
            setPropiedades(responseProp.data.propiedades);
        } catch (error) {
            console.error(error);
        }

    }

    const [selectedPropiedad, setSelectedPropiedad] = useState(null);
    console.log(propiedades)
    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])
    const navigator = useNavigate();
    return <div className="entrarIzq w-full h-full flex flex-col items-center gap-4 mt-4 p-4">
        <div className="w-full">
            <Tt3 className="text-2xl">Propiedades</Tt3>
            <p className="text-gray-600">Gestionar las propiedades de los artículos manera eficiente mejora la experiencia de usuario.</p>
        </div>
        <div className="w-full">
            <ButtonCustom className="!bg-black" onClick={() => navigator("/dashboard/articulos")}><ChevronLeftCircle size={15}></ChevronLeftCircle> Volver a artículos</ButtonCustom>
        </div>

        <div className={`w-full gap-2`}>
            <table className="w-full"  >
                <thead>
                    <tr className="text-left border-b border-gray-300">
                        <th>Nombre</th>
                        <th>Unidad de medida</th>
                        <th>Tipo de dato</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {propiedades.map((c, i) => {
                        return <tr key={c.id} className={(c.activo !== "activo" ? " !bg-red-100" : "") + (i % 2 ? " bg-gray-100" : "") + " p-2"}>
                            <td>{c.Nombre} </td>
                            <td>{c.unidad} </td>
                            <td>{ENUMTipos[c.tipo]} </td>
                            <td className="m-1 flex gap-2 justify-end">
                                <ButtonCustom className="!bg-black" onClick={() => setSelectedPropiedad(c)}><Pencil size={12}></Pencil>Editar</ButtonCustom>
                                {c.activo === "activo" ?
                                    <ButtonCustom className="bg-yellow-600"><Ban size={12}></Ban>  Desactivar</ButtonCustom>
                                    :
                                    <ButtonCustom className="bg-green-600"><Check size={12}></Check>  Activar</ButtonCustom>
                                }
                                <ButtonCustom className="bg-red-600"><Trash size={12}></Trash> Eliminar ⚠️</ButtonCustom>
                            </td>
                        </tr>

                    })}
                </tbody>
            </table>


        </div>
        {selectedPropiedad && <ModalPropiedad propiedad={selectedPropiedad} onSuccess={() => { cargaInicial(); }} onClose={() => { setSelectedPropiedad(null) }}></ModalPropiedad>}
        <FloatButtonContainer>
            <FloatButton onClick={() => {
                navigator("/dashboard/propiedades/add")
            }}>
                <PlusCircle></PlusCircle>
            </FloatButton>
        </FloatButtonContainer>
    </div>
}