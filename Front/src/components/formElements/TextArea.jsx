import { useState } from "react";

export default function TextAreaCustom({wrapperClass="", labelClass="", label="", ...props}) {
  const [focus, setFocus] = useState(false);
  const onFocus = (e)=>{
    if(props.onFocus){
      props.onFocus(e);
    }
    setFocus(true);
  }

  const onBlur = (e)=>{
    if(props.onBlur){
      props.onBlur(e);
    }
    setFocus(false);
  }
  return (
    <div className={"mt-4 border border-slate-300 px-2 py-1 rounded-lg "+wrapperClass} style={{position: "relative"}}>
      <label htmlFor={props.id ?? props.name} style={{ background: "white"}} className={"form-label font-bold " + (focus ? " text-blue-600 " : "") + labelClass}>
        {label}
      </label>
      <textarea onFocus={onFocus} onBlur={onBlur} className="w-full"
        {...props}        
      />
    </div>
  );
}
