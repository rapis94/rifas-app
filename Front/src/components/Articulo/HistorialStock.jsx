import { BarChart3, Newspaper } from "lucide-react";
import ModalBase from "../layout/BaseModal";
import { Tt3 } from "../layout/titles";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/LoginContext";
import api from "../../network/api";
import Swal from "sweetalert2";
import { transformDateSQL } from "../../hooks/useGetData";

export default function HistorialStock({ articulo, onClose, onSelectV = () => { }, onSelectC = () => { } }) {
    const { user } = useContext(LoginContext);
    const [ventas, setVentas] = useState([]);
    const [compras, setCompras] = useState([]);

    const cargaInicial = async () => {
        try {
            console.log(articulo)
            const response = await api.post("/admin/articulo/historial-stock", { ...articulo });
            if (!response?.data?.exito)
                return Swal.fire({
                    title: "Error",
                    text: "No fue posible cargar los datos históricos de stock",
                    icon: "error"
                })

            setCompras(response.data.compras);
            setVentas(response.data.ventas);

        } catch (error) {
            console.error(error);
            Swal.fire({
                title: "Error",
                text: "No fue posible cargar los datos históricos de stock",
                icon: "error"
            })
        }

    }


    useEffect(() => {
        if (user)
            cargaInicial();
    }, [user])

    return <ModalBase
        onClose={onClose}
        icon={<Newspaper></Newspaper>}
        title={"Historial de movimientos "}
        subtitle="Ver historial de compras y ventas"
        width="100%"
    >

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 ">
            <Tt3 className="col-span-full">{articulo.Nombre}</Tt3>
            <div className="w-full">
                <Tt3>Ventas (Salidas de stock)</Tt3>
                <table className="w-full border border-collapse border-gray-300 rounded-xl overflow-hidden text-xs md:text-sm">
                    <thead className="bg-blue-600 text-white [&_th]:p-1 [&_th]:px-2 text-left">
                        <tr>
                            <th>Fecha</th><th>Factura</th><th>Valor</th><th><span className="hidden md:block">Cantidad</span></th><th>Cliente</th><th>Observaciones</th>
                        </tr>
                    </thead>
                    <tbody className="[&_td]:p-1 [&_td]:px-2">
                        {ventas.map((v, i) => <tr className={(i % 2 ? "bg-gray-300" : "") + " hover:bg-blue-300"} onClick={() => onSelectV(v)}>
                            <td>{transformDateSQL(v.fecha)}</td>
                            <td>{v.serie}-{v.nroFactura}</td>
                            <td>${v.precioVenta}</td>
                            <td>x{v.cantidad}</td>
                            <td>{v.Nombre}</td>
                            <td>{v.obs}</td>
                        </tr>)}
                    </tbody>

                </table>
            </div>
            <div className="w-full">
                <Tt3>Compras (Entradas a stock)</Tt3>
                <table className="w-full border border-collapse border-gray-300 rounded-xl overflow-hidden text-xs md:text-sm">
                    <thead className="bg-blue-600 text-white [&_th]:p-1 [&_th]:px-2 text-left">
                        <tr>
                            <th>Fecha</th><th>Factura</th><th>Costo</th><th><span className="hidden md:block">Cantidad</span> </th><th>Proveedor</th><th>Observaciones</th>
                        </tr>
                    </thead>
                    <tbody className="[&_td]:p-1 [&_td]:px-2">
                        {compras.map((v, i) => <tr className={(i % 2 ? "bg-gray-300" : "") + " hover:bg-blue-300"} onClick={() => onSelectC(v)}>
                            <td>{transformDateSQL(v.fecha)}</td>
                            <td>{v.serie}-{v.nroFactura}</td>
                            <td>${v.costo}</td>
                            <td>x{v.cantidad}</td>
                            <td>{v.Proveedor}</td>
                            <td>{v.obs}</td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
        </div>


    </ModalBase>
}