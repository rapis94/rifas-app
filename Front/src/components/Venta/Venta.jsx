import { useContext, useEffect, useState } from "react";
import SelectCustom from "../formElements/Select";
import { getTodayLocal, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { Tt3, Tt4 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import ClienteSelect, { ModalClienteSelect } from "../Cliente/ClienteSelect";
import { Eraser, Eye, PlusCircle, ShoppingBag, ShoppingCart, Trash, X } from "lucide-react";
import InputCustom from "../formElements/Input";
import TextAreaCustom from "../formElements/TextArea";
import ArticulosSelect, { ModalSelect } from "../Articulo/ArticulosSelect";
import ModalBase from "../layout/BaseModal";
import HistorialStock from "../Articulo/HistorialStock";

export default function Venta({ venta = null, onClose = () => { }, onSuccess = () => { }, modal = false, setShowHistorial = () => { } }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState({
        serie: "",
        nroFactura: "",
        total: 0,
        idMetodoPago: "",
        cliente: null,
        articulos: [],
        idVendedor: 0,
        obs: ""
    });
    const [metodosPago, setMetodosPago] = useState([]);
    const [editArticulo, setEditArticulo] = useState(false);
    const [showClientes, setShowClientes] = useState(false);
    const [addArticulo, setAddArticulo] = useState(false);
    const [showCancelar, setShowCancelar] = useState(false);

    const cargaInicial = async () => {
        const response = await api.post("/admin/metodo-pago/list");
        if (!response.ok) {
            return Swal.fire("Error", "Error al cargar los métodos de pago", "error");
        }
        setMetodosPago(response.data);
        if (venta) {
            const ventaLoad = await api.post("/admin/venta/load", { id: venta.id });
            if (!ventaLoad?.data?.venta) {
                onClose();
                return Swal.fire({
                    title: "Error",
                    text: "No fue posible cargar los datos de la venta",
                    icon: "error"
                })
            }

            setData(ventaLoad.data.venta);
        }

    }



    useEffect(() => {
        if (user) {
            cargaInicial();
            setData(prev => ({ ...prev, idVendedor: user.id }))
        }
    }, [user, venta])

    useEffect(() => {
        setData(prev => ({
            ...prev,
            total: prev.articulos.reduce((sum, art) => sum + (art.precioVenta * art.cantidad), 0)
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

    const sendVenta = async () => {
        try {
            if (!data?.articulos?.length)
                return Swal.fire("Atención!", "No ha ingresado ningun artículo en el carrito", "warning");

            if (!data?.cliente) {
                const { isConfirmed } = Swal.fire({
                    title: "Sin cliente seleccionado",
                    text: "Está a punto de ingresar una venta sin un cliente seleccionado. Desea continuar de todas formas?",
                    icon: "question",
                    confirmButtonText: "Si, ingresar sin cliente",
                    showCancelButton: true,
                    cancelButtonText: "No"
                })

                if (!isConfirmed)
                    return
            }

            const response = await api.post("/admin/venta/add", { ...data });

            if (!response?.data?.exito)
                return Swal.fire("Error", "Hubo un error al ingresar la venta", "error")
            setData({
                serie: "",
                nroFactura: "",
                total: 0,
                idMetodoPago: "",
                cliente: null,
                articulos: [],
                idVendedor: 0,
                obs: ""
            })
            Swal.fire("Éxito", "Venta ingresada con éxito", "success");
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Hubo un error al ingresar la venta", "error")
        }
    }
    return <div className="entrarIzq w-full m-auto grid grid-cols-1 md:grid-cols-[175px_1fr] gap-2 border-gray-300 shadow-md p-1 md:p-4  place-items-start text-xs md:text-normal">
        {!modal && <Tt3 className="text-left col-span-full">Nueva venta</Tt3>}
        <div className="grid grid-cols-1 gap-2">
            <Tt3 className="col-span-full !text-lg">Información básica</Tt3>
            <SelectCustom readOnly={venta} label="Método de pago" name="idMetodoPago" value={data.idMetodoPago} onChange={onChange}>
                <option value={""}>Seleccione una opción</option>
                {metodosPago.map(m => {
                    return <option key={m.id} value={m.id}>{m.Nombre}</option>
                })}
            </SelectCustom>
            {!venta ? data?.cliente ?
                <ButtonCustom onClick={() => setData(prev => ({ ...prev, cliente: null }))} className="bg-green-600 mt-4 hover:bg-red-600 justify-between">{data?.cliente?.Nombre} <X></X></ButtonCustom>
                :
                <ButtonCustom onClick={() => setShowClientes(true)} className="bg-blue-600 mt-4">Seleccione cliente</ButtonCustom>
                : <div className="p-2 mt-4 border-gray-300 border rounded-lg">
                    <b>Cliente</b><br></br>
                    {data?.cliente?.Nombre ?? "Sin asignar"}

                </div>
            }
            <InputCustom readOnly={venta} label="Serie de Factura" name="serie" value={data.serie} onChange={onChange}></InputCustom>
            <InputCustom readOnly={venta} label="Número de Factura" name="nroFactura" value={data.nroFactura} onChange={onChange}></InputCustom>
            <TextAreaCustom readOnly={venta} label="Observaciones" name="obs" value={data.obs} onChange={onChange} wrapperClass="col-span-full"></TextAreaCustom>
            {venta ? !data.cancelada ? <ButtonCustom onClick={() => setShowCancelar(true)} className="bg-red-600 col-span-full py-4">Cancelar Venta ⚠️</ButtonCustom> : <div className="bg-red-600 text-white p-4 w-full col-span-full rounded-lg font-bold">Cancelada por [ {data.responsable} ]</div> : ""}

        </div>
        <div className="w-full border rounded-lg border-gray-300 px-4">
            <div className="w-full flex p-2 justify-between">
                <Tt3 className="flex items-center gap-4">Carrito:</Tt3>
                {!venta && <ButtonCustom className="" onClick={() => setAddArticulo(true)}><PlusCircle size={14}></PlusCircle>Agregar</ButtonCustom>}
            </div>
            <div className="md:max-h-[50vh] overflow-auto">
                <table className="w-full border-gray-300 overflow-hidden rounded-lg text-xs md:text-sm">
                    <thead className="bg-blue-600 text-white text-left [&_th]:p-2 ">
                        <tr className="text-left">
                            <th>Nombre</th>
                            <th>Categoria</th>
                            <th>Precio</th>
                            <th><span className="hidden md:block">Cantidad</span></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.articulos.map((a, i) => <tr className=" [&_td]:p-2 border-b border-gray-300" onClick={venta ? null : () => setEditArticulo({ ...a, i })}>
                            <td>{a.Nombre} {a.obs && <span>({a.obs})</span>}</td>
                            <td><span className="hidden md:block"> {a?.nombrePadre ? <b>{a?.nombrePadre + "/"}</b> : ""}</span>{a.nombreCategoria}</td>
                            <td>${a.precioVenta} {a.dto > 0 && "(-"+a.dto+"%)"}</td>
                            <td>x{a.cantidad}</td>
                            {!venta ? <td> <button onClick={(e) => { e.stopPropagation(); eliminarItem(i) }} className="hover:bg-red-600 hover:text-white rounded-lg p-2 border border-gray-300 shadow-lg"><Trash size={14}></Trash></button></td>
                                :
                                <td><ButtonCustom onClick={() => setShowHistorial(a)} className="bg-white !text-black shadow-md border border-gray-300"><Eye></Eye></ButtonCustom></td>
                            }
                        </tr>)}
                    </tbody>
                </table>
            </div>
            <Tt3 className="w-full text-right mt-4">Total: $ {data.total}</Tt3>
            {!venta && <div className="flex justify-end mt-4">
                <ButtonCustom className="bg-green-600" onClick={sendVenta}><ShoppingBag size={14}></ShoppingBag> Enviar a caja</ButtonCustom>
            </div>}
            <div className="h-[200px]"></div>
        </div>
        {showClientes && <ModalClienteSelect onClose={() => setShowClientes(false)} onSelect={(c) => setData(prev => ({ ...prev, cliente: c }))}></ModalClienteSelect>}
        {addArticulo && <ArticulosSelect onClose={() => setAddArticulo(false)} onSelect={(a) => setData(prev => ({ ...prev, articulos: [...prev.articulos, a] }))}></ArticulosSelect>}
        {editArticulo && <ModalSelect articulo={editArticulo} onSelect={(a) => editarArticulo(a)} onClose={() => setEditArticulo(false)}></ModalSelect>}
        {showCancelar && <CancelarVenta venta={venta} onClose={() => setShowCancelar(false)} onSuccess={() => { onSuccess(); cargaInicial(); setShowCancelar(false) }}></CancelarVenta>}

    </div>

}

export function VerVentaModal({ onSelectV = () => { }, ...props }) {
    const cliente = props?.venta?.Nombre;
    const [showHistorial, setShowHistorial] = useState(false);

    return <ModalBase
        icon={<ShoppingBag></ShoppingBag>}
        title="Viendo venta"
        subtitle={"Venta - Fecha: " + (transformDateSQL(props.venta.fecha)) + (cliente ? " - Cliente: " + cliente : "")}
        width="100%"
        onClose={props.onClose}
    >
        <Venta {...props} modal={true} setShowHistorial={setShowHistorial}></Venta>
        {showHistorial && <HistorialStock articulo={showHistorial} onSelectV={(a) => { onSelectV(a); setShowHistorial(false) }} onClose={() => setShowHistorial(false)}></HistorialStock>}
    </ModalBase>
}


export function CancelarVenta({ venta, onClose, onSuccess }) {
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
        const response = await api.post("/admin/venta/cancelar", { idVenta: venta.id, motivo: motivo || "Sin motivo registrado" });
        if (!response.ok)
            Swal.fire("Error", "Hubo un error al cancelar venta", "error");
        Swal.fire("Venta cancelada", "Venta cancelada con éxito", "success")
        onSuccess();
    }
    return <ModalBase
        icon={<Trash></Trash>}
        title="Cancelando venta"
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