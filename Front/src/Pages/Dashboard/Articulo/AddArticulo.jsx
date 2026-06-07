import { act, useContext, useEffect, useRef, useState } from "react";
import ButtonCustom from "../../../components/formElements/Button";
import InputCustom from "../../../components/formElements/Input";
import SearchBox2 from "../../../components/formElements/SearchBox2";
import SelectCustom from "../../../components/formElements/Select";
import TextAreaCustom from "../../../components/formElements/TextArea";
import { Tt1, Tt4 } from "../../../components/layout/titles";
import { paises } from "../../../hooks/useGetData";
import Swal from "sweetalert2";
import api from "../../../network/api";
import { LoginContext } from "../../../context/LoginContext";
import CategoriaSelect from "../../../components/Categoria/ModalSelect";
import { ArrowLeft, ArrowLeftCircle, ArrowRight, CameraOff, Check, CircleQuestionMark, Image, MessageCircleQuestionMark, Package2, PlusCircle, Trash, Video, X } from "lucide-react";
import Propiedad, { ModalPropiedad } from "../../../components/Propiedad/Propiedad";
import fileToWebpResized, { blobToDataURL } from "../../../components/system/imageConverter";
import scrollLateral from "../../../components/system/scrollLateral";
import { ModalUnidad } from "../../../components/Unidad/Unidad";
import { useNavigate } from "react-router-dom";
import ModalBase from "../../../components/layout/BaseModal";

