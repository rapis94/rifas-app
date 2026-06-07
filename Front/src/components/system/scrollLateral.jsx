export default function scrollLateral(elemento, dir, distancia = null, opts = {}) {
    if (!elemento) return;

    const sign =
        dir === "left" || dir === -1 ? -1 :
            dir === "right" || dir === 1 ? 1 :
                0;

    if (sign === 0) return;

    // Distancia por defecto: 80% del ancho visible del contenedor
    const delta = (distancia ?? Math.round(elemento.clientWidth * 0.8)) * sign;

    const behavior = opts.behavior ?? "smooth"; // "smooth" o "auto"
    const clamp = opts.clamp ?? true;

    let target = elemento.scrollLeft + delta;

    if (clamp) {
        const max = Math.max(0, elemento.scrollWidth - elemento.clientWidth);
        if (target < 0) target = 0;
        if (target > max) target = max;
    }

    // scrollTo es más consistente que asignar scrollLeft directo
    elemento.scrollTo({ left: target, behavior });
}
