import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";

export default function InputPassword({ wrapperClass = "", labelClass = "", label = "", ...props }) {
  const [show, setShow] = useState(false);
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
    <div className={"mt-4 bg-white border border-slate-300 px-2 pt-1 pb-1 flex rounded-lg " + wrapperClass} style={{ position: "relative" }}>

      <div className="w-full">
        <label htmlFor={props.id ?? props.name} className={"form-label font-bold text-sm" + labelClass + (focus ? "  text-blue-600" : "")}>
          {label}
        </label>
        <input className=" w-full" onFocus={onFocus} onBlur={onBlur}
          {...props}
          type={show ? 'text' : 'password'}
        />

      </div>
      <button type="button" className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted"
        onClick={() => setShow(s => !s)}>
        {show ? <EyeClosed size={14}></EyeClosed> : <Eye size={14}></Eye>}
      </button>
    </div>
  );
}
