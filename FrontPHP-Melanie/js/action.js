const modalVenta = document.getElementById("modalVenta");

function abrirModal() {
    if (!selected.length) {
        alert("No seleccionaste ningún número");
        return;
    }
    actualizarTotal();
    modalVenta.style.display = "flex";
}

function cerrarModal() {
    modalVenta.style.display = "none";
}

document.getElementById("cerrarModal").addEventListener("click", cerrarModal);

modalVenta.addEventListener("click", (e) => {
    if (e.target === modalVenta) cerrarModal();
});

function actualizarTotal() {
    document.getElementById("cantidadSeleccionados").textContent = selected.length;
    document.getElementById("total").textContent = selected.length * 100;
}

const params = new URLSearchParams(window.location.search);
let vendedor = params.get("vendedor");

async function enviarForm() {

    const form = document.getElementById("formVenta");
    if (!form.checkValidity()) {
        Swal.fire("Complete los datos requeridos", "No puede comprar sin aprotar al menos un teléfono y su nombre", "warning");
        return;
    }
    const datos = {
        Nombre: form.nombre.value,
        tel1: form.tel1.value,
        tel2: form.tel2.value,
        mensaje: form.mensaje.value,
    };

    if (!selected.length) {
        alert("No seleccionaste ningún número");
        return;
    }

    const payload = {
        idRifa: rifa,
        numeros: selected,
        vendedor,
        datos,
    };

    const submitBtn = form.querySelector("button");
    submitBtn.disabled = true;

    try {
        const response = await fetch(server + "/public/data/comprar-numero", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.mensaje || "Error al procesar la venta");
            submitBtn.disabled = false;
            return;
        }

        Swal.fire({
            title: "¡Muchas gracias!",
            text: "¡Gracias por tu apoyo!",
            icon: "success"
        })
        selected.length = 0;
        form.reset();
        submitBtn.disabled = false;

        return result.idVenta;
    } catch (err) {
        alert("Error de conexión");
        submitBtn.disabled = false;

    }
}

async function ayudaPagar() {

    const result = await enviarForm();
    if (!result) {
        return;
    }
    window.open(
        "https://wa.me/59895282474?text=" +
        encodeURIComponent("*Compré una rifa* y quiero ayuda para pagar"),
        "_blank"
    );
    cargarNumeros();
    window.location.reload();

}

async function pagarOnline() {

    const idVenta = await enviarForm();

    if (!idVenta) return;

    try {
        const response = await fetch("/php/pagarOnline.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ idVenta }),
        });

        const data = await response.json();

        if (!response.ok || !data.init_point) {
            alert(data.mensaje || "No se pudo generar el link de pago");
            return;
        }

        window.location.href = data.init_point;

    } catch (err) {
        alert("Error de conexión al generar el pago");
    }
}