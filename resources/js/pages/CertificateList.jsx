import { useCallback, useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { motion } from "framer-motion";

import { Search, X, EyeOff, Eye, Award, Loader2, Loader } from "lucide-react";
import { useFetchCertificates } from "../hooks/api/useCertificates";

import ViewCertificateModal from "../components/admin/modals/ViewCertificateModal";
import debounce from "just-debounce-it";

const Pagination = ({ pagination, handlePageChange, currentPage, cancelRequest }) => {
    return (
        <div className="flex gap-2 flex-wrap w-full">
            {pagination.links.map((link, idx) => {
                let pageNum = null;

                if (link.url) {
                    const urlParams = new URLSearchParams(link.url.split("?")[1]);
                    pageNum = Number(urlParams.get("page"));
                }

                const isNumeric = /^\d+$/.test(link.label);

                return (
                    <button
                        key={idx}
                        onClick={() => {
                            if (!pageNum) return;

                            // cancel previous fetch
                            cancelRequest();

                            // trigger next fetch
                            handlePageChange(pageNum);
                        }}
                        disabled={!pageNum}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${isNumeric && currentPage === pageNum
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
                            }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
};


const CertificateList = () => {
    const { loading, certificates, fetchCertificate, pagination } = useFetchCertificates();

    // ? Password
    const [passwordVisible, setPasswordVisible] = useState({});
    const togglePassword = (id) => setPasswordVisible(prev => ({ ...prev, [id]: !prev[id] }));

    // ? Certificate Modal
    const [selectedCert, setSelectedCert] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = (cert) => { setSelectedCert(cert); setIsModalOpen(true); };
    const closeModal = () => { setIsModalOpen(false); setSelectedCert(null); };

    // ? Pagination
    const navigate = useNavigate();
    const { search, pathname } = useLocation();

    const params = new URLSearchParams(search);
    const currentPage = Number(params.get("page") || 1);

    const controllerRef = useRef(null);

    const cancelRequest = () => {
        if (controllerRef.current) {
            controllerRef.current.abort();
        }
    };

    const handlePageChange = (page) => {
        if (!page || isNaN(page)) return;
        if (page < 1 || page > (pagination?.lastPage || 1)) return;

        const newParams = new URLSearchParams(search);
        newParams.set("page", page);

        navigate(`${pathname}?${newParams.toString()}`);
    };

    // ? Search - Clear Search - X Button
    const [searchTerm, setSearchTerm] = useState("");
    const handleClearSearch = () => setSearchTerm("");

    // Debounced fetch
    const debouncedFetch = useCallback(
        debounce((page, term) => {
            const controller = new AbortController();
            controllerRef.current = controller;

            fetchCertificate(page, term, { signal: controller.signal }).catch(console.error);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 500),
        []
    );

    // Call fetch when page or searchTerm changes
    useEffect(() => {
        debouncedFetch(currentPage, searchTerm);
    }, [currentPage, searchTerm, debouncedFetch]);

    return (
        <>
            {/* Loading */}

            <div className="space-y-4">
                {/* Counter */}

                <div className="flex flex-col">
                    <h2 className="text-xl font-semibold text-gray-800">Search Certificates</h2>
                    <p className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{certificates.length}</span> results
                    </p>
                </div>

                {/* Search + Pagination Wrapper */}
                <div className="grid grid-cols-4 md:items-center md:justify-between gap-4">

                    {/* Search */}
                    <div className="col-span-2 relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search company, brand, control number..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {searchTerm && (
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {/* Pagination */}
                    {pagination?.lastPage > 1 && (
                        <div className="col-span-2 flex flex-wrap gap-2 w-full">
                            <Pagination
                                pagination={pagination} handlePageChange={handlePageChange}
                                currentPage={currentPage}
                                cancelRequest={cancelRequest}
                            />
                        </div>
                    )}
                </div>

                {/* Grid */}
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 mb-10">

                    {loading ?
                        [...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="w-full h-48 bg-gray-300 rounded-xl animate-pulse"
                            ></div>
                        ))
                        : certificates <= 0 ?
                            <>
                                No results found
                            </> :
                            certificates.map((certificate, index) => (
                                <motion.div
                                    key={certificate.id}
                                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
                                    className={`${certificate.is_expired ? "bg-red-100" : "bg-white"} border rounded-xl p-6 hover:shadow-lg transition`}
                                >
                                    {/* Certificate content */}
                                    <div className="space-y-5">
                                        {certificate.is_expired && <div><p className="text-xs uppercase text-red-500">Expired</p></div>}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Company</p>
                                                <p className="font-semibold">{certificate.company}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Brand</p>
                                                <p className="font-semibold uppercase">{certificate.brand?.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Control Number</p>
                                                <p className="font-mono">{certificate.control_no}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Password</p>
                                                <div className="flex items-center justify-between bg-slate-100 border rounded-md px-3 py-2">
                                                    <p className="font-mono">{passwordVisible[certificate.id] ? certificate.password : "••••••••"}</p>
                                                    <button type="button" onClick={() => togglePassword(certificate.id)} className="p-1">
                                                        {passwordVisible[certificate.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t pt-5">
                                            <div className="flex items-center gap-6">
                                                <div>
                                                    <p className="text-xs uppercase text-muted-foreground">Issued</p>
                                                    <p>{certificate.date_issued}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs uppercase text-muted-foreground">Expires</p>
                                                    <p>{certificate.date_expiry}</p>
                                                </div>
                                            </div>
                                            <button onClick={() => openModal(certificate)} className="flex items-center gap-2 bg-blue p-3 rounded-lg text-white hover:bg-blue/80 transition w-full md:w-fit">
                                                <Award className="w-4 h-4" /> View Certificate
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                </div>

                {/* Pagination - Bottom */}
                {pagination?.lastPage > 1 && (
                    <Pagination
                        pagination={pagination}
                        handlePageChange={handlePageChange}
                        currentPage={currentPage}
                        cancelRequest={cancelRequest}
                    />
                )}
            </div>


            {/* Modal */}
            <ViewCertificateModal isOpen={isModalOpen} certificate={selectedCert} onClose={closeModal} />

        </>
    );
};

export default CertificateList;
