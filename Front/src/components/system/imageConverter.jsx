const readAsDataURL = (file) =>
    new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(file);
    });

const loadImage = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
const canvasToBlob = (canvas, type, quality) =>
    new Promise((resolve) => canvas.toBlob(resolve, type, quality));
export default async function fileToWebpResized(
    file,
    { maxH = 1024, maxW = 1024, quality = 0.82 } = {}
) {
    const src = await readAsDataURL(file);
    const img = await loadImage(src);

    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;

    const scaleH = origH > maxH ? maxH / origH : 1;
    const scaleW = origW > maxW ? maxW / origW : 1;
    const scale = Math.min(scaleH, scaleW, 1);

    const targetW = Math.round(origW * scale);
    const targetH = Math.round(origH * scale);

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await canvasToBlob(canvas, "image/webp", quality);
    if (!blob) throw new Error("No se pudo convertir a WEBP.");

    const safeBaseName = (file.name || "foto").replace(/\.[^.]+$/, "");
    const webpFile = new File([blob], `${safeBaseName}.webp`, { type: "image/webp" });

    return { file: webpFile, width: targetW, height: targetH };
}

export const blobToDataURL = (blob) =>
        new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result);
            r.onerror = reject;
            r.readAsDataURL(blob);
        });
