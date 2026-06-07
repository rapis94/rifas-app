import { Route, Routes, useNavigate } from "react-router-dom";
import AppWrapper from "../components/layout/AppWrapper";
import { Header } from "../components/layout/MainWrap/Header";
import Home from "./Dashboard/Home";
import Articulos from "./Dashboard/Articulos";
import AddArticulo from "./Dashboard/Articulo/AddArticulo";
import Categoria from "../components/Categoria/Categoria";
import Categorias from "./Dashboard/Categorias";
import Propiedades from "./Dashboard/Articulo/Propiedades";
import Propiedad from "../components/Propiedad/Propiedad";
import Ventas from "./Dashboard/Ventas";
import Venta from "../components/Venta/Venta";
import ClienteSelect from "../components/Cliente/ClienteSelect";
import Compra from "../components/Compra/Compra";
import Compras from "./Dashboard/Compras";
import ProveedoresSelect from "../components/Proveedor/ProveedorSelect";
import Cajas from "./Dashboard/Cajas";
import VerCaja from "../components/Caja/VerCaja";
import UsuarioSelect from "../components/Usuario/UsuarioSelect";
import EstadisticasVentas from "./Dashboard/Estadistica/EstVentas";
import Inversiones from "./Dashboard/Estadistica/Inversiones";
import StockValorado from "./Dashboard/Estadistica/StockValorado";

export default function Dashboard() {
    const navigator = useNavigate()
    return <AppWrapper>
        
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/articulos" element={<Articulos></Articulos>}></Route>
            <Route path="/articulos/add" element={<AddArticulo></AddArticulo>}></Route>
            <Route path="/cajas" element={<Cajas></Cajas>}></Route>
            <Route path="/cajas/view" element={<VerCaja></VerCaja>}></Route>
            <Route path="/ventas" element={<Ventas></Ventas>}></Route>
            <Route path="/ventas/add" element={<Venta onSuccess={()=>navigator("/dashboard/ventas")}></Venta>}></Route>
            <Route path="/compras" element={<Compras></Compras>}></Route>
            <Route path="/compras/add" element={<Compra onSuccess={()=>navigator("/dashboard/compras")}></Compra>}></Route>
            <Route path="/clientes" element={<ClienteSelect></ClienteSelect>}></Route>
            <Route path="/usuarios" element={<UsuarioSelect></UsuarioSelect>}></Route>
            <Route path="/proveedores" element={<ProveedoresSelect></ProveedoresSelect>}></Route>
            <Route path="/propiedades" element={<Propiedades></Propiedades>}></Route>
            <Route path="/propiedades/add"  element={<Propiedad onSuccess={() => { navigator("/dashboard/propiedades") }}></Propiedad>}></Route>
            <Route path="/categorias" element={<Categorias></Categorias>}></Route>
            <Route path="/categorias/add" element={<Categoria onSuccess={()=>{navigator("/dashboard/categorias")}}></Categoria>}></Route>
            <Route path="/estadisticas/ventas" element={<EstadisticasVentas></EstadisticasVentas>}></Route>
            <Route path="/estadisticas/inversiones" element={<Inversiones></Inversiones>}></Route>
            <Route path="/estadisticas/stock" element={<StockValorado></StockValorado>}></Route>
        </Routes>
    </AppWrapper>
}