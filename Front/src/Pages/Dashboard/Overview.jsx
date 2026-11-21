import { NavLink, useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import { Tt4 } from "../../components/layout/titles";
import CardMaterial from "../../components/Home/CardMaterial";
import { useContext, useEffect, useState } from "react";
import logo from "../../assets/rifap-logo.png";
import { cargarRifas } from "../../components/system/data";
import TableCustom from "../../components/layout/Table";
import RifaBlock from "../../components/Rifa/RifaBlock";
import { Loader2, PlusCircle } from "lucide-react";
import Rifa, { ModalRifa } from "../../components/Rifa/Rifa";
import api from "../../network/api";
import { LoginContext } from "../../context/LoginContext";
import DetallePremio from "../../components/Articulo/DetallePremio";


export default function Overview() {
    const {user} = useContext(LoginContext);
    const [rifas, setRifas] = useState([])
    const [rifaEdit, setRifaEdit] = useState()
    const [verDetalle, setVerDetalle] = useState(false);
    const [loading, setLoading] = useState();
    const cargaInicial = async () => {
        setLoading(true)
        const rifas = await cargarRifas();
        setRifas(rifas);
        setLoading(false);
    }



    useEffect(() => {
        cargaInicial();
    }, [])

    const navigator = useNavigate();

    if (loading)
        return <Loader2 className="text-blue-800 rotating m-auto mt-50" size={64}></Loader2>
    return <div className="entrarIzq w-full gap-4 mt-4 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-blue-800 pb-8 px-4">
            <div className="w-full flex items-center">
                <img src={logo} className="m-auto md:m-0" width={200}></img>
            </div>
            {user?.tipoUsuario && <div className="flex justify-end items-end">
                <NavLink to="/dashboard/rifas/add"> <ButtonCustom><PlusCircle size={16}></PlusCircle> Nueva Rifa</ButtonCustom></NavLink>
            </div>}
        </div>
        <div className="p-4">
            {rifas.length > 0 ? <div className="flex flex-wrap gap-4">
                {rifas.map((r, i) => <RifaBlock key={r.id} i={i} onEdit={() => setRifaEdit(r)} data={r} onDetalles={()=>setVerDetalle(r)}></RifaBlock>)}
            </div> :
                <div>
                    <h1 className="w-full text-center text-2xl font-medium">Sin sorteos próximos</h1>
                    <h1 className="w-full text-center text-xl font-bold">No te duermas que aparecen en cualquier momento!</h1>
                </div>
            }
        </div>
       
        {rifaEdit && <ModalRifa modal={true} rifa={rifaEdit} onClose={() => setRifaEdit(false)} onSucces={()=>{cargaInicial(); setRifaEdit(false)}}></ModalRifa>}
        {verDetalle && <DetallePremio rifa={verDetalle} onClose={()=>{setVerDetalle(false)}}></DetallePremio>}
    </div>
}   