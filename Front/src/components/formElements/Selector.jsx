const ZONES = ["vestibular", "distal", "lingual", "mesial", "oclusal"];

function zoneClass(zone, selected) {
    const isActive = selected === zone;
    // blanco por defecto, azul si está seleccionada, hover azul si no
    return (
        "stroke-gray-400 cursor-pointer transition-colors " +
        (isActive ? "fill-blue-600" : "fill-white hover:fill-blue-600")
    );
}

export default function Selector5({
    selected,          // "vestibular" | "lingual" | "mesial" | "distal" | "oclusal"
    onSelect,          // (zona) => void
    className = "",    // opcional, para tamaño extra (w-32 h-32, etc.)
}) {
    return (
        <svg
            viewBox="0 0 100 100"
            className={`inline-block ${className}`}
        >
            {/* borde exterior */}
            <rect
                x="0"
                y="0"
                width="100"
                height="100"
                className="fill-transparent stroke-gray-400"
            />

            {/* triángulo superior */}
            <polygon
                points="0,0 100,0 50,50"
                className={zoneClass("vestibular", selected)}
                onClick={() => onSelect?.("vestibular")}
            />

            {/* triángulo derecho */}
            <polygon
                points="100,0 100,100 50,50"
                className={zoneClass("distal", selected)}
                onClick={() => onSelect?.("distal")}
            />

            {/* triángulo inferior */}
            <polygon
                points="0,100 100,100 50,50"
                className={zoneClass("lingual", selected)}
                onClick={() => onSelect?.("lingual")}
            />

            {/* triángulo izquierdo */}
            <polygon
                points="0,0 0,100 50,50"
                className={zoneClass("mesial", selected)}
                onClick={() => onSelect?.("mesial")}
            />

            {/* cuadrado central */}
            <rect
                x="30"
                y="30"
                width="40"
                height="40"
                className={zoneClass("oclusal", selected)}
                onClick={() => onSelect?.("oclusal")}
            />
        </svg>
    );
}


export function Selector5Circle({
    selected,          // "vestibular" | "lingual" | "mesial" | "distal" | "oclusal"
    onSelect,          // (zona) => void
    className = "",    // ej: "w-32 h-32"
}) {
    return (
        <svg viewBox="0 0 100 100" className={`inline-block ${className}`}>
            {/* Círculo exterior */}
            <circle
                cx="50"
                cy="50"
                r="48"
                className="fill-transparent stroke-gray-400"
            />

            {/* Triángulo superior (diagonal) */}
            <path
                d="M 50 50 L 15 15 A 48 48 0 0 1 85 15 Z"
                className={zoneClass("vestibular", selected)}
                onClick={() => onSelect?.("vestibular")}
            />

            {/* Triángulo derecho (diagonal) */}
            <path
                d="M 50 50 L 85 15 A 48 48 0 0 1 85 85 Z"
                className={zoneClass("distal", selected)}
                onClick={() => onSelect?.("distal")}
            />

            {/* Triángulo inferior (diagonal) */}
            <path
                d="M 50 50 L 85 85 A 48 48 0 0 1 15 85 Z"
                className={zoneClass("lingual", selected)}
                onClick={() => onSelect?.("lingual")}
            />

            {/* Triángulo izquierdo (diagonal) */}
            <path
                d="M 50 50 L 15 85 A 48 48 0 0 1 15 15 Z"
                className={zoneClass("mesial", selected)}
                onClick={() => onSelect?.("mesial")}
            />

            {/* Cuadrado central */}
            <rect
                x="31"
                y="31"
                width="40"
                height="40"
                className={zoneClass("oclusal", selected)}
                onClick={() => onSelect?.("oclusal")}
            />
        </svg>
    );
}
