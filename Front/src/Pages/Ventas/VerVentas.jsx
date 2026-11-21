import { useState, useEffect, useMemo, useContext } from "react";
import api from "../../network/api";
import { cargarRifas } from "../../components/system/data";
import { LoginContext } from "../../context/LoginContext";
import ButtonCustom from "../../components/formElements/Button";
import useDataManager from "../../components/system/DataManager/dataManager";
import Pager from "../../components/system/DataManager/Pager";
import { Pencil } from "lucide-react";
import ModalBase from "../../components/layout/BaseModal";
import Swal from "sweetalert2";

function telefonoWhatsApp(valor) {
    let telefono = String(valor || "").replace(/\D/g, "");
    if (telefono.startsWith("00")) telefono = telefono.slice(2);
    if (telefono.startsWith("0")) telefono = `598${telefono.slice(1)}`;
    else if (telefono && !telefono.startsWith("598") && telefono.length <= 8) telefono = `598${telefono}`;
    return telefono;
}

export default function VerVentas() {
    const { user } = useContext(LoginContext);
    const [ventas, setVentas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [edicion, setEdicion] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [errorEdicion, setErrorEdicion] = useState("");
    const [rifasBase, setRifasBase] = useState([]);
    const [pagerConfig, setPagerConfig] = useState({
        pagina: 1,
        elementos: 25,

    });
    const [filtros, setFiltros] = useState({
        desde: new Date().toISOString().slice(0, 10),
        hasta: new Date().toISOString().slice(0, 10),
        estado: "", vendedor: ""
    });

    async function cargarVentas() {
        setLoading(true);
        try {
            const data = await api.post("/admin/ventas/cargar-ventas", filtros);
            setVentas(data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
        const resp = await cargarRifas();
        setRifasBase(Array.isArray(resp) ? resp : []);
    }

    const rifas = useMemo(() => {
        return rifasBase.filter(rifa => user && (user.tipoUsuario == 1 || rifa.idUsuario == user.id)).map(rifa => {
            const ventasRifa = ventas.filter(v => v.idRifa == rifa.id && v.estado != "cancelado");
            const numeros = ventasRifa.flatMap(v => v.numeros ? v.numeros.split(",") : []);
            return { ...rifa, numeros };
        });
    }, [rifasBase, ventas, user]);
    useEffect(() => {
        cargarVentas();
    }, []);

    function handleChange(e) {
        setFiltros({ ...filtros, [e.target.name]: e.target.value });
    }

    async function guardarDatos(e) {
        e.preventDefault();
        setGuardando(true);
        setErrorEdicion("");
        const result = await api.post("/admin/ventas/actualizar-datos", edicion);
        setGuardando(false);
        if (!result.ok || !result.data?.exito) {
            setErrorEdicion(result.data?.mensaje || "No se pudieron guardar los datos. Intentá nuevamente.");
            return;
        }
        setVentas(prev => prev.map(v => v.id === edicion.id ? { ...v, ...result.data.venta } : v));
        setEdicion(null);
    }

    function handleSubmit(e) {
        e.preventDefault();
        cargarVentas();
    }

    async function notificar(venta) {
        const telefono = telefonoWhatsApp(venta.Telefono);
        if (!telefono) {
            await Swal.fire("Teléfono faltante", "Editá los datos de la venta para agregar un teléfono.", "warning");
            return;
        }
        window.open(`https://api.whatsapp.com/send?phone=${telefono}&text=${encodeURIComponent("Su pago fue confirmado, muchas gracias")}`, "_blank", "noopener,noreferrer");
    }

    async function confirmar(venta) {
        const result = await api.post("/admin/ventas/confirmar", { id: venta.id });
        if (!result.ok) {
            await Swal.fire("Error", "No se pudo confirmar la venta. Intentá nuevamente.", "error");
            return;
        }
        setVentas(prev => prev.map(v => v.id === venta.id ? { ...v, estado: "confirmado" } : v));
        const respuesta = await Swal.fire({
            title: "Venta confirmada",
            text: "¿Querés notificar al cliente por WhatsApp?",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "Notificar por WhatsApp",
            cancelButtonText: "No, gracias",
        });
        if (respuesta.isConfirmed) {
            notificar(venta);
        }
    }
    async function cancelar(id) {
        const result = api.post("/admin/ventas/cancelar", { id });
        cargarVentas();
    }

    const dataManager = useDataManager({
        datos: ventas,
        pagina: pagerConfig.pagina,
        elementosPorPagina: pagerConfig.elementos
    })

    return (
        <div className="p-4">
            <h1 className="text-4xl font-black my-4 px-8 text-blue-600 border-b ">Ventas</h1>
            <form
                onSubmit={handleSubmit}
                className="flex flex-wrap gap-3 items-end mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <div className="flex flex-col col-span-2">
                        <label className="text-sm text-gray-600 mb-1">Desde</label>
                        <input
                            type="date"
                            name="desde"
                            value={filtros.desde}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-2 py-1"
                        />
                    </div>

                    <div className="flex flex-col col-span-2">
                        <label className="text-sm text-gray-600 mb-1">Hasta</label>
                        <input
                            type="date"
                            name="hasta"
                            value={filtros.hasta}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-2 py-1"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-gray-600 mb-1">Cliente</label>
                        <input
                            type="text"
                            name="cliente"
                            value={filtros.cliente}
                            onChange={handleChange}
                            placeholder="Nombre - Télefono"
                            className="border border-gray-300 rounded px-2 py-1"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-gray-600 mb-1">Vendedor</label>
                        <input
                            type="text"
                            name="vendedor"
                            value={filtros.vendedor}
                            onChange={handleChange}
                            placeholder="Nombre"
                            className="border border-gray-300 rounded px-2 py-1"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm text-gray-600 mb-1">Estado</label>
                        <select
                            name="estado"
                            value={filtros.estado}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-2 py-1"
                        >
                            <option value="">Todos</option>
                            <option value="pendiente">Pendiente</option>
                            <option value="confirmado">Confirmado</option>
                            <option value="cancelado">Cancelado</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-gray-600 mb-1">Rifa</label>
                        <select
                            name="rifa"
                            value={filtros.rifa}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-2 py-1"
                        >
                            <option value={""}>Todas</option>
                            {rifas.map(r => <option value={r.id} key={r.id}>{r.Nombre}</option>)}
                        </select>
                    </div>
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700"
                >
                    Filtrar
                </button>
            </form>
            <div className="w-full">
                <h1 className="font-bold">Totales por rifa:</h1>
                {rifas.map(r => {
                    return <h4>{r.Nombre}: {r.numeros.length} - ${r.precio * r.numeros.length}</h4>
                })}

            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <Pager pagerConf={pagerConfig} setPagerConf={setPagerConfig} total={dataManager.total}></Pager>
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="px-3 py-2">ID</th>
                            <th className="px-3 py-2">Rifa</th>
                            <th className="px-3 py-2">Nombre</th>
                            <th className="px-3 py-2">Teléfono</th>
                            <th className="px-3 py-2">Números</th>
                            <th className="px-3 py-2">Vendedor</th>
                            <th className="px-3 py-2">Estado</th>
                            <th className="px-3 py-2">Fecha</th>
                            <th className="px-3 py-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan={9} className="px-3 py-4 text-center text-gray-500">
                                    Cargando...
                                </td>
                            </tr>
                        )}

                        {!loading && ventas.length === 0 && (
                            <tr>
                                <td colSpan={9} className="px-3 py-4 text-center text-gray-500">
                                    Sin resultados
                                </td>
                            </tr>
                        )}

                        {!loading &&
                            dataManager.salida.map((v) => (
                                <tr key={v.id} className="border-t border-gray-200">
                                    <td className="px-3 py-2">{v.id}</td>
                                    <td className="px-3 py-2">{v.Rifa}</td>
                                    <td className="px-3 py-2">{v.Nombre}</td>
                                    <td className="px-3 py-2">{telefonoWhatsApp(v.Telefono) ? <a href={`https://api.whatsapp.com/send?phone=${telefonoWhatsApp(v.Telefono)}`} target="_blank" rel="noopener noreferrer" aria-label={`Abrir WhatsApp de ${v.Telefono}`} className="inline-flex items-center gap-2 rounded bg-green-600 px-2 py-1 text-white hover:bg-green-700"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.45 0 .08 5.37.08 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.95 11.95 0 0 0 5.84 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.24-6.2-3.5-8.41ZM12.05 21.84h-.01c-1.85 0-3.66-.5-5.24-1.44l-.38-.23-3.68.97.98-3.59-.25-.37a9.92 9.92 0 0 1-1.52-5.21c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.45 9.86-9.75 9.86Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.08-.8.38-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.08 2.89 1.23 3.09.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" /></svg>{v.Telefono}</a> : v.Telefono}</td>
                                    <td className="px-3 py-2 max-w-[400px] "><div className="flex flex-wrap gap-2">{v.numeros?.split ? v.numeros.split(",").map(n => <span className="p-1 bg-blue-600 text-white text-center min-w-[24px]">{n}</span>) : ""}</div></td>
                                    <td className="px-3 py-2">{v.Vendedor}</td>
                                    <td className="px-3 py-2">
                                        <span
                                            className={
                                                "px-2 py-0.5 rounded text-xs font-medium " +
                                                (v.estado === "confirmado"
                                                    ? "bg-green-100 text-green-700"
                                                    : v.estado === "cancelado"
                                                        ? "bg-red-100 text-red-700"
                                                        : "bg-yellow-100 text-yellow-700")
                                            }
                                        >
                                            {v.estado}
                                        </span>
                                    </td>
                                    <td className="px-3 py-2">{v.fecha}</td>
                                    <td className="px-3 py-2">
                                        <button type="button" className="p-2 text-blue-600 hover:bg-blue-50 rounded" aria-label={`Editar datos de la venta ${v.id}`} title="Editar datos personales" onClick={() => { setErrorEdicion(""); setEdicion({ id: v.id, Nombre: v.Nombre || "", Telefono: v.Telefono || "", Telefono2: v.Telefono2 || "" }); }}><Pencil size={18} /></button>
                                        {(v.estado === "pendiente"
                                            ? <div>
                                                <ButtonCustom onClick={() => { confirmar(v) }}>Confirmar</ButtonCustom>
                                                <ButtonCustom className="bg-red-600" onClick={() => { cancelar(v.id) }}>Cancelar</ButtonCustom>
                                            </div>
                                            : v.estado === "cancelado"
                                                ? ""
                                                : <ButtonCustom onClick={() => notificar(v)}>Notificar</ButtonCustom>)}

                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
            {edicion && <ModalBase title={`Editar datos de la venta #${edicion.id}`} icon={<Pencil size={18} />} onClose={() => { if (!guardando) setEdicion(null); }} maxWidth="95vw">
                <form onSubmit={guardarDatos} className="flex flex-col gap-4 p-3">
                    {[["Nombre", "Nombre"], ["Telefono", "Teléfono"], ["Telefono2", "Teléfono alternativo"]].map(([name, label]) => <label key={name} className="flex flex-col gap-1 text-sm text-gray-700">
                        {label}
                        <input autoFocus={name === "Nombre"} required={name !== "Telefono2"} type={name === "Nombre" ? "text" : "tel"} value={edicion[name]} onChange={e => setEdicion(prev => ({ ...prev, [name]: e.target.value }))} className="border border-gray-300 rounded px-3 py-2" />
                    </label>)}
                    {errorEdicion && <p role="alert" className="text-sm text-red-600">{errorEdicion}</p>}
                    <div className="flex justify-end gap-2">
                        <button type="button" disabled={guardando} onClick={() => setEdicion(null)} className="px-4 py-2 rounded border border-gray-300">Cancelar</button>
                        <button type="submit" disabled={guardando} className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50">{guardando ? "Guardando..." : "Guardar"}</button>
                    </div>
                </form>
            </ModalBase>}
        </div>
    );
}
