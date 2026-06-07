import { match, norm } from "../system/DataManager/match";
import { ArrowBigDown, ChevronDown, Search, SearchIcon } from "lucide-react";
import { useEffect, useState, useRef, forwardRef, useImperativeHandle } from "react";

const SearchBox2 = forwardRef(function SearchBox2(
  { data, value = "", requerido = false, label = null, placeholder = "Busqueda rápida",
    onChange = () => { }, onClean = () => { }, matchList = [], propsToShow = [], onSelect = () => { },
    iconColor = "text-black",
    containerClass = "", tabIndex = null,
    customOptRender = () => null, optClass = "hover:bg-blue-600 hover:text-white cursor-pointer",
    sort = null, request = null
  },
  ref
) {
  const [opts, setOpts] = useState([]);
  const [search, setSearch] = useState("");
  const [focous, setFocus] = useState(false);
  const [actualOpt, setActualOpt] = useState(0);
  const [selected, setSelected] = useState(false);
  const inputRef = useRef(null);
  const filterCond = (item) =>
    search === "" ? true : (norm(search) && matchList.some((k) => match(item[k], search)));

  useEffect(() => {
    if (value) {
      setSearch(value);
      setSelected(true);
    }
  }, [value]);


  useEffect(() => {
    setOpts(data && matchList.length > 0 ? data.filter(filterCond) : data);
  }, [search, data, matchList]);

  const clear = () => {
    setSearch("");
    setSelected(false);
    onClean();
    inputRef.current.focus();
  };


  useImperativeHandle(ref, () => ({
    clear,
    focus: () => inputRef.current?.focus(),
    setValue: (v, markSelected = false) => {
      setSearch(v ?? "");
      setSelected(!!markSelected && !!v);
    },
    open: () => setFocus(true),
    close: () => setFocus(false),
    get value() { return search; },
    get isSelected() { return selected; },
  }), [search, selected, value]);

  const collator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });

  const containerRef = useRef(null);

  useEffect(() => {
    setActualOpt(0);
  }, [opts])
  const cambiarOpt = (e) => {
    if (e.key === "ArrowDown") {
      if (!opts.length) return;

      e.preventDefault();
      setActualOpt((prev) => {
        const next = Math.min(prev + 1, opts.length - 1);

        return next;
      });
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (!opts.length) return;
      const chosen = opts[Math.min(actualOpt, opts.length - 1)];
      if (!chosen) return;
      setFocus(false);
      e.target.blur();
      setSearch(propsToShow.map(prop => opts[actualOpt][prop]).join(" ")); onSelect(opts[actualOpt]); setSelected(true);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!opts.length) return;

      setActualOpt((prev) => {
        const next = Math.max(prev - 1, 0);
        return next;
      });
    }
  };
  return (
    <div
      className={`relative rounded-lg border mt-4 border-zinc-300 bg-white px-3 text-[0.95rem] text-zinc-900
        placeholder:text-zinc-400 shadow-sm outline-none transition-colors
        focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/60
        hover:border-zinc-400 search-wrapper ${containerClass}`}

      onBlur={() => setFocus(false)} onKeyDown={cambiarOpt}
    >
      {label && <label className={"bg-white font-bold " + (focous ? " text-blue-600 " : "")}>{label}</label>}

      <div className={"w-full flex items-center "}>
        <input
          ref={inputRef}
          onKeyUp={() => setFocus(true)}
          style={{ background: "none", width: "calc(100% - 10px)" }}
          required={requerido}
          readOnly={selected}
          onBlur={() => setFocus(false)}
          placeHolder={placeholder}
          className={iconColor + " py-1"}
          value={search}
          tabIndex={1}
          tabIndex
          onChange={({ target }) => { setSearch(target.value); onChange({ target }); }}
          onMouseDown={(e) => {
            setFocus(true)
          }}
        />
        {selected && <button type="button" className="text-[red]" onClick={clear}>x</button>}
        {!selected && <ChevronDown onMouseDown={(e) => { e.preventDefault(); setFocus(prev=>{if(!prev)inputRef.current.focus();  return !prev}) }} style={{ transform: (focous ? "rotate(180deg)" : "rotate(0deg)") }} className="text-primary" tabIndex={-1} />}

      </div>

      <div ref={containerRef} className={"item-list bg-gray " + (focous ? "border border-primary shadow shadow-md" : " hide")} onFocus={() => setFocus(true)}>
        {opts?.sort((a, b) => collator.compare(sort ? a[sort] : a[propsToShow[0]] ?? "", sort ? b[sort] : b[propsToShow[0]] ?? "")).map((opt, index) => {
          const customOptResult = customOptRender(opt);
          return (
            <div
              key={index}
              className={`opt text-left ${optClass} ${actualOpt == index ? "!bg-blue-600 !text-white" : ""} ${index % 2 === 0 ? "bg-gray-200" : "bg-white"}`}
              onMouseDown={() => { setFocus(false); setSearch(propsToShow.map(prop => opt[prop]).join(" ")); onSelect(opt); setSelected(true); }}
            >
              {customOptResult ? "" : propsToShow.map(prop => opt[prop]).join(" ")} {customOptResult}
            </div>
          );
        })}
        <div className={`opt ${optClass} bg-red-600 text-white`} style={{ position: "sticky", bottom: 0 }}
          onMouseDown={!search ? () => setFocus(false) : clear}>
          {search || selected ? "Limpiar" : "Cerrar"}
        </div>
      </div>
    </div>
  );
});

export default SearchBox2;
