import { useState } from "react";

export default function InputCustom({ wrapperClass = "", inputClass="", labelClass = "", label = "", icon = null, iconRight = null, ...props }) {
  const [focus, setFocus] = useState(false);
  const onFocus = (e) => {
    if (props.onFocus) {
      props.onFocus(e);
    }
    setFocus(true);
  }
  const onBlur = (e) => {
    if (props.onBlur) {
      props.onBlur(e);
    }
    setFocus(false);
  }
  return (
    <div className={"mt-4 bg-white border border-slate-300 px-2 p-1 gap-2 rounded-lg " + wrapperClass} style={{ position: "relative" }}>
      <label htmlFor={props.id ?? props.name} className={"form-label font-bold text-sm" + labelClass + (focus ? "  text-blue-600" : "")}>
        {label} {props.required ? "( * )" : ""}
      </label>
      <div className="flex gap-2 border-b border-gray-300 items-center">
        {icon && <div>{icon}</div>}
        <input className={" w-full " + inputClass} onFocus={onFocus} onBlur={onBlur}
          {...props}
        />
        {iconRight && <div>{iconRight}</div>}
      </div>
    </div>
  );
}
