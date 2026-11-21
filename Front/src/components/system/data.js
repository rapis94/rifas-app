import api from "../../network/api";

export async function cargarRifas(data = {
    desde: "", hasta: ""
}) {
    const result = await api.post("/public/data/cargar-rifas", data);
    return result.data;
}


