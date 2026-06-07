import { ArrowBigLeft, ArrowBigRight, ArrowLeftCircle, BarChart, Calendar, ChartBar, ChartBarIncreasing, ChartNoAxesColumnIncreasing, ChevronDown, DollarSign, DoorClosed, DoorOpen, Grid2X2, Home, Menu, MoveLeft, Package, Package2, PanelLeftClose, Receipt, ShoppingBag, Truck, User, User2, UserCheck, X } from "lucide-react";
import { useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import ButtonCustom from "../../formElements/Button";
import { Header } from "./Header";
import { Tt2, Tt3, Tt4 } from "../titles";
import { LoginContext } from "../../../context/LoginContext";

export default function Navigation({ setCollapse = () => { }, collapse = false }) {
    const [open, setOpen] = useState(false);
    const navigator = useNavigate();
    const location = useLocation();
    const classNav = `z-2055 md:z-0 md:static fixed ${open ? 'right-0' : 'right-[100%]'} top-0 w-full max-w-[450px] h-[100vh] bg-blue-950/90 justify-between items-center flex-col flex `;
    const classNavLink = ` w-full text-slate-200 p-4 py-3 font-normal text-sm flex items-center gap-4 border-gray-300 rounded-lg `;
    const { user } = useContext(LoginContext);
    const [show, setShow] = useState(false);

    return <div className={`${collapse ? "w-[84px]" : "w-[250px]"} flex items-center justify-end gap-4`}>

        <nav className={classNav}>
            <div className="flex flex-col w-full">
                {collapse ? <div className="p-4 text-white"><Tt2>EBM</Tt2></div> :<Header>

                </Header>}
                <div className="flex flex-col items-center w-full max-w-[600px] p-4">
                    <button className={classNavLink + " md:hidden !bg-red-600 !text-white text-left flex justify-between items-center gap-2"} onClick={() => setOpen(false)}>
                        Cerrar menú  <X size={22}></X>
                    </button>
                    <div className="hidden w-full md:flex justify-end bg-black/30">
                        <ButtonCustom onClick={()=>setCollapse(prev=>!prev)} className="!bg-[transparent] items-center gap-4">
                            {!collapse && "Reducir menú"}  <PanelLeftClose className={collapse ? "rotate-[180deg]" : "rotate-[0deg]"}></PanelLeftClose>
                        </ButtonCustom>
                    </div>
                    <NavLink onClick={() => setOpen(false)} to='/dashboard' className={classNavLink}>
                        <Home size={22}></Home> {!collapse && "Inicio"}
                    </NavLink>
                    {(user?.tipoUsuario == 1 || user?.tipoUsuario == 2) && <NavLink onClick={() => setOpen(false)} to='/dashboard/articulos' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <Package size={22}></Package> {!collapse && "Articulos"}
                    </NavLink>}
                    <NavLink onClick={() => setOpen(false)} to='/dashboard/ventas' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <ShoppingBag size={22}></ShoppingBag> {!collapse && "Ventas"}
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/dashboard/compras' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <Receipt size={22}></Receipt> {!collapse && "Compras"}
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/dashboard/clientes' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <UserCheck size={22}></UserCheck> {!collapse && "Clientes"}
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/dashboard/proveedores' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <Truck size={22}></Truck> {!collapse && "Proveedores"}
                    </NavLink>
                    <NavLink to='/dashboard/cajas' onClick={() => setOpen(false)} className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <DollarSign size={22}></DollarSign> {!collapse && "Cajas"}
                    </NavLink>
                    {(user?.tipoUsuario == 1 || user?.tipoUsuario == 2) && <NavLink onClick={() => setOpen(false)} to='/dashboard/categorias' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <Grid2X2 size={22}></Grid2X2> {!collapse && "Categorías"}
                    </NavLink>}
                    {user?.tipoUsuario == 1 && <NavLink onClick={() => setOpen(false)} to='/dashboard/usuarios' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <User2 size={22}></User2> {!collapse && "Usuarios"}
                    </NavLink>}
                    {user?.tipoUsuario == 1 && <div className={`flex flex-col w-full`}>
                        <div className={classNavLink + "relative"} onClick={() => setShow(prev => !prev)}>
                            <ChartBar size={22}></ChartBar> {!collapse && "Estadisticas"} <ChevronDown size={16} className={"absolute right-5" + (show ? " rotate-[180deg]" : "")}></ChevronDown>
                        </div>
                        <div className={`${collapse ? "pl-0":"pl-4"} ${show ? "max-h-1000px" : "max-h-0"} overflow-hidden bg-black/20`}>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/estadisticas/stock' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <Package2 size={22}></Package2> {!collapse && "Stock Valorado"}
                            </NavLink>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/estadisticas/ventas' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <ChartNoAxesColumnIncreasing size={22}></ChartNoAxesColumnIncreasing> {!collapse && "Ventas"}
                            </NavLink>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/estadisticas/inversiones' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <DollarSign size={22}></DollarSign> {!collapse && "Inversiones"}
                            </NavLink>
                        </div>
                    </div>}


                </div>
            </div>

            {!collapse && <Profile></Profile>}
        </nav>
        <div className="md:hidden">
            <button className="text-white absolute top-0 right-[10px] bg-blue-950 p-1 rounded-lg" onClick={() => setOpen(!open)}>
                <Menu></Menu>
            </button>
        </div>
    </div>
}


export function Profile() {
    const { user } = useContext(LoginContext);
    const navigator = useNavigate();
    const logOut = () => {
        localStorage.clear();
        navigator("/");
    }
    return <div className="items-center w-full p-4 border-t border-blue-900 grid grid-cols-[56px_1fr] gap-4">
        <div className="p-4 rounded-full bg-white"><User></User></div>
        <div className="">
            <Tt4 className="text-white w-full mb-3">{user?.Nombre}</Tt4>
            <ButtonCustom onClick={logOut} className="!bg-[transparent] border border-blue-500 !text-blue-500 w-full justify-between">
                Salir <DoorOpen></DoorOpen>
            </ButtonCustom>
        </div>
    </div>
}