import { useState } from "react";
import { Header } from "./MainWrap/Header";
import Navigation from "./MainWrap/Navigation";

export default function AppWrapper({ children }) {
    const [collapse, setCollapse] = useState(false);
    return <div className={`w-full bg-blue-950 h-[100vh] grid grid-cols-1 md:flex place-items-start`}>

        <Navigation collapse={collapse} setCollapse={setCollapse}></Navigation>
        <div className="h-[100vh] w-full overflow-auto bg-white">
            
            {children}
        </div>
    </div>
}