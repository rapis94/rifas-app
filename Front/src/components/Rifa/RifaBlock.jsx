import { Pencil } from "lucide-react";
import { transformDate } from "../../hooks/useGetData";
import ButtonCustom from "../formElements/Button";
import api, { server } from "../../network/api";

export default function RifaBlock({ data, i, onEdit, onDetalles }) {
    const fotos = Array.isArray(data.fotos) ? data.fotos : JSON.parse(data.fotos);
    return <div className="bg-white shadow-xl p-4 w-[350px] rounded-2xl entrarIzq" style={{ animationDelay: i / 5 }} >
        <div className="border-b border-blue-800 grid grid-cols-2 items-center pb-4">
            <div className="text-blue-800 font-medium flex gap-2">
                <button className="p-2 hover:text-gray-200 cursor-pointer hover:bg-blue-600 rounded-full" onClick={() => onEdit(data)}><Pencil size={16}></Pencil></button>
                {data.Nombre}
            </div>

            <span className="text-gray-600 text-sm text-right">{transformDate(data.fecha_sorteo)}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="grid grid-cols-1 gap-4 py-4 text-xs">
                <div>
                    <b>Cantidad de números:</b>
                    <br></br>
                    {data?.numeros}
                </div>
                <div className="">
                    Vendidos: {data?.vendidos || 0}<br></br>
                    Disponibles: {data?.disponibles || 0}
                </div>
                <div className="text-xs col-span-full border-t border-gray-300 pt-4">
                    {data?.descr || "Sin descripción"}
                </div>

            </div>
            <div className="max-h-[200px] mb-4">

                <h4 className="font-bold mt-2">Premio:</h4>
                <h4 className="font-bold text-center text-sm">{data.premioName || "Sin definir"}</h4>
                {fotos ? <img className="aspect-[2/1] object-cover max-h-[160px] m-auto" src={server + "/fotos/premios/" + fotos[0]}></img> : <h4 className="text-center">No hay fotos disponibles</h4>}

            </div>
        </div>
        <div className="flex gap-4 justify-between">
            <ButtonCustom variant="invert" onClick={()=>onDetalles(data)}>Ver detalles</ButtonCustom>
            <ButtonCustom variant="">Comprar números</ButtonCustom>
        </div>
    </div>
}