export default function AddArticulo({ articulo = null, modal = false, onSuccess = () => { }, onClose = () => { } }) {
    const { user } = useContext(LoginContext);
    const [modalCat, setModalCat] = useState(false);
    const [modalProp, setModalProp] = useState(false);
    const [modalUnidad, setModalUnidad] = useState(false);
    const searchRef = useRef(null);
    const [foreData, setForeData] = useState({
        categorias: [],
        propiedades: []
    })
    const [propiedadActual, setPropiedadActual] = useState(null);
    const cargaInicial = async () => {
        try {

            const responseCat = await api.post("/admin/categoria/list");
            const responseProp = await api.post("/admin/propiedad/list");
            const responseUnidades = await api.post("/admin/unidad/list");
            if (!responseCat.ok)
                throw Error("No se pudo cargar categorías");

            setForeData(prev => ({
                ...prev,
                categorias: responseCat.data.categorias,
                propiedades: responseProp.data.propiedades,
                unidades: responseUnidades.data.unidades
            }))
        } catch (error) {
            console.error(error);
        }

    }

    useEffect(() => {
        if (user) {
            cargaInicial();
            const element = document.getElementById('mainForm');
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ 
                top: elementPosition - 40, 
                behavior: 'smooth' 
            });
            if (articulo)
                cargarArticulo()
        }
    }, [user])

    const cargarArticulo = async () => {
        try {
            const response = await api.post("/admin/articulo/load", { id: articulo.id });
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
        precioCost: 0,
        precioVenta: 0,
        unidad: null,
        categoria: null,
        propiedades: [],
        fotos: [],
        removedFotos: []
    });

    const agregarPropiedad = (e) => {
        e.preventDefault();
        if (!propiedadActual || !propiedadActual.id || !propiedadActual.valor) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Por favor, complete todos los campos"
            });
            return;
        }
        if (data.propiedades.some(p => p.id === propiedadActual.id)) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Esta propiedad ya ha sido agregada"
            });
            return;
        }
        setData(prev => ({
            ...prev,
            propiedades: [...prev.propiedades, propiedadActual]
        }))
        setPropiedadActual(null);
    };

    const quitarPropiedad = (id) => {
        setData(prev => ({
            ...prev,
            propiedades: prev.propiedades.filter(p => p.id !== id)
        }))
    }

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

    useEffect(() => {
        if (!propiedadActual)
            searchRef.current.clear();
    }, [propiedadActual])

    useEffect(() => {
        console.log(data.fotos);
    }, [data.fotos])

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
            if (data.categoria == null) {
                Swal.fire({
                    title: "Error",
                    text: "La categoría es obligatoria",
                    icon: "error"
                });
                return;
            }
            if (data.unidad == null) {
                Swal.fire({
                    title: "Error",
                    text: "La unidad es obligatoria",
                    icon: "error"
                });
                return;
            }
            if (data.Nombre.trim() == "") {
                Swal.fire({
                    title: "Error",
                    text: "El nombre es obligatorio",
                    icon: "error"
                });
                return;
            }
            const response = await api.post(articulo ? "/admin/articulo/update": "/admin/articulo/add", { ...data });
            if (!response.ok) {
                const msg = response?.data?.mensaje || "No fue posible ingresar el articulo";
                throw new Error(msg);
            }
            Swal.fire({
                title: "Éxito",
                text: "Articulo guardado correctamente",
                icon: "success"
            });

            if (modal) {
                onSuccess();
                onClose();
                return;
            }
            navigator("/dashboard/articulos");
        } catch (error) {
            console.error(error);
        }
    };
    return <div className="w-full h-full flex flex-col items-center gap-4 mt-4 p-4 entrarIzq" id="mainForm">
        {!articulo && <div className="flex gap-4"><ButtonCustom onClick={()=>navigator("/dashboard/articulos")} className="!bg-black"><ArrowLeftCircle size={14}></ArrowLeftCircle> Volver</ButtonCustom><Tt1 >Nuevo registro en Articulo</Tt1></div>}
        <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-1">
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
            <ButtonCustom tabIndex={2} type="button" className={"mt-4 !text-sm " + (data?.categoria ? "!bg-green-600" : "!bg-blue-800")} onClick={() => setModalCat(true)}>{data?.categoria?.Nombre ? (data?.categoria?.padre ? data?.categoria?.padre + "/" + data?.categoria?.Nombre : data?.categoria?.Nombre) : "Seleccione una categoría"}</ButtonCustom>
            <InputCustom tabIndex={3} label="Precio de Costo" type="number" icon={"$"} name="precioCosto" value={data?.precioCosto || ""} onChange={onChange}></InputCustom>
            <InputCustom tabIndex={4} label="Precio de venta" type="number" icon={"$"} name="precioVenta" value={data?.precioVenta || ""} onChange={onChange}></InputCustom>
           {/*  <SelectCustom value={data?.iva} name="iva" onChange={onChange} label="IVA">
                <option value={0}>0</option>
                <option value={10}>10</option>
                <option value={22}>22</option>
            </SelectCustom> */}
            <SearchBox2
                data={foreData.unidades ? foreData.unidades : []}
                propsToShow={["Nombre", "unidad"]}
                matchList={["Nombre"]}
                onSelect={(prop) => { setData(prev => ({ ...prev, unidad: prop })); }}
                onClean={(prop) => { setData(prev => ({ ...prev, unidad: null })); }}
                tabIndex={5}
                value={data?.unidad?.Nombre || ""}
                label={<span className="flex justify-between w-full">Unidad <button type="button" onClick={() => setModalUnidad(true)} className="flex gap-2 items-center text-blue-600"><PlusCircle size={15}></PlusCircle> Crear nueva</button></span>}
            ></SearchBox2>
        {/*     <InputCustom label="Precio Costo IVA incl. (solo lectura)" value={data.precioCosto > 0 && data.iva > 0 ? (Number(data.precioCosto) + data.precioCosto * data.iva / 100).toFixed(2) : 0}></InputCustom>
            <InputCustom label="Precio Venta IVA incl. (solo lectura)" value={data.precioVenta > 0 && data.iva > 0 ? (Number(data.precioVenta) + data.precioVenta * data.iva / 100).toFixed(2) : 0}></InputCustom>
 */}
            <form className="col-span-full p-2 border border-slate-300 rounded-lg mt-4 grid grid-cols-1 md:grid-cols-2 gap-2" onSubmit={agregarPropiedad}>
                <p className="col-span-full m-none font-medium">Propiedades del articulo</p>

                <SearchBox2
                    data={foreData.propiedades ? foreData.propiedades.filter(p => !data.propiedades.some(dp => dp.id === p.id)) : []}
                    propsToShow={["Nombre"]}
                    matchList={["Nombre"]}
                    onSelect={(prop) => { setPropiedadActual(prop); }}
                    value={propiedadActual?.Nombre || ""}
                    label={<span className="flex justify-between w-full">Propiedades <button type="button" onClick={() => setModalProp(true)} className="flex gap-2 items-center text-blue-600"><PlusCircle size={15}></PlusCircle> Crear nueva</button></span>}
                    ref={searchRef}
                ></SearchBox2>
                <InputCustom step="0.01" type={propiedadActual?.tipo || "text"} style={{ textAlign: propiedadActual?.tipo == "number" ? "right" : "left" }} label={"Valor de propiedad"} iconRight={propiedadActual?.unidad || ""} value={propiedadActual?.valor || ""}
                    onChange={(e) => setPropiedadActual(prev => ({ ...prev, valor: e.target.value }))}></InputCustom>
                <ButtonCustom >Agregar Propiedad</ButtonCustom>
                <div className="col-span-full">
                    {data.propiedades.map((prop) => <div key={prop.id} className="w-full p-2 bg-gray-100 rounded-lg flex items-center justify-between">
                        <p className="font-medium text-black">{prop.Nombre}: <span className="text-sm text-gray-600"> {prop.valor} {prop.unidad}</span></p>
                        <button onClick={() => quitarPropiedad(prop.id)}><Trash size={15}></Trash></button>

                    </div>)}
                </div>
            </form>
            <TextAreaCustom tabIndex={6} label="Descripción de la articulo" onChange={onChange} value={data?.descr || ""} name="descr" wrapperClass="col-span-full"></TextAreaCustom>
            <div className="w-full mt-3 flex justify-end col-span-full">
                <ButtonCustom className="w-full max-w-[200px] justify-center " onClick={send}>Guardar</ButtonCustom>
            </div>
        </div>
        {modalCat && <CategoriaSelect onClose={() => { setModalCat(false) }} onSelect={(c) => setData(prev => ({ ...prev, categoria: c }))}></CategoriaSelect>}
        {modalProp && <ModalPropiedad onClose={() => { setModalProp(false) }} onSuccess={() => { cargaInicial(); }}></ModalPropiedad>}
        {modalUnidad && <ModalUnidad onClose={() => { setModalUnidad(false) }} onSuccess={() => { cargaInicial(); }}></ModalUnidad>}
    </div>
}

export function ModalArticulo({ ...props }) {
    return <ModalBase
        icon={<Package2></Package2>}
        title={!props.articulo ? "Nuevo artículo" : "Modificando artículo"}
        subtitle={!props.articulo ? "Creando una nueva artículo de artículos en el sistema" : ("Modificando artículo: " + props.articulo.Nombre)}
        onClose={props.onClose}
        maxWidth="900px"
        width="100%"
    >
        <AddArticulo modal={true} {...props}></AddArticulo>
    </ModalBase>
}