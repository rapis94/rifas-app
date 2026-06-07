export default function SelectCustom({wrapperClass="", labelClass="bg-white", label="", children, ...props}) {
    return <div className={"mt-4 border border-slate-300 px-2 py-1 rounded-lg " + wrapperClass} style={{ position: "relative" }}>
        <label htmlFor={props.id ?? props.name} className={"font-bold text-sm " + labelClass}>
            {label}
        </label>
        <select className="w-full" style={{ border: "none" }} {...props}>
            {children}
        </select>
    </div>
}