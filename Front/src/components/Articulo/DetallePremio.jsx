import { act, useContext, useEffect, useRef, useState } from "react";
import ButtonCustom from "../formElements/Button";
import InputCustom from "../formElements/Input";
import SearchBox2 from "../formElements/SearchBox2";
import SelectCustom from "../formElements/Select";
import TextAreaCustom from "../formElements/TextArea";
import { Tt1, Tt4 } from "../layout/titles";
import { paises } from "../../hooks/useGetData";
import Swal from "sweetalert2";
import api from "../../network/api";
import { LoginContext } from "../../context/LoginContext";
import CategoriaSelect from "../Categoria/ModalSelect";
import { ArrowLeft, ArrowLeftCircle, ArrowRight, CameraOff, Check, CircleQuestionMark, Image, Loader2, MessageCircleQuestionMark, Package2, PlusCircle, Trash, Video, X } from "lucide-react";
import Propiedad, { ModalPropiedad } from "../Propiedad/Propiedad";
import fileToWebpResized, { blobToDataURL } from "../system/imageConverter";
import scrollLateral from "../system/scrollLateral";
import { ModalUnidad } from "../Unidad/Unidad";
import { useNavigate } from "react-router-dom";
import ModalBase from "../layout/BaseModal";
import TextParser from "../TextParser";

export default function DetallePremio({ rifa = null, modal = false, onSuccess = () => { }, onClose = () => { } }) {
    const { user } = useContext(LoginContext);
    const [modalCat, setModalCat] = useState(false);
    const [modalProp, setModalProp] = useState(false);
    const [modalUnidad, setModalUnidad] = useState(false);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        cargarPremio()
    }, [user])

    const cargarPremio = async () => {
        try {
            setLoading(true)
            if (!rifa?.idPremio)
                return setLoading(false)
            const response = await api.post("/public/data/cargar-premio", { id: rifa.idPremio });
            if (response?.data?.exito) {
                setData({ ...response.data.articulo, removedFotos: [] });
                return setLoading(false)
            }

            return Swal.fire("Error", "Error al cargar artículo", "error");
            return setLoading(false)

        } catch (error) {
            console.error(error);
            return Swal.fire("Error", "Error al cargar artículo", "error");
            return setLoading(false)

        }
    }

    const [data, setData] = useState({
        Nombre: "",
        descr: "",
        fotos: [],
    });

    const refFile = useRef(null);
    const refCarousel = useRef(null);
    const refThumbs = useRef(null);

    const slidesRef = useRef([]);
    const thumbsRef = useRef([]);
    const [showUrl, setShowUrl] = useState(false);
    const [urlVideo, setUrlVideo] = useState("");
    const goTo = (i) => {
        slidesRef.current[i]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start",
        });

        thumbsRef.current[i]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    };


    const addPicture = async (e) => {
        try {
            const files = e.target.files;
            const array = [];
            if (files.length == 0) return;


            for (const file of files) {
                if (!file.type?.startsWith("image/")) {
                    continue;
                }
                const { file: webpFile, width, height } = await fileToWebpResized(file, {
                    maxH: 1024,
                    maxW: 1024,
                    quality: 0.82,
                });


                const base64 = await blobToDataURL(webpFile);

                array.push(
                    {
                        base64,
                        width,
                        height,
                        name: webpFile.name,
                        type: webpFile.type,
                        size: webpFile.size,
                    }
                )
            };

            setData((prev) => {
                const newFotos = [];
                if (prev.fotos.length > 0) {
                    newFotos.push(...prev.fotos);
                }
                newFotos.push(...array);
                return {
                    ...prev,
                    fotos: newFotos
                }
            });
        } catch (err) {
            console.error(err);
            alert("No pude procesar la imagen.");
        } finally {
            e.target.value = "";
        }
    };


    const onChange = (e) => {
        setData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const navigator = useNavigate();

    if (loading)
        return <Loader2 className="text-blue-800 rotating m-auto " size={64}></Loader2>
    return <ModalBase
        icon={<Package2></Package2>}
        title={"Detalles de premio"}
        subtitle={("Premio de rifa: " + rifa.Nombre)}
        onClose={onClose}
        maxWidth="1400px"
        width="100%"
    >
        <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq" id="mainForm">
            <div className="w-full grid grid-cols-1 md:grid-cols-2  gap-1">
                <div className=" w-full">
                    <div className="w-full rounded-lg relative m-auto">

                        <div className="relative h-full m-auto">
                            <button onClick={() => scrollLateral(refCarousel.current, "left")} className="h-full text-white absolute left-[0px] p-1 bg-black/50 flex items-center justify-center z-[50]"><ArrowLeft></ArrowLeft></button>
                            <button onClick={() => scrollLateral(refCarousel.current, "right")} className="h-full  text-white absolute right-[0px] p-1 bg-black/50 flex items-center justify-center z-[50]"><ArrowRight></ArrowRight></button>

                            <div ref={refCarousel} style={{ aspectRatio: "16/9", scrollbarWidth: "none" }}
                                className="w-full bg-slate-200 overflow-x-auto flex gap-2 scroll-smooth snap-x snap-mandatory font-medium text-white"
                            >

                                {data?.fotos?.length > 0 ? (
                                    data.fotos.map((f, i) => (
                                        f.name.indexOf("http") != -1 ?
                                            <div className="snap-start flex-none relative foto-gallery"
                                                key={f.name ?? i}
                                            >
                                                <iframe
                                                    ref={(el) => (slidesRef.current[i] = el)}
                                                    className=" foto-gallery " src={f.name} title="YouTube video player"
                                                    frameborder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                                <button className="bg-red-600 text-white absolute bottom-[10px] left-[50%] p-2 rounded" style={{ transform: "translate(-50%)" }} onClick={() => eliminarFoto(f)}><Trash></Trash></button>

                                            </div>
                                            :
                                            <div className="snap-start flex-none relative foto-gallery"
                                                key={f.name ?? i}

                                            ><img
                                                    ref={(el) => (slidesRef.current[i] = el)}
                                                    key={f.name ?? i}
                                                    className="foto-gallery "
                                                    src={f.base64}
                                                    alt=""
                                                />

                                            </div>
                                    ))
                                ) : (
                                    <div className="w-full flex justify-center items-center bg-slate-600">
                                        <CameraOff size={64} />
                                    </div>
                                )}
                            </div>

                        </div>
                        <div style={{}} ref={refThumbs}
                            className="flex h-[64px] w-full gap-2 bg-slate-200 rounded overflow-x-auto snap-x snap-mandatory"
                        >
                            {data.fotos.map((f, i) => (
                                f.name.indexOf("http") != -1 ?
                                    <div
                                        className="thumb-gallery snap-start hover:opacity-[0.2] cursor-pointer bg-black text-white flex items-center justify-center "
                                        ref={(el) => (thumbsRef.current[i] = el)}
                                        onClick={() => goTo(i)}
                                    >
                                        <Video></Video>
                                    </div>
                                    : <img
                                        key={f.name ?? i}
                                        ref={(el) => (thumbsRef.current[i] = el)}
                                        onClick={() => goTo(i)}
                                        className="thumb-gallery snap-start hover:opacity-[0.2] cursor-pointer"
                                        src={f.base64}
                                        alt=""
                                    />
                            ))}
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-2xl font-bold">{data?.Nombre || ""}</h4>
                    <TextParser>{data?.descr || ""}</TextParser>
                </div>
            </div>
        </div>
    </ModalBase>

}
