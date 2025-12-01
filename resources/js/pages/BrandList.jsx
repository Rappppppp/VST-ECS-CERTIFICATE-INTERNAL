import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBrandStore } from "../hooks/zustand/useBrandStore";
import { ArrowDownNarrowWide, ArrowUpDown, ArrowUpNarrowWide, Package, Plus } from "lucide-react";
import AddBrandModal from "../components/admin/modals/AddBrandModal";

const BrandList = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { brands, loading, fetchBrands } = useBrandStore();

    // sort state
    const [sortField, setSortField] = useState(null);
    const [sortDirection, setSortDirection] = useState("asc"); // asc | desc

    useEffect(() => {
        if (!brands.length) fetchBrands();
    }, []);

    const toggleSort = (field) => {
        if (sortField === field) {
            // flip direction
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const sortedBrands = useMemo(() => {
        if (!sortField) return brands;

        return [...brands].sort((a, b) => {
            let x = a[sortField];
            let y = b[sortField];

            // created_at sorting: convert to Date if ISO
            if (sortField === "created_at") {
                x = new Date(x);
                y = new Date(y);
            }

            if (x < y) return sortDirection === "asc" ? -1 : 1;
            if (x > y) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [brands, sortField, sortDirection]);

    const sortIcon = (field) => {
        if (sortField !== field) return <ArrowUpDown className="w-5" />;
        return sortDirection === "asc" ? <ArrowUpNarrowWide className="w-5" /> : <ArrowDownNarrowWide className="w-5" />;
    };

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
            <AddBrandModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {!brands.length ? (
                <>
                    <div className="px-6 py-5 bg-white border-b border-gray-200 flex items-center justify-between">
                        <button
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition"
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
                </>
            ) : (
                <>
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold text-gray-800">Add Brands</h2>
                            <p className="text-sm text-gray-600">
                                Showing <span className="font-semibold">{brands.length}</span> results
                            </p>
                        </div>

                        <button
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus className="h-4 w-4" />
                            Add Brand
                        </button>
                    </div>

                    {/* Table Container */}
                    <motion.div
                        className="overflow-x-auto mt-4 rounded-xl border border-gray-200 shadow-sm"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <table className="w-full text-sm rounded-xl overflow-hidden">
                            <thead>
                                <tr className="bg-blue-500 text-white">

                                    {/* Brand Sort Column */}
                                    <th
                                        onClick={() => toggleSort("name")}
                                        className="px-6 py-4 text-left font-semibold cursor-pointer select-none"
                                    >
                                        <motion.div
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-2 bg-blue-700 w-fit px-3 py-1 rounded-full"
                                        >
                                            Brand {sortIcon("name")}
                                        </motion.div>
                                    </th>

                                    {/* Created At Sort Column */}
                                    <th
                                        onClick={() => toggleSort("created_at")}
                                        className="px-6 py-4 text-left font-semibold cursor-pointer select-none"
                                    >
                                        <motion.div
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-2 bg-blue-700 w-fit px-3 py-1 rounded-full"
                                        >
                                            Created At {sortIcon("created_at")}
                                        </motion.div>
                                    </th>

                                    <th className="px-6 py-4 text-left font-semibold">Logo</th>
                                </tr>
                            </thead>

                            {/* Animated rows */}
                            <tbody className="divide-y divide-gray-100 bg-white">
                                <AnimatePresence initial={false}>
                                    {sortedBrands.map((brand, index) => (
                                        <motion.tr
                                            key={brand.id}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{
                                                duration: 0.18,
                                                ease: "easeOut",
                                                delay: index * 0.03,
                                            }}
                                            className={`${index % 2 === 0 ? "bg-gray-50" : ""}`}
                                        >
                                            <td className="px-6 py-4  text-gray-900 space-x-2">
                                                <span>{index+1}.</span> <span className="font-medium">{brand.name}</span>
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {brand.created_at}
                                            </td>

                                            <td className="px-6 py-4">
                                                {brand.image ? (
                                                    <img src={brand.image} className="w-36 max-h-20 object-contain" alt="Brand logo" />
                                                ) : (
                                                    <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-gray-100 border border-gray-200">
                                                        <Package className="h-5 w-5 text-gray-400" />
                                                    </div>
                                                )}
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </motion.div>
                </>
            )}
        </>
    );
};

export default BrandList;
