// src/hooks/useMonthlyCalendar.js
import { useMemo, useState, useCallback } from 'react'
import dayjs from 'dayjs'
import 'dayjs/locale/es'

/**
 * Hook de calendario mensual
 * @param {Object} opts
 * @param {string|Date|dayjs} opts.initialDate - fecha inicial (default: hoy)
 * @param {0|1} opts.weekStartsOn - 0=Domingo, 1=Lunes (default: 0)
 * @param {string|Date} [opts.minDate] - fecha mínima seleccionable (opcional)
 * @param {string|Date} [opts.maxDate] - fecha máxima seleccionable (opcional)
 */
export default function useMonthlyCalendar({
  initialDate = dayjs(),
  weekStartsOn = 0,
  minDate,
  maxDate,
} = {}) {
  const [cursor, setCursor] = useState(() => dayjs(initialDate))
  const [selected, setSelected] = useState(null)

  const locale = 'es'
  dayjs.locale(locale)

  const isDisabled = useCallback((d) => {
    if (minDate && dayjs(d).isBefore(minDate, 'day')) return true
    if (maxDate && dayjs(d).isAfter(maxDate, 'day')) return true
    return false
  }, [minDate, maxDate])

  // Primer día visible del grid (inicio de semana conteniendo el 1° del mes)
  const gridStart = useMemo(() => {
    const firstOfMonth = cursor.startOf('month')
    const weekday = firstOfMonth.day() // 0..6 (0=Dom)
    // desplazamiento para pararnos en el inicio de semana elegido
    const diff = (weekday - weekStartsOn + 7) % 7
    return firstOfMonth.subtract(diff, 'day')
  }, [cursor, weekStartsOn])

  const monthYearLabel = useMemo(
    () => cursor.format('MMMM YYYY'),
    [cursor]
  )

  // 6 semanas x 7 días = 42 celdas
  const weeks = useMemo(() => {
    const cells = []
    let d = gridStart
    for (let i = 0; i < 42; i++) {
      const inCurrentMonth = d.month() === cursor.month()
      cells.push({
        key: d.format('YYYY-MM-DD'),
        date: d,
        label: d.date(),
        inCurrentMonth,
        isToday: d.isSame(dayjs(), 'day'),
        isSelected: selected ? d.isSame(selected, 'day') : false,
        disabled: isDisabled(d),
      })
      d = d.add(1, 'day')
    }
    // dividir en semanas
    const weeksArr = []
    for (let i = 0; i < cells.length; i += 7) {
      weeksArr.push(cells.slice(i, i + 7))
    }
    return weeksArr
  }, [cursor, gridStart, selected, isDisabled])

  const goPrevMonth = useCallback(() => {
    setCursor((c) => c.subtract(1, 'month'))
  }, [])
  const goNextMonth = useCallback(() => {
    setCursor((c) => c.add(1, 'month'))
  }, [])
  const setMonth = useCallback((anyDate) => {
    setCursor(dayjs(anyDate))
  }, [])
  const selectDate = useCallback((d) => {
    if (!isDisabled(d)) setSelected(dayjs(d))
  }, [isDisabled])

  // Nombres de días (encabezado)
  const weekDays = useMemo(() => {
    const base = weekStartsOn === 1
      ? ['Lu','Ma','Mi','Ju','Vi','Sa','Do']
      : ['Do','Lu','Ma','Mi','Ju','Vi','Sa']
    return base
  }, [weekStartsOn])

  return {
    cursor,                 // dayjs del mes actual del grid
    selected,               // dayjs seleccionado o null
    monthYearLabel,         // "agosto 2025"
    weekDays,               // ["Do","Lu",...]
    weeks,                  // [[{date, label, ...} x7] x6]
    goPrevMonth,
    goNextMonth,
    selectedFormatted: selected ? selected.format("YYYY-MM-DD") : null,
    setMonth,
    selectDate,
  }
}
