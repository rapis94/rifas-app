import { Menu } from "lucide-react";
import { Tt1, Tt4 } from "../titles";
import Navigation from "./Navigation";
import { useState } from "react";

export function Header() {
    const [open, setOpen] = useState(false);
    return <div className='w-full col-span-full py-4 px-8 bg-blue-950 text-white flex items-center sticky top-[0px] z-[54]'>
        <Tt4 className="w-[300px]">Easy Bussines Manager</Tt4>

       
    </div>
}