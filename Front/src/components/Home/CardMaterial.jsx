import { Calendar, Package } from "lucide-react";
import { transformDate } from "../../hooks/useGetData";

export default function CardMaterial({ material }) {
    return <div className="w-full h-26 bg-white rounded-lg shadow-md p-4 flex items-center justify-between border border-gray-200">
        <div className="text-xs grid grid-cols-[32px_1fr] items-center gap-4 w-full">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center"><Package size={18}></Package></div>
            <div className="w-full">
                <h3 className="font-bold">{material?.Nombre}</h3>
                <p className="md:text-sm text-xs text-gray-500">{material?.descr?.length > 100 ? material?.descr?.slice(0, 100) : material?.descr}</p>
                <h3 className="text-right mt-2">Fecha de compra: {transformDate(new Date().toISOString())}</h3>
            </div>

        </div>
    </div>
}