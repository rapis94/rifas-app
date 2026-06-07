import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function ModalBase({
    icon = null,
    title = "",
    subtitle="",
    onClose = () => { },
    width = "500px",
    maxWidth = "inherit",
    height = "auto",
    children
}) {
    return <AnimatePresence>
        {open && (
            <motion.div
                className="fixed inset-0 z-[70] flex items-center justify-center p-1 md:p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                {/* Overlay */}
                <motion.div
                    className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                    onClick={onClose}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                />

                {/* Card */}
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-color-title"
                    className={`relative z-[71] overflow-hidden max-h-[100vh] rounded-lg-2xl bg-white shadow-2xl ring-1 ring-black/5 rounded-lg`}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    style={{ width, maxWidth, height }}
                    transition={{ duration: 0.22 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between border-b border-zinc-300 px-6 py-4">
                        <div className="flex items-center gap-2">
                            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
                                {icon}
                            </div>
                            <div className="flex-1">

                                <h3 id="modal-color-title" className="text-sm md:text-lg font-semibold">
                                    {title}
                                </h3>
                                <p className="mt-1 text-xs md:text-sm text-zinc-500">
                                    {subtitle}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            aria-label="Cerrar"
                        >
                            <X size={18} />
                        </button>
                    </div>
                    <div className="p-1 md:px-6 md:py-6 overflow-auto" style={{maxHeight: "85vh", height}}>
                        {children}
                    </div>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>

}