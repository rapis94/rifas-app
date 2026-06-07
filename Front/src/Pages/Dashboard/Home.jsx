import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/formElements/Button";
import { Tt4 } from "../../components/layout/titles";
import CardMaterial from "../../components/Home/CardMaterial";

export default function Home() {
    

    const navigator = useNavigate();
    return <div className="entrarIzq w-full gap-4 mt-4 p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-full">
            <h1 className="texl-xl md:text-2xl font-bold">Bienvenido a Easy Business Manager</h1>
            <p className="text-xs md:text-sm text-gray-600">Gestioná tu compras, clientes y ventas de manera eficiente.</p>
        </div>
        {/* <div>
            <Tt4 className="w-full">Top 3 Mas vendidos</Tt4>
            <div className="w-full flex flex-col gap-2 items-center">
                {materiales.map((material, index) => <CardMaterial key={index} material={material}></CardMaterial>)}
            </div>
            <div className="w-full justify-end flex">
                <ButtonCustom onClick={() => navigator("/dashboard/articulos")} className="justify-center mt-4" >Ver todo</ButtonCustom>
            </div>
        </div>
        <div>
            <Tt4 className="w-full">Últimos 3 ingresos</Tt4>
            <div className="w-full flex flex-col gap-2 items-center">
                {materiales.map((material, index) => <CardMaterial key={index} material={material}></CardMaterial>)}
            </div>
            <div className="w-full justify-end flex">
                <ButtonCustom onClick={() => navigator("/dashboard/articulos")} className=" justify-center mt-4" >Ver todo</ButtonCustom>
            </div>
        </div>
        <div>
            <Tt4 className="w-full">Top 3 Clientes asiduos</Tt4>
            <div className="w-full flex flex-col gap-2 items-center">
                {materiales.map((material, index) => <CardMaterial key={index} material={material}></CardMaterial>)}
            </div>
            <div className="w-full justify-end flex">
                <ButtonCustom onClick={() => navigator("/dashboard/articulos")} className=" justify-center mt-4" >Ver todo</ButtonCustom>
            </div>
        </div> */}
    </div>
}   