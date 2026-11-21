import { Grid2X2, Grid3X3, List } from "lucide-react";
import ButtonCustom from "../formElements/Button";
import { useEffect, useState } from "react";
export default function Visualizer({ setGrid }) {
    const [selected, setSelected] = useState(1);
    const exportVisual = () => {
        if (selected == 3) return "lg:grid-cols-3"
        if (selected == 2) return "lg:grid-cols-2"
        return "lg:grid-cols-1"
    }

    useEffect(() => {
        setGrid(exportVisual(selected))
    }, [selected])

    return (
        <div className="rounded-lg flex p-2 gap-2">
            <ButtonCustom onClick={() => setSelected(1)} className={selected == 1 ? "" : "bg-gray-600"}>
                <List /> Lista
            </ButtonCustom>

         {/*    <ButtonCustom onClick={() => setSelected(2)} className={selected == 2 ? "" : "bg-gray-600"}>
                <Grid2X2 /> Mosaicos 2x2
            </ButtonCustom> */}

            <ButtonCustom onClick={() => setSelected(3)} className={selected == 3 ? "" : "bg-gray-600"}>
                <Grid3X3 /> Mosaicos 3x3
            </ButtonCustom>
        </div>
    )
}