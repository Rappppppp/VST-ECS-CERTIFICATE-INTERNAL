import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function ViewCertificateModal({ isOpen, certificate, onClose }) {
    return (
        <AnimatePresence>
            {isOpen && certificate && (
                <motion.div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose} // backdrop close
                >
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 text-white z-10"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <motion.div
                        className="bg-white rounded-xl w-full h-full max-w-5xl max-h-[90vh] shadow-xl relative 
                                   flex flex-col overflow-hidden"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >


                        {/* PDF Viewer */}
                        <div className="flex-1 overflow-auto ">
                            <embed
                                src={`/api/pdf/${certificate.filename}#zoom=100`}
                                type="application/pdf"
                                className="w-full h-full"
                            />
                        </div>


                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
