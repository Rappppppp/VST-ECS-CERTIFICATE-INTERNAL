import api from "../api";

export const encryptPDF = async ({
    formData,
    resetForm,
}) => {
    // must use FormData directly
    const res = await api.post("/pdf/encrypt", formData, {
        responseType: "blob",
        headers: {
            "Accept": "application/json",
        },
    });

    const encryptedBlob = res.data; // axios returns blob in data

    const filename = `${formData.get('brand_name')} - ${formData.get('company')}.pdf`;

    resetForm();

    // Download file
    const link = document.createElement("a");
    link.href = URL.createObjectURL(encryptedBlob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
};
