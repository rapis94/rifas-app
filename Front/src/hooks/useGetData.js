
export function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function comprobarHoy(fecha) {
  const now = new Date(getTodayLocal()); // o new Date()
  const fechaDt = new Date(fecha);

  const hoy = startOfDay(now);

  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);

  return startOfDay(fechaDt).getTime() <= ayer.getTime();
}

export function getTodayLocal(time = false) {
  const now = new Date(); // hora LOCAL del sistema

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  if (!time) {
    return `${year}-${month}-${day}`;
  }

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  // Formato compatible con <input type="datetime-local">
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function transformDateSQL(date) {
  if (!date) {
    return null;
  }
  const time = date.indexOf(" ");
  if (time != -1) {
    const ymd = date.split(" ")[0].split("-").reverse().join("/");
    const hours = date.split(" ")[1].split(".")[0];
    return ymd + " " + hours;
  } else {
    return date.split(" ")[0].split("-").reverse().join("/")
  }
}


export function transformDate(date) {
  if (!date) {
    return null;
  }
  const time = date.indexOf(".");
  if (time != -1) {
    const ymd = date.split("T")[0].split("-").reverse().join("/");
    const hours = date.split("T")[1].split(".")[0];
    return ymd + " " + hours;
  } else {
    return date.split("T")[0].split("-").reverse().join("/")
  }
}


export const ENUMTipos = {
  "text": "Texto",
  "number": "Número",
  "date": "Fecha"
}

export function formatFloat(value, decimals = 2, locale = "es-UY") {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export const paises = [
  { id: 1, pais: "Uruguay", codigo: "598", codigolabel: "UY", bandera: "🇺🇾" },
  { id: 2, pais: "Brasil", codigo: "55", codigolabel: "BR", bandera: "🇧🇷" },
  { id: 3, pais: "Argentina", codigo: "54", codigolabel: "AR", bandera: "🇦🇷" },
  { id: 4, pais: "España", codigo: "34", codigolabel: "ES", bandera: "🇪🇸" },
  { id: 5, pais: "Bolivia", codigo: "591", codigolabel: "BO", bandera: "🇧🇴" },
  { id: 6, pais: "Chile", codigo: "56", codigolabel: "CL", bandera: "🇨🇱" },
  { id: 7, pais: "Colombia", codigo: "57", codigolabel: "CO", bandera: "🇨🇴" },
  { id: 8, pais: "Costa Rica", codigo: "506", codigolabel: "CR", bandera: "🇨🇷" },
  { id: 9, pais: "Cuba", codigo: "53", codigolabel: "CU", bandera: "🇨🇺" },
  { id: 10, pais: "República Dominicana", codigo: "1", codigolabel: "DO", bandera: "🇩🇴" },
  { id: 11, pais: "Ecuador", codigo: "593", codigolabel: "EC", bandera: "🇪🇨" },
  { id: 12, pais: "El Salvador", codigo: "503", codigolabel: "SV", bandera: "🇸🇻" },
  { id: 13, pais: "Guatemala", codigo: "502", codigolabel: "GT", bandera: "🇬🇹" },
  { id: 14, pais: "Honduras", codigo: "504", codigolabel: "HN", bandera: "🇭🇳" },
  { id: 15, pais: "México", codigo: "52", codigolabel: "MX", bandera: "🇲🇽" },
  { id: 17, pais: "Panamá", codigo: "507", codigolabel: "PA", bandera: "🇵🇦" },
  { id: 18, pais: "Paraguay", codigo: "595", codigolabel: "PY", bandera: "🇵🇾" },
  { id: 19, pais: "Perú", codigo: "51", codigolabel: "PE", bandera: "🇵🇪" },
  { id: 20, pais: "Puerto Rico", codigo: "1", codigolabel: "PR", bandera: "🇵🇷" },
  { id: 21, pais: "Venezuela", codigo: "58", codigolabel: "VE", bandera: "🇻🇪" },
];
