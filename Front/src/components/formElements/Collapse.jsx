import { useEffect, useState } from "react"

export function Collapse({label="", fatherClass="", show=false, arrow=true, children, ...props}){
    const [showContent, setShowContent] = useState(show);
    useEffect(()=>{
        setShowContent(show);
    },[show])

return <div className={"w-full " + fatherClass} {...props} >
            <div className="border border-gray-300 p-2 w-full bg-blue-100 text-white shadow shadow-lg" onClick={()=>setShowContent(prev=>!prev)}>
                <h4 className="font-bold text-slate-800">{label}</h4>
            </div>
            <div className="body mb-3" style={{maxHeight: showContent ? "1500px" : "0px", overflow: "hidden"}}>
                {children}
            </div>
    </div>
}

export function ItemCollapse({index=0, children, ...props}){
    props.className = `border pl-6 py-2 pr-2 border-b border-gray-300 ${index % 2 == 0 ? "bg-white":"bg-slate-200"} ` + props.className
    return <div {...props}>
        {children}
    </div>
}