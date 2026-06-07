import { useContext, useEffect, useState } from "react";
import SelectCustom from "../formElements/Select";
import { getTodayLocal, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { Tt3, Tt4 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import { Eraser, Eye, PlusCircle, ShoppingBag, ShoppingCart, Trash, X } from "lucide-react";
import InputCustom from "../formElements/Input";
import TextAreaCustom from "../formElements/TextArea";
import ArticulosSelect, { ModalSelect } from "../Articulo/ArticulosSelect";
import ModalBase from "../layout/BaseModal";
import HistorialStock from "../Articulo/HistorialStock";
import { ModalProveedoresSelect } from "../Proveedor/ProveedorSelect";

export default function Compra({ compra = null, onClose = () => { }, onSuccess = () => { }, modal = false, setShowHistorial = () => { } }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState({
        serie: "",
        nroFactura: "",
        total: 0,
        pagoDeCaja: false,
        proveedor: null,
        articulos: [],
        idUsuario: 0,
        obs: ""
    });
    const [metodosPago, setMetodosPago] = useState([]);
    const [editArticulo, setEditArticulo] = useState(false);
    const [showProveedores, setShowProveedores] = useState(false);
    const [addArticulo, setAddArticulo] = useState(false);
    const [showCancelar, setShowCancelar] = useState(false);
    const cargaInicial = async () => {
        const response = await api.post("/admin/metodo-pago/list");
        if (!response.ok) {
            return Swal.fire("Error", "Error al cargar los métodos de pago", "error");
        }
        setMetodosPago(response.data);
        if (compra) {
            const compraLoad = await api.post("/admin/compra/load", { id: compra.id });
            if (!compraLoad?.data?.compra) {
                onClose();
                return Swal.fire({
                    title: "Error",
                    text: "No fue posible cargar los datos de la compra",
                    icon: "error"
                })
            }

            setData(compraLoad.data.compra);
        }

    }



    useEffect(() => {
        if (user) {
            cargaInicial();
            setData(prev => ({ ...prev, idVendedor: user.id }))
        }
    }, [user, compra])

    useEffect(() => {
        setData(prev => ({
            ...prev,
            total: prev.articulos.reduce((sum, art) => sum + (art.precioCosto * art.cantidad), 0)
        }))
    }, [data.articulos])

    const eliminarItem = (index) => {
        setData(prev => ({
            ...prev,
            articulos: prev.articulos.filter((a, i) => i !== index)
        }))
    }

    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const editarArticulo = (articulo) => {
        console.log(JSON.parse(JSON.stringify(articulo)));
        setData(prev => {
            const arts = prev.articulos.filter((a, i) => i !== articulo.i);
            return {
                ...prev,
                articulos: [...arts, { ...articulo }]
            }
        })
        Swal.fire("Éxito", "Artículo editado con éxito", "success")
        setEditArticulo(false)
    }




    const sendCompra = async () => {
        try {
            if (!data?.articulos?.length)
                return Swal.fire("Atención!", "No ha ingresado ningun artículo en el carrito", "warning");

            if (!data?.proveedor) {
                const { isConfirmed } = await Swal.fire({
                    title: "Sin proveedor seleccionado",
                    text: "Está a punto de ingresar una compra sin un proveedor seleccionado. Desea continuar de todas formas?",
                    icon: "question",
                    confirmButtonText: "Si, ingresar sin proveedor",
                    showCancelButton: true,
                    cancelButtonText: "No"
                })

                if (!isConfirmed)
                    return
            }

            const response = await api.post("/admin/compra/add", { ...data });
            if (response.status == 404) {
                return Swal.fire("Atención!", "No hay ninguna caja abierta", "warning");
            }
            if (!response?.data?.exito)
                return Swal.fire("Error", "Hubo un error al ingresar la compra", "error")
            setData({
                serie: "",
                nroFactura: "",
                total: 0,
                idMetodoPago: "",
                proveedor: null,
                articulos: [],
                idVendedor: 0,
                obs: ""
            })
            Swal.fire("Éxito", "Compra ingresada con éxito", "success");
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar la compra", "error")
        }
    }
    return <div className="entrarIzq w-full m-auto grid grid-cols-1 md:grid-cols-[350px_1fr] gap-2 border-gray-300 shadow-md p-1 md:p-4  place-items-start">
        {!modal && <Tt3 className="text-left col-span-full">Nueva compra</Tt3>}
        <div className="grid grid-cols-1 grid-cols-2 gap-2">
            <Tt3 className="col-span-full">Información básica</Tt3>
            <div className="border border-gray-300 rounded-lg flex items-center p-2 mt-4">
                <label className="flex gap-4 items-center"><input type="checkbox" checked={data.pagoDeCaja || data.idCaja} onChange={(e) => setData(prev => ({ ...prev, pagoDeCaja: e.target.checked }))}></input> Pago por caja</label>
            </div>
            {!compra ? data?.proveedor ?
                <ButtonCustom onClick={() => setData(prev => ({ ...prev, proveedor: null }))} className="bg-green-600 mt-4 hover:bg-red-600 justify-between">{data?.proveedor?.Nombre} <X></X></ButtonCustom>
                :
                <ButtonCustom onClick={() => setShowProveedores(true)} className="bg-blue-600 mt-4">Seleccione proveedor</ButtonCustom>
                : <div className="p-2 mt-4 border-gray-300 border rounded-lg">
                    <b>Proveedor</b><br></br>
                    {data?.proveedor?.Nombre ?? "Sin asignar"}

                </div>
            }
            
            <InputCustom readOnly={compra} label="Serie de Factura" name="serie" value={data.serie} onChange={onChange}></InputCustom>
            <InputCustom readOnly={compra} label="Número de Factura" name="nroFactura" value={data.nroFactura} onChange={onChange}></InputCustom>
            <TextAreaCustom readOnly={compra} label="Observaciones" name="obs" value={data.obs} onChange={onChange} wrapperClass="col-span-full"></TextAreaCustom>

            {compra ? !data.cancelada ? <ButtonCustom onClick={() => setShowCancelar(true)} className="bg-red-600 col-span-full py-4">Cancelar Compra ⚠️</ButtonCustom> : <div className="bg-red-600 text-white p-4 w-full col-span-full rounded-lg font-bold">Cancelada por [ {data.responsable} ]</div> : ""}
        </div>
        <div className="w-full border rounded-lg border-gray-300 px-4">
            <div className="w-full flex p-2 justify-between">
                <Tt3 className="flex items-center gap-4">Carrito:</Tt3>
                {!compra && <ButtonCustom className="" onClick={() => setAddArticulo(true)}><PlusCircle size={14}></PlusCircle>Agregar</ButtonCustom>}
            </div>
            <div className="md:max-h-[50vh] overflow-auto">
                <table className="w-full border-gray-300 overflow-hidden rounded-lg text-xs md:text-sm">
                    <thead className="bg-blue-600 text-white text-left [&_th]:p-2 ">
                        <tr className="text-left">
                            <th>Nombre</th>
                            <th>Categoria</th>
                            <th>Costo / Venta</th>
                            <th><span className="hidden md:block">Cantidad</span></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.articulos.map((a, i) => <tr className=" [&_td]:p-2 border-b border-gray-300" onClick={compra ? null : () => setEditArticulo({ ...a, i })}>
                            <td>{a.Nombre}</td>
                            <td><span className="hidden md:block"> {a?.nombrePadre ? <b>{a?.nombrePadre + "/"}</b> : ""}</span>{a.nombreCategoria}</td>
                            <td><b>${a.costo}</b> / ${a.precioVenta}</td>
                            <td>x{a.cantidad}</td>
                            {!compra ? <td> <button onClick={(e) => { e.stopPropagation(); eliminarItem(i) }} className="hover:bg-red-600 hover:text-white rounded-lg p-2 border border-gray-300 shadow-lg"><Trash size={14}></Trash></button></td>
                                :
                                <td><ButtonCustom onClick={() => setShowHistorial(a)} className="bg-white !text-black shadow-md border border-gray-300"><Eye></Eye></ButtonCustom></td>
                            }
                        </tr>)}
                    </tbody>
                </table>
            </div>
            <Tt3 className="w-full text-right mt-4">Total: $ {data.total}</Tt3>
            {!compra && <div className="flex justify-end mt-4">
                <ButtonCustom className="bg-green-600" onClick={sendCompra}><ShoppingBag size={14}></ShoppingBag> Finalizar Compra</ButtonCustom>
            </div>}
            <div className="h-[200px]"></div>
        </div>
        {showProveedores && <ModalProveedoresSelect onClose={() => setShowProveedores(false)} onSelect={(c) => setData(prev => ({ ...prev, proveedor: c }))}></ModalProveedoresSelect>}
        {addArticulo && <ArticulosSelect importaStock={false} onClose={() => setAddArticulo(false)} onSelect={(a) => setData(prev => ({ ...prev, articulos: [...prev.articulos, a] }))}></ArticulosSelect>}
        {editArticulo && <ModalSelect importaStock={false} articulo={editArticulo} onSelect={(a) => editarArticulo(a)} onClose={() => setEditArticulo(false)}></ModalSelect>}
        {showCancelar && <CancelarCompra compra={compra} onClose={() => setShowCancelar(false)} onSuccess={() => { onSuccess(); cargaInicial();  setShowCancelar(false) }}></CancelarCompra>}
    </div>

}

export function VerCompraModal({ onSelectV = () => { }, ...props }) {
    const proveedor = props?.compra?.Nombre;
    const [showHistorial, setShowHistorial] = useState(false);

    return <ModalBase
        icon={<ShoppingBag></ShoppingBag>}
        title="Viendo compra"
        subtitle={"Compra - Fecha: " + (transformDateSQL(props.compra.fecha)) + (proveedor ? " - Proveedor: " + proveedor : "")}
        width="100%"
        onClose={props.onClose}
    >
        <Compra {...props} modal={true} setShowHistorial={setShowHistorial}></Compra>
        {showHistorial && <HistorialStock articulo={showHistorial} onSelectC={(a) => { props.onSelectC(a); setShowHistorial(false) }} onSelectV={(a) => { onSelectV(a); setShowHistorial(false) }} onClose={() => setShowHistorial(false)}></HistorialStock>}

    </ModalBase>
}

export function CancelarCompra({ compra, onClose, onSuccess }) {
    const [motivo, setMotivo] = useState("");
    const cancelar = async (e) => {
        e.preventDefault();
        const { isConfirmed } = await Swal.fire({
            title: "Atención",
            text: "Esta acción no se puede revertir. ¿Está seguro de querer continuar?",
            showCancelButton: true,
            cancelButtonText: "Cancelar",
            confirmButtonText: "Sí, continuar",
            icon: "warning"
        })
        if (!isConfirmed) {
            onClose();
            return
        }
        const response = await api.post("/admin/compra/cancelar", { idCompra: compra.id, motivo: motivo || "Sin motivo registrado" });
        if (!response.ok)
            Swal.fire("Error", "Hubo un error al cancelar compra", "error");
        Swal.fire("Compra cancelada", "Compra cancelada con éxito", "success")
        onSuccess();
    }
    return <ModalBase
        icon={<Trash></Trash>}
        title="Cancelando compra"
        subtitle="Escriba el motivo de cancelación"
        onClose={onClose}
    >
        <form onSubmit={cancelar}>
            <TextAreaCustom label="Motivo" onChange={(e) => setMotivo(e.target.value)} value={motivo}></TextAreaCustom>
            <div className="flex justify-between mt-4">
                <ButtonCustom className="bg-orange-600">Enviar cancelación ⚠️</ButtonCustom>
                <ButtonCustom >Abortar</ButtonCustom>
            </div>
        </form>
    </ModalBase>
}