export function Tt1({children, ...props}){
    props.className = "font-bold text-3xl "+props.className;
    return <h1 {...props}>
        {children}
    </h1>
}
export function Tt2({children, ...props}){
    props.className = "font-bold text-2xl "+props.className;
    return <h2 {...props}>
        {children}
    </h2>
}
export function Tt3({children, ...props}){
    props.className = "font-bold text-xl "+props.className;
    return <h3 {...props}>
        {children}
    </h3>
}
export function Tt4({children, ...props}){
    props.className = "font-bold text-normal "+props.className;
    return <h4 {...props}>
        {children}
    </h4>
}
export function Tt5({children, ...props}){
    props.className = "font-medium text-normal "+props.className;
    return <h5 {...props}>
        {children}
    </h5>
}