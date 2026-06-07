export default function ButtonCustom({ children, ...props }) {
    props.className = "bg-blue-600  hover:scale-[0.95] cursor-pointer text-white font-medium p-2 rounded-lg flex gap-1 items-center text-xs md:text-sm " + (props?.className || "");
    return <button  {...props}>
        {children}
    </button>
}