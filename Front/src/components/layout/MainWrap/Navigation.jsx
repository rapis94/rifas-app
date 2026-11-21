import { ArrowBigLeft, ArrowBigRight, ArrowLeftCircle, BarChart, Calendar, ChartBar, ChartBarIncreasing, ChartNoAxesColumnIncreasing, ChevronDown, DollarSign, DoorClosed, DoorOpen, Grid2X2, Home, Menu, MoveLeft, Package, Package2, PanelLeftClose, Receipt, ShoppingBag, Trophy, Truck, User, User2, UserCheck, UserSquare, X } from "lucide-react";
import { useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import ButtonCustom from "../../formElements/Button";
import { Header } from "./Header";
import { Tt2, Tt3, Tt4 } from "../titles";
import { LoginContext } from "../../../context/LoginContext";
import logo from "../../../assets/rifap-logo.png";
export default function Navigation({ setCollapse = () => { }, collapse = false }) {
    const [open, setOpen] = useState(false);
    const navigator = useNavigate();
    const location = useLocation();
    const classNav = `z-2055 md:z-0 md:static fixed ${open ? 'right-0' : 'right-[100%]'} top-0 w-full max-w-[450px] h-[100vh] bg-blue-950/97 justify-between items-center flex-col flex `;
    const classNavLink = ` w-full text-slate-200 p-4 py-3 font-normal hover: text-sm flex items-center gap-4 border-gray-300 rounded-lg `;
    const { user } = useContext(LoginContext);
    const [show, setShow] = useState(false);

    return <div className={`${collapse ? "w-[84px]" : "w-[250px]"} flex items-center justify-end gap-4`}>

        <nav className={classNav}>
            <div className="flex flex-col w-full">
                <div className={"p-4 text-white " + (collapse ? "rotate-[270deg] mt-4" : "")}>
                    <img src={logo}></img>
                </div>
                <div className="flex flex-col items-center w-full max-w-[600px] p-4">
                    <button className={classNavLink + " md:hidden !bg-red-600 !text-white text-left flex justify-between items-center gap-2"} onClick={() => setOpen(false)}>
                        Cerrar menú  <X size={22}></X>
                    </button>
                    <div className="hidden w-full md:flex justify-end bg-black/30">
                        <ButtonCustom onClick={() => setCollapse(prev => !prev)} className="!bg-[transparent] items-center gap-4">
                            {!collapse && "Reducir menú"}  <PanelLeftClose className={collapse ? "rotate-[180deg]" : "rotate-[0deg]"}></PanelLeftClose>
                        </ButtonCustom>
                    </div>

                    <NavLink onClick={() => setOpen(false)} to='/dashboard/' className={`${classNavLink} `}>
                        <Home size={22}></Home> {!collapse && "Home"}
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/dashboard/premios/list' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                        <Trophy size={22}></Trophy> {!collapse && "Premios"}
                    </NavLink>
                    {(user?.tipoUsuario == 1 || user?.tipoUsuario == 2) &&
                        <>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/ventas/ver' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <ShoppingBag size={22}></ShoppingBag> {!collapse && "Ver Ventas"}
                            </NavLink>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/vendedores/add' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <UserSquare size={22}></UserSquare> {!collapse && <>Nuevo Vendedor</>}
                            </NavLink>
                            <NavLink onClick={() => setOpen(false)} to='/dashboard/vendedores/list' className={({ isActive }) => `${classNavLink} ${isActive ? 'bg-cyan-700/50' : ''}`}>
                                <UserSquare size={22}></UserSquare> {!collapse && <>Ver Vendedores</>}
                            </NavLink>
                        </>}




                </div>
            </div>

            {!collapse && <Profile></Profile>}
        </nav>
        <div className="md:hidden">
            <button className="text-white z-[1055] absolute top-0 right-[10px] bg-blue-950 p-1 rounded-lg" onClick={() => setOpen(!open)}>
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