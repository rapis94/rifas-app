import { useState } from "react";
import { Header } from "./MainWrap/Header";
import Navigation from "./MainWrap/Navigation";
import wallpaper from "../../assets/rifap.jpg";
export default function AppWrapper({ children }) {
    const [collapse, setCollapse] = useState(false);
    return <div className={`w-full  h-[100vh] grid grid-cols-1 md:flex place-items-start`}>

        <Navigation collapse={collapse} setCollapse={setCollapse}></Navigation>
        <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-[-1]"
            style={{ backgroundImage: `url(${wallpaper})` }}
        ></div>
        <div className="h-[100vh] w-full overflow-auto bg-white/90 z-10" >

            {children}
        </div>
    </div>
}