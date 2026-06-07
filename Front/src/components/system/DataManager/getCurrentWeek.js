const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "setiembre",
  "octubre",
  "noviembre",
  "diciembre",
];



const toISO = (dt) => dt.toISOString().slice(0, 10);
const formatHuman = (dt) => `${dt.getDate()} de ${MONTHS[dt.getMonth()]}`;

export const getCurrentWeek = () => {
  const today = new Date();
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const jsDay = d.getDay(); // 0 = domingo, 1 = lunes, ...
  const diffToMonday = (jsDay + 6) % 7;

  const monday = new Date(d);
  monday.setDate(d.getDate() - diffToMonday);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return {
    start: toISO(monday),
    end: toISO(sunday),
    startLabel: formatHuman(monday),
    endLabel: formatHuman(sunday),
  };
};


/**
 * Devuelve la semana (lunes a domingo) relativa a una fecha base
 * 
 * @param {Date|string} baseDate  Fecha base (objeto Date o "YYYY-MM-DD")
 * @param {number} offsetWeeks    0 = misma semana, 1 = siguiente, -1 = anterior, etc.
 * @returns {{
 *   start: string,
 *   end: string,
 *   startLabel: string,
 *   endLabel: string
 * }}
 */
export const getWeekFrom = (baseDate, offsetWeeks = 0) => {
  // Normalizamos baseDate a Date
  const d = baseDate instanceof Date
    ? new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate())
    : (() => {
      const [year, month, day] = String(baseDate).split("-").map(Number);
      return new Date(year, month - 1, day);
    })();

  // Ajustamos por semanas (offset)
  if (offsetWeeks !== 0) {
    d.setDate(d.getDate() + offsetWeeks * 7);
  }

  const jsDay = d.getDay(); // 0 = domingo, 1 = lunes, ...
  const diffToMonday = (jsDay + 6) % 7;

  const monday = new Date(d);
  monday.setDate(d.getDate() - diffToMonday);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return {
    start: toISO(monday),
    end: toISO(sunday),
    startLabel: formatHuman(monday),
    endLabel: formatHuman(sunday),
  };
};
