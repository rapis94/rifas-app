import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import { match, norm } from "../../match";
import { Search, SearchIcon } from "lucide-react";
/**
 * 
 * @param {data} array Objects
 * @param {onSelect} function 
 * 
 */
export default function SearchBox({ data, onChange=()=>{}, label=null, icon=<SearchIcon className="text-primary" size={15}/>, matchList = [], placeholder="Busqueda rápida", containerClass = "bg-gray/30 border rounded-lg border-gray p-1 text-sm lg:text-base flex items-center gap-x-2", optClass = "hover:bg-aquaDark hover:text-white cursor-pointer", propsToShow = [], iconColor = "text-primary", onSelect = () => { } }) {
    const [opts, setOpts] = useState([]);
    const [search, setSearch] = useState("");
    const [focous, setFocus] = useState(false)
    const filterCond = (item) =>
        norm(search) &&
        matchList.some((k) => match(item[k], search));

    useEffect(() => {
        setOpts(data?.filter(filterCond))
    }, [search])


    const clear = () => {
        setSearch("")
    }

    const collator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });

    return (
        <div className={`${containerClass} search-wrapper`} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
            {label && <label style={{position: "absolute", top: "-10px", left: "20px"}} className="bg-white text-primary">{label}</label>}
            {icon}
            <input style={{ background: "none", width: "100%" }} placeholder={placeholder} className={iconColor} value={search} onChange={(e) => {setSearch(e.target.value); onChange(e)}}></input>
            <div className={"item-list bg-gray " + (focous && search != "" ? "border border-primary shadow shadow-md" : " hide")} onFocus={() => setFocus(true)}>
                {
                    opts?.sort((a, b) => collator.compare(a[propsToShow[0]] ?? "", b[propsToShow[0]] ?? "")).map((opt, index) => {
                        return <div key={index} className={`opt ${optClass} ${index % 2 == 0 ? "bg-grayLight" : "bg-white" }`} onClick={() => { setFocus(false); setSearch(propsToShow.map(prop => opt[prop]).join(" ")); onSelect(opt); clear(); }}>{propsToShow.map(prop => opt[prop]).join(" ")}</div>
                    })
                }
            <div  className={`opt ${optClass} danger`} style={{position: "sticky", bottom: "0px"}} onClick={() => { setFocus(false);}}>Cerrar</div>

            </div>
        </div>
    )
}