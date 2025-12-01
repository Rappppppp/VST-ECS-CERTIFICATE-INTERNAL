import { useState } from "react";
import { Loader2 } from "lucide-react";
import "../../css/minimal-loading.css";

import PdfEncoder from "../utils/PdfEncoder";

// api
import { encryptPDF } from "../hooks/api/useEncrypt";
import { useGenControlNo } from "../hooks/api/useGenerateControlNo";

// states
import { useCertificateStore } from "../hooks/zustand/useCertificateStore";
import { useCertificateErrorStore } from "../hooks/zustand/useCertificateErrorStore";
import { useControlNoStore } from "../hooks/zustand/useControlNoStore";

// zod schemas
import { CreateCertificateSchema } from "../hooks/zod/schemas";

import { usePdfUrlStore } from "../hooks/zustand/usePdfUrlStore";

const PdfViewer = ({ data }) => {
  // global states
  const { genControlNo, loading: genControlNoLoading } = useGenControlNo();
  const { setCertError } = useCertificateErrorStore();
  const { resetForm } = useCertificateStore();
  const { controlNo, setControlNo } = useControlNoStore();
  const { bumpVersion } = usePdfUrlStore();

  const [isLoading, setIsLoading] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const { name, fromDate, toDate, brand_id, brand_image, brand_name, address } = data;

  const downloadPDF = async () => {
    setIsLoading(true);
    setCertError(null);

    try {
      // Validate form first
      CreateCertificateSchema.parse({ name, address, brand_id, brand_name, fromDate, toDate, controlNo });

      // Generate PDF
      const pdfBytes = await PdfEncoder(name, fromDate, toDate, address, brand_image, controlNo);
      const blob = new Blob([pdfBytes], { type: "application/pdf" });

      const formData = new FormData();
      formData.append("file", blob, `${name}.pdf`);
      formData.append("company", name);
      formData.append("brand_name", brand_name);
      formData.append("brand_id", brand_id);
      formData.append("control_no", controlNo);
      formData.append("date_issued", fromDate);
      formData.append("date_expiry", toDate);
      formData.append("address", address);

      await encryptPDF({ formData, resetForm });

      // Regenerate control number
      const newNo = await genControlNo(brand_id);
      setControlNo(newNo);

      // Toast success
      setToastMessage("PDF encrypted and downloaded successfully!");
      setIsToastVisible(true);
      setTimeout(() => setIsToastVisible(false), 3000);

      bumpVersion();
    } catch (err) {
      // console.log(err)
      // Ensure it's a Zod validation error
      if (err && Array.isArray(err.errors)) {
        err.errors.forEach(e => {
          setCertError({
            field: e.path?.[0] || null,
            message: e.message
          });
        });
        return;
      } else {
        setCertError({ message: err.message || "Unknown error" });
      }

      setToastMessage("Failed to generate PDF. Check required fields.");
      setIsToastVisible(true);
      setTimeout(() => setIsToastVisible(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        disabled={brand_id === "NA" || isLoading || genControlNoLoading}
        onClick={downloadPDF}
        className={`bg-blue-500 text-white p-2 w-full rounded transition-all hover:brightness-90 flex justify-center items-center ${brand_id === "NA" || isLoading || genControlNoLoading ? "cursor-not-allowed" : ""}`}
      >
        {isLoading || genControlNoLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Loading...
          </>
        ) : (
          "Save and Download"
        )}
      </button>

      {isToastVisible && (
        <div className="absolute bottom-5 right-5 p-3 bg-white font-bold z-40 text-black rounded shadow-md">
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default PdfViewer;
