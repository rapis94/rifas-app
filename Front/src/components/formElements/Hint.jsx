import { X } from "lucide-react";
import { useState } from "react";
import { BsQuestionCircle } from "react-icons/bs";

export default function Hint({size=24, title="Ayuda", className="", children}) {
    const [show, setShow] = useState(false);
    return <div className={"relative h-full flex-col align-end justify-end " + className}>
        <BsQuestionCircle size={size} onClick={()=>setShow(prev=>!prev)}></BsQuestionCircle>
        {show && <div onClick={()=>setShow(false)} className="w-[100%] absolute bg-white z-1056 p-2 shadow shadow-lg border border-gray-600 rounded-lg">
            <div className="w-full flex justify-between pb-2"><b>{title}</b> <X size={16}></X></div>
           {children}
        </div>}
    </div>
}
