import { useCallback, useEffect, useState } from "react";
import ModalLayout from "../../../layout/ModalLayout";
import { Loader2 } from "lucide-react";

// Hooks - api
import { useFilepond } from "../../../hooks/api/useFilepond";
import { useStoreBrand } from "../../../hooks/api/useStoreBrand";

// Hooks - state
import { useBrandStore } from "../../../hooks/zustand/useBrandStore";

const AddBrandModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState("");
    const [fileId, setFileId] = useState(null);
    const [preview, setPreview] = useState(null);

    // Api
    const { uploadFile, loading: fileLoading } = useFilepond();
    const { storeBrand, loading: brandLoading } = useStoreBrand();
    const { fetchBrands } = useBrandStore();

    // Clean up object URL to avoid memory leaks
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleFileChange = useCallback(async (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        const previewUrl = URL.createObjectURL(selectedFile);
        setPreview(previewUrl);

        try {
            const res = await uploadFile(selectedFile); // upload in background
            setFileId(res.id);
        } catch (err) {
            console.error(err);
            setPreview(null);
        }
    }, [uploadFile]);

    const handleClose = () => {
        setName("");
        setFileId(null);
        setPreview(null);
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (name && fileId) {
            await storeBrand(name, fileId);
            fetchBrands();
            handleClose();
        } else {
            console.error("Invalid form");
        }
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} className="max-h-fit">
            <form onSubmit={handleSubmit} className="space-y-6 ">

                <div className="p-4 grid grid-cols-2 gap-4">
                    <div>
                        {/* Brand Name */}
                        <div>
                            <label className="block text-sm font-medium">Brand Name *</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border rounded-lg px-3 py-2"
                                placeholder="Enter brand name"
                                required
                            />
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-sm font-medium">Image *</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="w-full border rounded-lg px-3 py-2"
                                required
                            />
                        </div>
                    </div>

                    {/* Preview / Skeleton */}
                    <div className="mt-4 border rounded-lg flex justify-center items-center">
                        {fileLoading ? (
                            <div className="aspect-video h-32 bg-gray-400 animate-pulse "></div>
                        ) : preview && fileId ? (
                            <img
                                src={preview}
                                alt="Preview"
                                className="h-32 object-contain"
                            />
                        ) : null}
                    </div>

                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 p-4">
                    <button
                        type="button"
                        className="px-4 py-2 border rounded-lg"
                        onClick={handleClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={brandLoading || fileLoading}
                        className={`px-4 py-2 bg-blue-600 text-white rounded-lg ${brandLoading || fileLoading ? "cursor-not-allowed opacity-80" : ""
                            }`}
                    >
                        {brandLoading ? (
                            <span className="flex gap-2 items-center">
                                Saving <Loader2 className="w-5 h-5 animate-spin" />
                            </span>
                        ) : (
                            "Save"
                        )}
                    </button>
                </div>
            </form>
        </ModalLayout>
    );
};

export default AddBrandModal;
