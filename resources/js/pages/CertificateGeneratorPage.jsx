import { useCallback, useEffect } from "react";

import { Building, Calendar, Check, Codesandbox, FileCog, FileText, Pin, X } from "lucide-react";
import debounce from "just-debounce-it";

// components and assets
import CertificateInput from "../components/admin/CertificateInput";
import SavePDF from "../components/SavePdf";

// hooks - api
import { useGenControlNo } from "../hooks/api/useGenerateControlNo";

// hooks - utils/states
import { usePDFGenerator } from "../hooks/usePDFGenerator";
import { useCertificateStore } from "../hooks/zustand/useCertificateStore";
import { useControlNoStore } from "../hooks/zustand/useControlNoStore";
import { usePDFUrlStore } from "../hooks/zustand/usePdfUrlStore";
import { useBrandStore } from "../hooks/zustand/useBrandStore";
import { useCompanyStore } from "../hooks/zustand/useCompanyStore";
import CompanyAutocomplete from "../components/admin/CompanyAutocomplate";
// import { useCertificateErrorStore } from "../hooks/zustand/useCertificateErrorStore";

export default function CertificateGeneratorPage() {
  // global states 
  const { brands, fetchBrands } = useBrandStore();
  const { companies, fetchCompanies } = useCompanyStore();

  const { genControlNo } = useGenControlNo();
  const { setControlNo, controlNo } = useControlNoStore();
  const { regenVersion, pdfUrl, setPdfUrl } = usePDFUrlStore();

  const store = useCertificateStore();

  const generatedUrl = usePDFGenerator(
    store.formData,
    controlNo,
    regenVersion
  );

  useEffect(() => {
    setPdfUrl(generatedUrl);
  }, [generatedUrl]);

  useEffect(() => {
    if (!brands.length) fetchBrands();
    if (!companies.length) fetchCompanies();
  }, []);

  // Debounced control number
  const generateControlNoDebounced = useCallback(
    debounce(async (brand) => {
      try {
        const no = await genControlNo(brand);
        setControlNo(no);
      } catch {
        setControlNo(null);
      }
    }, 500),
    []
  );

  return (
    <>
      {/* Full-height grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">

        {/* LEFT: Form - full height */}
        <div className="flex flex-col overflow-auto">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-900 mb-6">
            <FileCog className="w-7 h-7" /> Certificate Generator
          </h2>

          <div className="flex-1 space-y-5 overflow-auto pb-10">
            {/* <CertificateInput label="Company Name" name="name" store={store} /> */}
            
           <CompanyAutocomplete  companies={companies} value={store.formData.name} onChange={(e) => store.setFormData("name", e)} error={store.formErrors.name} />

            <CertificateInput label="Address" name="address" type="textarea" store={store} />

            <div className="grid grid-cols-2 gap-4">
              <CertificateInput label="From Date" name="fromDate" type="date" store={store} />
              <CertificateInput label="To Date" name="toDate" type="date" store={store} />
            </div>

            <div>
              <label htmlFor="sponsor" className="block text-sm font-medium text-slate-700 mb-2">
                Brand *
              </label>
              <select
                id="brand_id"
                name="brand_id"
                value={store.formData.brand_id}
                onChange={(e) => {
                  const selectedBrand = brands.find(b => b.id === Number(e.target.value));
                  store.setFormData("brand_id", selectedBrand?.id || "");
                  store.setFormData("brand_image", selectedBrand?.image || "");
                  store.setFormData("brand_name", selectedBrand?.name || "");
                  generateControlNoDebounced(selectedBrand?.id);
                }}
                className={`w-full px-4 py-2 rounded-lg border ${store.formErrors.brand_id ? "border-red-500" : "border-slate-300"
                  } bg-white text-slate-900`}
              >
                <option value="">Select a brand</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
              {store.formErrors.brand_id && (
                <p className="text-red-500 mt-1 text-sm">{store.formErrors.brand_id}</p>
              )}
            </div>

            <div>
              <label htmlFor="controlNo" className="block text-sm font-medium text-slate-700 mb-2">
                Generated Control No.
              </label>
              <input
                id="controlNo"
                name="controlNo"
                value={controlNo || ""}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 cursor-not-allowed"
                disabled
              />
              {store.formErrors.control_no && (
                <p className="text-red-500 mt-1 text-sm">{store.formErrors.control_no}</p>
              )}
            </div>

            <SavePDF data={store.formData} />
          </div>
        </div>

        {/* RIGHT: Full-height PDF preview */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto bg-slate-50">
            {pdfUrl ? (
              <embed
                src={`${pdfUrl}#zoom=60`}
                type="application/pdf"
                className="w-full h-full"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center animate-pulse space-y-3">
                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 ">
                  <FileText className="text-slate-400" size={32} />
                </div>
                <p className="font-medium">Preview pending</p>

                <div>
                  <div className="flex items-center gap-2">
                    {store.formData.name ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />} <span className="flex gap-1 text-gray-500 items-center"><Building className="w-5 h-5" /> Company</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {store.formData.address ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />} <span className="flex gap-1 text-gray-500 items-center"><Pin className="w-5 h-5" /> Address</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {store.formData.fromDate ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />} <span className="flex gap-1 text-gray-500 items-center"><Calendar className="w-5 h-5" /> From Date</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {store.formData.toDate ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />}  <span className="flex gap-1 text-gray-500 items-center"><Calendar className="w-5 h-5" /> To Date</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {store.formData.brand_id ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />} <span className="flex gap-1 text-gray-500 items-center"><Codesandbox className="w-5 h-5" /> Brand</span>
                  </div>

                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </>
  );

}
