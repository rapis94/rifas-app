export default function ButtonCustom({ children, variant = "default", ...props }) {
    const variants = {
        default: "text-white bg-blue-600 hover:bg-blue-900 hover:border-[1px] hover:border-blue-800",
        invert: "text-blue-800 border-[1px] border-blue-800 hover:bg-blue-800 hover:text-white",
        custom: ""
    }

    const variantClass = variants[variant] ?? variants.default;
    const classResult = "hover:scale-[0.95] cursor-pointer font-medium p-2 rounded-lg flex gap-1 items-center text-xs md:text-sm " + variantClass + " " + (props?.className || "");

    return <button {...props} className={classResult}>
        {children}
    </button>
}