export default function TableCustom({ thead = "[&_th]:!bg-blue-600", children, ...props }) {
    const classResult = "bg-white rounded-2xl overflow-hidden [&_td]:border-b [&_td]:!border-gray-800/20  [&_th]:text-sm [&_td]:text-sm [&_td]:p-2 [&_td]:!py-1 [&_th]:p-2 [&_th]:text-left [&_th]:text-white " + thead
    return <table {...props} className={classResult}>
        {children}
    </table>
}