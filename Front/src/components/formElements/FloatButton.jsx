export default function FloatButton({children, ...props}){ 
    props.className = "bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-colors "+props.className;
    return <button {...props}>
        {children}
    </button>
}

export function FloatButtonContainer({children, ...props}){
    props.className = "fixed bottom-8 right-8 flex flex-col items-center gap-2 "+props.className;
    return <div {...props}>
        {children}
    </div>

}