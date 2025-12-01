import { useEffect, useState } from "react";
import { useBrandStore } from "../hooks/zustand/useBrandStore";
import { Check, X, Package, Plus } from "lucide-react";
import AddBrandModal from "../components/admin/modals/AddBrandModal";

const BrandList = () => {
    // Add Brand Modal
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { brands, loading, fetchBrands } = useBrandStore();

    useEffect(() => {
        if (!brands.length) fetchBrands();
    }, []);

    if (loading) {
        return (
            <div className="p-10 bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center justify-center gap-3 text-gray-700">
                    <div className="h-5 w-5 border-2 border-gray-400 border-t-transparent animate-spin rounded-full"></div>
                    Loading brands...
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Modal */}
            <AddBrandModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} className='h-fit' />

            {!brands.length ? <>
                <div className="px-6 py-5 bg-white border-b border-gray-200 flex items-center justify-between">
                    <button
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm
                    hover:bg-blue-700 transition"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus className="h-4 w-4" />
                        Add Brand
                    </button>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-14 text-center shadow-sm">
                    <Package className="h-14 w-14 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">No brands found</h3>
                    <p className="text-gray-500">Nothing to list right now.</p>
                </div>
            </> : <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="px-6 py-5 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">Add Brands</h2>
                        <p className="text-sm text-gray-600">Showing <b>{brands.length}</b> brands</p>
                    </div>
                    <button
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm
                    hover:bg-blue-700 transition"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus className="h-4 w-4" />
                        Add Brand
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="px-6 py-4 text-left font-semibold text-gray-700">Brand</th>
                                <th className="px-6 py-4 text-left font-semibold text-gray-700">Logo</th>
                                <th className="px-6 py-4 text-center font-semibold text-gray-700">Created At</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {brands.map((brand, i) => (
                                <tr
                                    key={brand.id}
                                    className="hover:bg-gray-50/70 transition-colors"
                                >
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        {brand.name}
                                    </td>

                                    <td className="px-6 py-4">
                                        {brand.image ? (
                                            <img
                                                src={brand.image}
                                                className="w-36"
                                                alt="Brand logo"
                                            />
                                        ) : (
                                            <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-gray-100 border border-gray-200">
                                                <Package className="h-5 w-5 text-gray-400" />
                                            </div>
                                        )}
                                    </td>

                                      <td className="px-6 py-4 font-medium text-gray-900">
                                        {brand.created_at}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>}
        </>
    );
};

export default BrandList;
