import { useState, useEffect, useCallback } from "react";

export default function useDataManager({
  datos = [],
  pagina = 1,
  elementosPorPagina = 10,
  filtro = false,
  sort = null,
  dir = "asc",
  deps = []              // <<--- nuevo
}) {
  const [datosRender, setDatosRender] = useState([]);
  const [total, setTotal] = useState(0);
  if(!filtro){
    filtro = useCallback(()=>{ return true},[])
  }
  useEffect(() => {
    if (!Array.isArray(datos)) { setDatosRender([]); setTotal(0); return; }

    const datosFiltrados = datos.filter(filtro);
    const factor = dir === 'desc' ? -1 : 1;
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

    if (sort) {
      datosFiltrados.sort((a, b) => {
        const pick = (row) => {
          if (typeof sort == "object") {
            return row?.[sort.name]?.[sort.value]
          } else if (Array.isArray(sort)) {
            return sort.map(k => row?.[k]).join(' ')
          } else {
            return row?.[sort]
          }
        }


        const aVal = pick(a) ?? '';
        const bVal = pick(b) ?? '';
        const aNum = Number(aVal);
        const bNum = Number(bVal);
        if (!Number.isNaN(aNum) && !Number.isNaN(bNum)) return (aNum - bNum) * factor;

        return collator.compare(String(aVal), String(bVal)) * factor;
      });
    }

    setTotal(datosFiltrados.length);
    const desde = (pagina - 1) * elementosPorPagina;
    const hasta = desde + Number(elementosPorPagina);
    setDatosRender(datosFiltrados.slice(desde, hasta));
  }, [datos, pagina, elementosPorPagina, filtro, sort, dir, ...deps]); // <<--- usa deps

  return { salida: datosRender, total };
}

