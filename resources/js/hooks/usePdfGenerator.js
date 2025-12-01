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
            }).parse(formData);
        } catch {
            setPdfUrl(null);
            return;
        }

        const timeout = setTimeout(async () => {
            try {
                const pdfBytes = await PdfEncoder(
                    formData.name,
                    formData.fromDate,
                    formData.toDate,
                    formData.address,
                    formData.brand_image,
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
        formData.brand,
        controlNo,
        regenVersion,
    ]);

    return pdfUrl;
};
