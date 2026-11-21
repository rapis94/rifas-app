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
import { ArrowLeft, ArrowLeftCircle, ArrowRight, CameraOff, Check, CircleQuestionMark, Image, MessageCircleQuestionMark, Package2, PlusCircle, Trash, Video, X } from "lucide-react";
import Propiedad, { ModalPropiedad } from "../Propiedad/Propiedad";
import fileToWebpResized, { blobToDataURL } from "../system/imageConverter";
import scrollLateral from "../system/scrollLateral";
import { ModalUnidad } from "../Unidad/Unidad";
import { useNavigate } from "react-router-dom";
import ModalBase from "../layout/BaseModal";

export default function AddPremio({ premio = null, modal = false, onSuccess = () => { }, onClose = () => { } }) {
    const { user } = useContext(LoginContext);
    const [modalCat, setModalCat] = useState(false);
    const [modalProp, setModalProp] = useState(false);
    const [modalUnidad, setModalUnidad] = useState(false);
  
    useEffect(() => {
        if (user) {
            if (premio)
                cargarPremio()
        }
    }, [user])

    const cargarPremio = async () => {
        try {
            const response = await api.post("/admin/premio/load", { id: premio.id });
            if (response?.data?.exito) {
                setData({...response.data.articulo, removedFotos: []});
                return
            }

            return Swal.fire("Error", "Error al cargar artículo", "error");
        } catch (error) {
            console.error(error);
            return Swal.fire("Error", "Error al cargar artículo", "error");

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

    const eliminarFoto = (foto) => {
        setData(prev => {
            const fotos = [...prev.fotos];
            return {
                ...prev,
                fotos: fotos.filter(f => f.name != foto.name),
                removedFotos: [...prev.removedFotos, fotos.find(f => f.name == foto.name)]
            }
        })
    }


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

    const send = async (e) => {
        e.preventDefault();
        try {
            if (data.Nombre.trim() == "") {
                Swal.fire({
                    title: "Error",
                    text: "El nombre es obligatorio",
                    icon: "error"
                });
                return;
            }
            const response = await api.post(premio ? "/admin/premio/update": "/admin/premio/add", { ...data });
            if (!response.ok) {
                const msg = response?.data?.mensaje || "No fue posible ingresar el premio";
                throw new Error(msg);
            }
            Swal.fire({
                title: "Éxito",
                text: "Premio guardado correctamente",
                icon: "success"
            });

            if (modal) {
                onSuccess();
                onClose();
                return;
            }
            navigator("/dashboard/premios");
        } catch (error) {
            console.error(error);
        }
    };
    return <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq" id="mainForm">
        {!premio && <div className="flex gap-4"><ButtonCustom onClick={()=>navigator("/dashboard/premios")} className="!bg-black"><ArrowLeftCircle size={14}></ArrowLeftCircle> Volver</ButtonCustom><Tt1 >Nuevo registro en Premio</Tt1></div>}
        <div className="w-full max-w-[600px] grid grid-cols-1  gap-1">
            <div className="col-span-full w-full">
                <div className="w-full max-w-[600px] rounded-lg relative m-auto">
                    <input type="file"
                        accept="image/*"
                        multiple
                        onChange={addPicture}
                        ref={refFile}
                        tabIndex={-1}
                        className="hidden" ></input>
                    <div className="relative h-full m-auto">
                        <button onClick={() => scrollLateral(refCarousel.current, "left")} className="h-full text-white absolute left-[0px] p-1 bg-black/50 flex items-center justify-center z-[50]"><ArrowLeft></ArrowLeft></button>
                        <button onClick={() => scrollLateral(refCarousel.current, "right")} className="h-full  text-white absolute right-[0px] p-1 bg-black/50 flex items-center justify-center z-[50]"><ArrowRight></ArrowRight></button>
                        <button onClick={() => refFile.current.click()} className="absolute left-[10px] top-[-10px] p-2 bg-blue-600 text-white rounded-lg mt-6  flex gap-2 items-center z-[50]"><Image size={16}></Image>Agregar fotos</button>
                        {/* <button onClick={() => { setShowUrl(true) }} className="absolute left-[180px] top-[-10px] p-2 bg-primary text-white rounded-lg mt-6 flex gap-2 items-center z-[50]"><Video size={16}></Video>Agregar Video</button> */}
                        {/* {showUrl && <form className="absolute left-[180px] top-[-10px] p-2 bg-white z-[50] rounded-xl flex gap-2 items-center" onSubmit={(e) => { e.preventDefault(); addVideo() }}>
                            <InputCustom label="URL" value={urlVideo} onChange={(e) => setUrlVideo(e.target.value)}></InputCustom>
                            <ButtonCustom className="mt-3" ><Check size={16}></Check></ButtonCustom>
                            <ButtonCustom className="!bg-red-600 mt-3" type={"button"} onClick={() => { setShowUrl(false); setUrlVideo("") }}><X size={16}></X></ButtonCustom>
                        </form>} */}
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
                                            <button className="bg-red-600 text-white absolute bottom-[10px] left-[50%] p-2 rounded" style={{ transform: "translate(-50%)" }} onClick={() => eliminarFoto(f)}><Trash></Trash></button>

                                        </div>
                                ))
                            ) : (
                                <div className="w-full flex justify-center items-center bg-slate-600">
                                    <CameraOff size={64} />
                                </div>
                            )}
                        </div>

                    </div>
                    <div>Imagenes seleccionadas: {data.fotos.length}</div>
                    <div style={{ scrollbarWidth: "none" }} ref={refThumbs}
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
            <InputCustom tabIndex={1} label="Nombre" name="Nombre" value={data?.Nombre || ""} onChange={onChange}></InputCustom>
            <TextAreaCustom tabIndex={6} label="Descripción de la premio" onChange={onChange} value={data?.descr || ""} name="descr" wrapperClass="col-span-full"></TextAreaCustom>
            <div className="w-full mt-3 flex justify-end col-span-full">
                <ButtonCustom className="w-full max-w-[200px] justify-center " onClick={send}>Guardar</ButtonCustom>
            </div>
        </div>
    </div>
}

export function ModalPremio({ ...props }) {
    return <ModalBase
        icon={<Package2></Package2>}
        title={!props.premio ? "Nuevo artículo" : "Modificando artículo"}
        subtitle={!props.premio ? "Creando una nueva artículo de artículos en el sistema" : ("Modificando artículo: " + props.premio.Nombre)}
        onClose={props.onClose}
        maxWidth="900px"
        width="100%"
    >
        <AddPremio modal={true} {...props}></AddPremio>
    </ModalBase>
}