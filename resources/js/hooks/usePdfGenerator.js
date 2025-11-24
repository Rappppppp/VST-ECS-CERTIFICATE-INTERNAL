import { useEffect, useState } from "react";
import PdfEncoder from "../utils/PdfEncoder";
import { CreateCertificateSchema } from "../hooks/zod/schemas";

export const usePdfGenerator = (formData, controlNo, regenVersion) => {
    const [pdfUrl, setPdfUrl] = useState(null);

    useEffect(() => {
        try {
            CreateCertificateSchema.pick({
                name: true,
                address: true,
                sponsor: true,
            }).parse(formData);
        } catch {
            setPdfUrl(null);
            return;
        }

        //! debug
        console.log('Regen Version: ', regenVersion);
        console.log(formData);

        const timeout = setTimeout(async () => {
            try {
                const pdfBytes = await PdfEncoder(
                    formData.name,
                    formData.fromDate,
                    formData.toDate,
                    formData.address,
                    formData.sponsor,
                    controlNo
                );
                setPdfUrl(
                    URL.createObjectURL(
                        new Blob([pdfBytes], { type: "application/pdf" })
                    )
                );
            } catch (err) {
                console.error("PDF generation failed:", err);
                setPdfUrl(null);
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [
        formData.name,
        formData.fromDate,
        formData.toDate,
        formData.address,
        formData.sponsor,
        controlNo,
        regenVersion,
    ]);

    return pdfUrl;
};
