import { useContext, useEffect, useState } from "react";
import SelectCustom from "../formElements/Select";
import { getTodayLocal, transformDate, transformDateSQL } from "../../hooks/useGetData";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { Tt2, Tt3, Tt4 } from "../layout/titles";
import ButtonCustom from "../formElements/Button";
import ClienteSelect, { ModalClienteSelect } from "../Cliente/ClienteSelect";
import { Bell, DollarSign, Eraser, Eye, PhoneOutgoing, PlusCircle, ShoppingBag, ShoppingCart, Trash, X } from "lucide-react";
import InputCustom from "../formElements/Input";
import TextAreaCustom from "../formElements/TextArea";
import ModalBase from "../layout/BaseModal";
import { useNavigate } from "react-router-dom";
import { VerVentaModal } from "../Venta/Venta";
import { number } from "framer-motion";

export default function VerCaja({ caja = null, onClose = () => { }, onSuccess = () => { }, modal = false }) {
    const { user } = useContext(LoginContext);
    const [data, setData] = useState({ ventas: [], compras: [], movimientos: [] });
    const [ventas, setVentas] = useState([]);
    const [verPendientes, setVerPendientes] = useState(false);
    const [showAddMovimiento, setShowAddMovimiento] = useState(false);
    const [totales, setTotales] = useState({
        movimientos: 0, ventas: 0, compras: 0
    })
    const cargaInicial = async () => {
        const cajaLoad = await api.post("/admin/caja/load", { id: caja?.id });

        if (!cajaLoad?.data?.caja) {
            onClose();
            if(!modal)
                navigator("/dashboard/cajas")
            return Swal.fire({
                title: "Error",
                text: "No fue posible cargar los datos de la caja",
                icon: "error"
            })
        }
        const { movimientos, ventas, compras } = cajaLoad.data.caja;
        setTotales({
            movimientos: movimientos.reduce((sum, art) => sum + (art.cancelado ? 0 : art.monto) * 1, 0),
            ventas: ventas.reduce((sum, art) => sum * 1 + (!art.cancelada ? art.total * 1 : 0), 0),
            compras: compras.reduce((sum, art) => (sum) + (!art.cancelada ? art.total * 1 : 0), 0)
        })
        setData(cajaLoad.data.caja);

    }
    const cerrarCaja = async ()=>{
        const cerrar = await api.post("/admin/caja/cerrar", { idCaja: data?.id });
        if(!cerrar?.data?.exito)
            return Swal.fire("Error", "Hubo un error al cerrar la caja", "error")

        navigator("/dashboard/cajas");
    }
    const cargarPendientes = async () => {
        if (!data?.cierre) {
            try {
                const cajaLoad = await api.post("/admin/venta/list", { desde: '1900-01-01', soloPendientes: true });
                if (!cajaLoad.ok) {
                    setVentas([]);
                    return;
                }

                setVentas(cajaLoad.data.ventas)
            } catch (error) {
                setVentas([]);
                console.error(error);
            }
        }
    }

    useEffect(() => {
        cargarPendientes();
    }, [data])



    useEffect(() => {
        if (user) {
            cargaInicial();
        }
    }, [user, caja])


    const navigator = useNavigate();


    const onChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }



    return <div className="entrarIzq w-full m-auto gap-2 border-gray-300 shadow-md p-1 md:p-4  text-xs md:text-sm">
        <div className="grid md:grid-cols-2 grid-cols-1">
            <div className="flex flex-col gap-2">
                {!modal && <Tt3 className="text-left col-span-full">Caja {caja?.cierre ? ("Cerrada " + transformDateSQL(caja?.cierre)) : "Abierta actualmente"}</Tt3>}
                <Tt3>Saldo: $ {data.saldo}</Tt3>
                <Tt3>Saldo Incial: $ {data.saldo_inicial}</Tt3>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-3">
                <ButtonCustom onClick={() => navigator("/dashboard/cajas")}
                    className="!bg-purple-300 shadow-md border border-purple-400 !text-black px-4"
                >Ir a Cajas</ButtonCustom>
                <ButtonCustom onClick={() => navigator("/dashboard/ventas")}
                    className="!bg-blue-200 shadow-md border border-blue-300 !text-black px-4"
                >Ir a Ventas</ButtonCustom>
                <ButtonCustom onClick={() => navigator("/dashboard/compras")}
                    className="!bg-orange-200 shadow-md border border-orange-300 !text-black px-4"
                >Ir a Compras</ButtonCustom>
                <ButtonCustom onClick={() => setVerPendientes(true)}
                    className="!bg-indigo-200 shadow-md border border-indigo-300 !text-black px-4"
                >Cobrar venta <b>({ventas.length})</b> {ventas.length ? <Bell size={16} fill="currentColor" className="text-orange-300"></Bell> : ""}</ButtonCustom>
                {!data?.cierre && <ButtonCustom onClick={() => cerrarCaja()}
                    className="!bg-green-200 shadow-md border border-green-300 !text-black px-4"
                >Cerrar caja</ButtonCustom>}
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3">
            <div className="border border-gray-300 bg-gray-100 rounded-lg p-4 w-full shadow-md h-[80vh] relative">
                <Tt2 className="w-full text-center font-normal text-left">Movimientos generales</Tt2>
                <ButtonCustom className="absolute top-[10px] right-[10px]" onClick={() => setShowAddMovimiento(true)}><PlusCircle size={16}></PlusCircle ></ButtonCustom>
                <div className=" rounded-lg p-4 w-full shadow-md h-[90%] overflow-auto">
                    <table className="w-full rounded-lg overflow-hidden">
                        <thead className="text-left [&_th]:p-2 ">
                            <tr>
                                <th>
                                    Fecha
                                </th>
                                <th>
                                    Concepto
                                </th>
                                <th>
                                    Monto
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_td]:p-2">
                            {data.movimientos.map((v, i) => {
                                return <tr key={v.id} className={(i % 2 ? "bg-gray-200" : "") + (v.monto > 0 ? " text-green-800" : " text-red-600") + (v.cancelado ? " line-through !text-gray-500" : "")} >
                                    <td>{transformDateSQL(v.fecha)}</td>
                                    <td>{v.concepto}</td>
                                    <td>${v.monto}</td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                </div>
                <Tt2 className="w-full text-center">Total: ${totales.movimientos}</Tt2>
            </div>
            <div className="border border-gray-300 bg-blue-100 rounded-lg p-4 w-full shadow-md h-[80vh]">
                <Tt2 className="w-full text-left font-normal">Ventas</Tt2>
                <div className="border border-gray-300 rounded-lg p-4 w-full shadow-md h-[90%] overflow-auto">
                    <table className="w-full rounded-lg overflow-hidden">
                        <thead className="text-left [&_th]:p-2">
                            <tr>
                                <th>
                                    Fecha
                                </th>
                                <th>
                                    Cliente
                                </th>
                                <th>
                                    Monto
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_td]:p-2 text-green-800">
                            {data.ventas.map((v, i) => {
                                return <tr key={v.id} className={(i % 2 ? "bg-blue-200" : "") + (v.cancelada ? " line-through !text-gray-500" : "")}>
                                    <td>{transformDateSQL(v.fecha)}</td>
                                    <td>{v.Nombre}</td>
                                    <td>${v.total}</td>
                                </tr>
                            })}
                        </tbody>
                    </table>

                </div>
                <Tt2 className="w-full text-center">Total: ${totales.ventas}</Tt2>
            </div>

            <div className="border border-gray-300 bg-green-100 rounded-lg p-4 w-full shadow-md h-[80vh] " >
                <Tt2 className="w-full text-left font-normal">Compras por caja</Tt2>
                <div className=" rounded-lg p-4 w-full shadow-md h-[90%] overflow-auto">
                    <table className="w-full rounded-lg overflow-hidden">
                        <thead className="text-left [&_th]:p-2">
                            <tr>
                                <th>
                                    Fecha
                                </th>
                                <th>
                                    Cliente
                                </th>
                                <th>
                                    Monto
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_td]:p-2  text-red-800">
                            {data.compras.map((v, i) => {
                                return <tr key={v.id} className={(i % 2 ? "bg-green-200" : "") + (v.cancelada ? " line-through !text-gray-500" : "")}>
                                    <td>{transformDateSQL(v.fecha)}</td>
                                    <td>{v.Nombre}</td>
                                    <td>-${v.total}</td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                </div>
                <Tt2 className="w-full text-center">Total: -${totales.compras}</Tt2>
            </div>
        </div>
        <div className="h-[200px]"></div>
        {showAddMovimiento && <AddMovimiento onSuccess={() => cargaInicial()} onClose={() => setShowAddMovimiento(false)}></AddMovimiento>}
        {verPendientes && <VerVentasPendientes ventas={ventas} cargarPendientes={cargarPendientes} onSuccess={() => { cargaInicial() }} caja={data} onClose={() => setVerPendientes(false)}></VerVentasPendientes>}
    </div>

}

export function VerCajaModal({ ...props }) {
    const cliente = props?.caja?.Nombre;

    return <ModalBase
        icon={<ShoppingBag></ShoppingBag>}
        title="Viendo caja"
        subtitle={"Caja - Fecha: " + (transformDateSQL(props.caja.fecha)) + (cliente ? " - Cliente: " + cliente : "")}
        width="100%"
        onClose={props.onClose}
    >
        <VerCaja {...props} modal={true} ></VerCaja>
    </ModalBase>
}

export function VerVentasPendientes({ onClose, onSuccess, ventas, cargarPendientes }) {
    const { user } = useContext(LoginContext);
    const [selectedVenta, setSelectedVenta] = useState(false);


    const cobrar = async (venta) => {
        const response = await api.post("/admin/venta/cobrar", { idVenta: venta.id })
        if (!response.ok)
            Swal.fire("Error", "Error al cobrar la venta", "error");
        cargarPendientes();
        onSuccess();
        Swal.fire("Éxito", "Venta cobrada con éxito", "success")
    }

    useEffect(() => {
        if (user)
            cargarPendientes();
    }, [user])

    return <ModalBase
        icon={<DollarSign></DollarSign>}
        title="Ventas pendientes de cobro"
        onClose={onClose}
        width="100%"
    >
        <div className={`w-full gap-2 overflow-auto text-xs md:text-sm`}>
            <table className="w-full min-w-[600px]"  >
                <thead>
                    <tr className="text-left border-b border-gray-300">
                        <th>Fecha</th>
                        <th>Estado</th>
                        <th>Cliente</th>
                        <th>Total</th>
                        <th>Vendedor</th>
                        <th>Ver</th>
                    </tr>
                </thead>
                <tbody>
                    {ventas.map((c, i) => {
                        return <tr key={c.id} className={(i % 2 ? " bg-gray-100" : "") + " p-2"}>
                            <td>{transformDateSQL(c.fecha)} </td>
                            <td className="py-4">
                                <ButtonCustom onClick={() => cobrar(c)} className="!p-1 !px-4">Cobrar</ButtonCustom>
                            </td>
                            <td><div className="flex gap-4 items-center w-full justify-between pr-4">{c.Nombre} <ButtonCustom onClick={() => window.open("https://wa.me/598" + c.telefono)} className="bg-green-600 !p-1"><PhoneOutgoing></PhoneOutgoing>{c.telefono}</ButtonCustom></div> </td>
                            <td>$ {c.total} </td>
                            <td>{c.nombreVendedor} </td>

                            <td>
                                <ButtonCustom className="bg-white border-gray-300 !text-black shadow-md" onClick={() => setSelectedVenta(c)}> <Eye size={15}></Eye> </ButtonCustom>
                            </td>
                        </tr>

                    })}
                </tbody>
            </table>

        </div>

        {selectedVenta && <VerVentaModal venta={selectedVenta} onClose={() => setSelectedVenta(false)}></VerVentaModal>}
    </ModalBase>

}

export function AddMovimiento({ onClose, onSuccess }) {
    const [data, setData] = useState({
        tipo: 1
    });
    const change = (e) => {
        setData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const send = async (e) => {
        e.preventDefault();
        try {
            if (!data?.monto)
                return Swal.fire("Atención!", "Debe ingresar un monto", "warning");
            const response = await api.post("/admin/caja/add-movimiento", { ...data, monto: data.tipo == 1 ? data.monto : data.monto * -1 });

            if (!response.ok)
                return Swal.fire("Error", "Error al ingresar el movimeinto", "error");

            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            return Swal.fire("Error", "Error al ingresar el movimeinto", "error")

        }
    }
    return <ModalBase
        icon={<DollarSign></DollarSign>}
        title="Nuevo movimiento"
        subtitle="Ingrese los datos del movimiento"
        onClose={onClose}
    >

        <form className="w-full grid md:grid-cols-2 grid-cols-1 gap-2 " onSubmit={send}>
            <SelectCustom name="tipo" label="Tipo" onChange={change} value={data.tipo}>
                <option value={1}>Ingreso</option>
                <option value={2}>Egreso</option>
            </SelectCustom>
            <InputCustom name="concepto" label="Concepto" onChange={change} value={data.concepto}></InputCustom>
            <InputCustom icon={data.tipo == 1 ? "$" : <span className="text-red-600">-$</span>} inputClass={data.tipo == 1 ? "" : "!text-red-600"} labelClass={data.tipo == 1 ? "" : "!text-red-600"} type="number" label="Monto" name="monto" step="0.01" onChange={change} value={data.monto}></InputCustom>

            <div className="flex justify-center flex-col mt-4">
                <ButtonCustom>Guardar</ButtonCustom>
            </div>
        </form>
    </ModalBase>
}