import { useEffect, useState } from "react";
import ButtonCustom from "../../formElements/Button";

export default function Pager({ total, pagina, setPagina, elementosPorPagina = false, setOrden, orden, botones = [], pagerConf = false, setPagerConf = false, setElementosPorPagina = false, children }) {
    const [config, setConfig] = useState(pagerConf ? {
        ...pagerConf
    } : {
        elementos: elementosPorPagina,
        pagina: pagina
    })

    useEffect(() => {
        if (pagerConf) {
            setPagerConf(({ ...config, pagina: 1 }));
            setConfig({...config, pagina: 1});
            return;
        }
        setElementosPorPagina(config.elementos);
        setPagina(1);
    }, [config.elementos])
    useEffect(() => {
        if (pagerConf) {
            setPagerConf(({ ...config }))
            return;
        }
        setPagina(config.pagina);
    }, [config.pagina])


    return <div style={{ width: "100%" }} className=" p-4 py-2  text-primary text-xs md:text-sm rounded-lg flex flex-col gap-4">
        <h4>Resultados encontrados: {total}</h4>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between" }}>
        </div>
        <div className="w-full flex flex-col md:flex-row justify-center md:justify-between items-center" >
            <div className="flex items-center justify-center border-gray-300 border rounded-lg">
                <ButtonCustom className="bg-white !text-black w-full justify-end p-2" onClick={() => setConfig((p) => ({ ...p, pagina: p.pagina > 1 ? p.pagina - 1 : 1 }))} disabled={config.pagina === 1}>
                    Anterior
                </ButtonCustom>
                <span className="p-2 bg-gray-300">
                    {config.pagina}/{total > 0 ? Math.ceil(total / config.elementos) : 1}
                </span>
                <ButtonCustom className="w-full bg-white !text-black p-2" onClick={() => setConfig((p) => ({ ...p, pagina: p.pagina + 1 }))} disabled={(config.pagina >= Math.ceil(total / config.elementos))}>
                    Siguiente
                </ButtonCustom>
            </div>

            <div className="flex justify-center items-center gap-2">
                <input type="number" style={{ width: "60px" }} className="border  bg-white rounded-lg my-2 p-2" value={config.elementos} onChange={(e) => setConfig(prev => ({ ...prev, elementos: e.target.value >= 1 ? e.target.value : 1 }))}></input> resultados por página
            </div>

            {botones.length > 0 &&
                <div>
                    <b>Orden:</b>&nbsp;
                    {botones.map(boton => boton)}
                </div>
            }
        </div>
    </div>
}
