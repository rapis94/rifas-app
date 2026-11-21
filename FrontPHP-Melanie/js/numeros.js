let pagina = 1;
let search = "";
let rifa = 6;
let server = "https://api-rifapp.mew.uy";
let selected = [];

async function comprarNumeros(){
    if(selected.length === 0){
        Swal.fire({
            title: "Debe seleccionar números",
            text: "No seleccionó ningun número para comprar. Toque en los números que desee y luego vuelva a hacer click en comprar",
            icon: "question"
        })
        return;
    }
    abrirModal();
}
async function cargarNumeros() {
    renderSeleccionadoa()
    try {

        const response = await fetch(server +
            "/public/data/cargar-numeros",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                body: JSON.stringify({
                    id: rifa,
                    page: pagina,
                    search
                })
            },

        );

        const data = await response.json()
        const numeros = data.data || [];
        const div = document.getElementById("numeros");
        div.innerHTML =
            numeros.map(numero => {
                const isSelected = selected.find(n => n === numero.numero);
                const disponible = numero.estado === "disponible";
                return `
                <button
                    class="border border-primary border-[2px] ${disponible
                        ? isSelected ? "bg-secondary  text-primary" : "bg-primary text-secondary"
                        : "bg-gray-600 text-white"
                    } p-2 rounded-xl"
                    ${!isSelected && disponible ? `onclick="seleccionarNumero(${numero.numero})"` : isSelected ? `onclick="deseleccionarNumero(${numero.numero})"` :`onclick="Swal.fire('Lo sentimos', 'Este número no está disponible', 'warning')"`}
                >
                    <b>${isSelected ? "<i class='fa-solid fa-trash'></i>" :
                        (!disponible ? "<i class='fa-solid fa-xmark'></i>" :
                            "<i class='fa-solid fa-check'></i>")
                    } ${numero.numero}</b><br>
                    

                    <i class="text-sm">
                        ${numero.estado === "disponible"
                        ? "¡Podés dejar un mensaje acá!"
                        : numero.mensaje
                    }
                    </i>
                </button>
            `}).join("");

        document.getElementById("paginaActual").textContent =
            `Página ${data.page} de ${data.totalPages}`;

        /* Botón anterior */

        const btnAnterior =
            document.getElementById("btnAnterior");

        btnAnterior.disabled = pagina <= 1;

        btnAnterior.classList.toggle(
            "opacity-50",
            pagina <= 1
        );

        btnAnterior.classList.toggle(
            "cursor-not-allowed",
            pagina <= 1
        );

        /* Botón siguiente */

        const btnSiguiente =
            document.getElementById("btnSiguiente");
        const ultimaPagina =
            pagina >= data.totalPages;

        btnSiguiente.disabled = ultimaPagina;

        btnSiguiente.classList.toggle(
            "opacity-50",
            ultimaPagina
        );

        btnSiguiente.classList.toggle(
            "cursor-not-allowed",
            ultimaPagina
        );

    } catch (err) {

        console.error(err);

        document.getElementById("numeros").innerHTML = `
            <div class="col-span-full text-center text-red-500">
                Error cargando números
            </div>
        `;

    }

}




function buscar() {

    search = document
        .getElementById("searchNumero")
        .value
        .trim();

    pagina = 1;

    cargarNumeros();

}


document
    .getElementById("btnAnterior")
    .addEventListener("click", () => {

        if (pagina > 1) {

            pagina--;

            cargarNumeros();

        }

    });


document
    .getElementById("btnSiguiente")
    .addEventListener("click", () => {

        pagina++;

        cargarNumeros();

    });

document
    .getElementById("btnBuscar")
    .addEventListener("click", buscar);

document
    .getElementById("searchNumero")
    .addEventListener("keydown", e => {

        if (e.key === "Enter") {
            buscar();
        }

    });

function seleccionarNumero(numero) {
    selected.push(numero);
    renderSeleccionadoa();
    cargarNumeros();
}
function deseleccionarNumero(numero) {
    selected = selected.filter(n => numero != n);
    renderSeleccionadoa();
    cargarNumeros();
}

function renderSeleccionadoa() {
    const div = document.getElementById("numeros-sel");
    div.innerHTML = selected.length > 0 ? `${selected.map(s => {
        return `<button class="flex items-center gap-2 p-2 rounded-xl bg-secondary border border-primary text-primary" onclick="deseleccionarNumero(${s})">
                    <i class="fa-solid fa-trash"></i>${s}
            </button>`
    }).join(" ")
        }` : "Sin números seleccionados"
}
cargarNumeros();

