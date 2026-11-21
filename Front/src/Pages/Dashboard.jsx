import { Route, Routes, useNavigate } from "react-router-dom";
import AppWrapper from "../components/layout/AppWrapper";
import { Header } from "../components/layout/MainWrap/Header";

import UsuarioSelect from "../components/Usuario/UsuarioSelect";
import Overview from "./Dashboard/Overview";
import AddPremio from "../components/Articulo/Premio";
import Rifa from "../components/Rifa/Rifa";
import { Premios } from "../components/Articulo/PremioSelect";
import { useContext } from "react";
import { LoginContext } from "../context/LoginContext";
import VerVentas from "./Ventas/VerVentas";
import Vendedor from "../components/Vendedor/Vendedor";
import VerVendedores from "./Vendedores/VerVendedores";

export default function Dashboard() {
    const {user} = useContext(LoginContext);
    const navigator = useNavigate()
    return <AppWrapper>

        <Routes>
            <Route path="/" element={<Overview></Overview>}></Route>
            <Route path="/premios/list" element={<Premios></Premios>}></Route>
            {
                <>
                    <Route path="/rifas/add" element={<Rifa></Rifa>}></Route>
                    <Route path="/premios/add" element={<AddPremio></AddPremio>}></Route>
                    <Route path="/ventas/ver" element={<VerVentas></VerVentas>}></Route>
                    <Route path="/vendedores/add" element={<Vendedor></Vendedor>}></Route>
                    <Route path="/vendedores/list" element={<VerVendedores></VerVendedores>}></Route>
                </>
            }
        </Routes>
    </AppWrapper>
}