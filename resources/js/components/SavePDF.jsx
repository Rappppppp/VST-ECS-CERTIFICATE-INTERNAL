import { useState } from "react";
import { Loader2 } from "lucide-react";
import "../../css/minimal-loading.css";

import PDFEncoder from "../utils/PDFEncoder";

// api
import { encryptPDF } from "../hooks/api/useEncrypt";
import { useGenControlNo } from "../hooks/api/useGenerateControlNo";

// states
import { useCertificateStore } from "../hooks/zustand/useCertificateStore";
import { useCertificateErrorStore } from "../hooks/zustand/useCertificateErrorStore";
import { useControlNoStore } from "../hooks/zustand/useControlNoStore";
import { usePDFUrlStore } from "../hooks/zustand/usePdfUrlStore";

// zod schemas
import { CreateCertificateSchema } from "../hooks/zod/schemas";

// toast (Sonner or ShadCN)
import { toast } from "sonner";
import { useCompanyStore } from "../hooks/zustand/useCompanyStore";
// or: import { toast } from "@/components/ui/use-toast";

const SavePDF = ({ data }) => {
  const { genControlNo, loading: genControlNoLoading } = useGenControlNo();
  const { companies, addCompany } = useCompanyStore();

  const { setCertError } = useCertificateErrorStore();
  const { resetForm } = useCertificateStore();
  const { controlNo, setControlNo } = useControlNoStore();
  const { bumpVersion } = usePDFUrlStore();

  const [isLoading, setIsLoading] = useState(false);

  const { name, fromDate, toDate, brand_id, brand_image, brand_name, address } = data;

  const downloadPDF = async () => {
    setIsLoading(true);
    setCertError(null);

    try {
      // validate
      CreateCertificateSchema.parse({
        name,
        address,
        brand_id,
        brand_name,
        fromDate,
        toDate,
        controlNo,
      });

      // generate PDF
      const pdfBytes = await PDFEncoder(
        name,
        fromDate,
        toDate,
        address,
        brand_image,
        controlNo
      );

      const blob = new Blob([pdfBytes], { type: "application/pdf" });

      // add new company to store
      const companyExists = companies.some(
        (c) => c.trim().toLowerCase() === name.trim().toLowerCase()
      );

      if (!companyExists) addCompany(name);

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

      // new control #
      const newControl = await genControlNo(brand_id);
      setControlNo(newControl);

      bumpVersion();

      toast.success("PDF encrypted and downloaded successfully!");
    } catch (err) {
      // Zod error
      if (err?.errors) {
        err.errors.forEach((e) => {
          setCertError({
            field: e.path?.[0] || null,
            message: e.message,
          });
        });
      } else {
        setCertError({ message: err.message || "Unknown error" });
      }

      toast.error("Failed to generate PDF. Check required fields.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      disabled={brand_id === "NA" || isLoading || genControlNoLoading}
      onClick={downloadPDF}
      className={`bg-blue-500 text-white p-2 w-full rounded transition-all hover:brightness-90 flex justify-center items-center ${brand_id === "NA" || isLoading || genControlNoLoading
        ? "cursor-not-allowed opacity-70"
        : ""
        }`}
    >
      {isLoading || genControlNoLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          Processing...
        </>
      ) : (
        "Save and Download"
      )}
    </button>
  );
};

export default SavePDF;
