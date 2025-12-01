import { useCallback, useEffect, useState } from "react";
import ModalLayout from "../../../layout/ModalLayout";
import { Codesandbox, Loader2 } from "lucide-react";

// Hooks - api
import { useFilepond } from "../../../hooks/api/useFilepond";
import { useStoreBrand } from "../../../hooks/api/useStoreBrand";

// Hooks - state
import { useBrandStore } from "../../../hooks/zustand/useBrandStore";

const AddBrandModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState("");
    const [fileId, setFileId] = useState(null);
    const [preview, setPreview] = useState(null);

    const { uploadFile, loading: fileLoading } = useFilepond();
    const { storeBrand, loading: brandLoading } = useStoreBrand();
    const { fetchBrands } = useBrandStore();

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleFileChange = useCallback(
        async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const previewUrl = URL.createObjectURL(file);
            setPreview(previewUrl);

            try {
                const res = await uploadFile(file);
                setFileId(res.id);
            } catch (err) {
                console.error(err);
                URL.revokeObjectURL(previewUrl);
                setPreview(null);
            }
        },
        [uploadFile]
    );

    const resetForm = () => {
        setName("");
        setFileId(null);
        setPreview(null);
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !fileId) return;

        await storeBrand(name, fileId);
        fetchBrands();
        handleClose();
    };

    const disabled = brandLoading || fileLoading;

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} className="p-6 h-1/2">
            <header className="flex items-center gap-2 mb-4">
                <Codesandbox className="h-6 w-6" />
                <h2 className="text-lg font-semibold">Add Brand</h2>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                        {/* Brand Name */}
                        <div>
                            <label className="block text-sm font-medium mb-5">
                                Brand Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter brand name"
                                className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200 outline-none"
                                required
                            />
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Image <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="w-full border rounded-lg px-3 py-2 cursor-pointer"
                                required
                            />
                        </div>

                        {/* Buttons */}
                        <div className="gap-3 pt-4 flex">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition w-full"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={disabled}
                                className={`px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 transition w-full ${disabled ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"}`}
                            >
                                {brandLoading ? (
                                    <>
                                        Saving <Loader2 className="w-5 h-5 animate-spin" />
                                    </>
                                ) : (
                                    "Save"
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Right Preview Panel */}
                    <div className="border rounded-lg bg-gray-50 max-h-60 p-4 flex justify-center">
                        {fileLoading ? (
                            <div className="w-full aspect-video bg-gray-300 animate-pulse rounded-md"></div>
                        ) : preview && fileId ? (
                            <img
                                src={preview}
                                alt="Preview"
                                className="object-contain"
                            />
                        ) : (
                            <p className="text-sm text-gray-400 animate-pulse">No preview</p>
                        )}
                    </div>

                </div>
            </form>
        </ModalLayout>
    );
};

export default AddBrandModal;
