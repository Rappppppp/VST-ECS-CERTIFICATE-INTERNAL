import { motion, AnimatePresence } from "framer-motion";
import ModalLayout from "../../../layout/ModalLayout";

export default function ViewCertificateModal({ isOpen, certificate, onClose }) {
    return (
        <AnimatePresence>
            {isOpen && certificate && (
                <ModalLayout isOpen={isOpen} onClose={onClose}>
                    {/* PDF Viewer */}
                    <div className="flex-1 overflow-auto">
                        <embed
                            src={`/api/pdf/${certificate.filename}#zoom=100`}
                            type="application/pdf"
                            className="w-full h-full"
                        />
                    </div>
                </ModalLayout>
            )}
        </AnimatePresence>
    );
}
