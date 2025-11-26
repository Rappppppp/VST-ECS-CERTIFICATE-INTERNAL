import { useCallback, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { motion } from "framer-motion";

import { ChevronLeft, ChevronRight, Search, X, EyeOff, Eye, Award, Loader2 } from "lucide-react";
import { useFetchCertificates } from "../hooks/api/useCertificates";

import ViewCertificateModal from "../components/admin/ViewCertificateModal";
import debounce from "just-debounce-it";

const CertificateList = () => {
    const { loading, setLoading, certificates, fetchCertificate, pagination } = useFetchCertificates();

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
            setLoading(true);
            fetchCertificate(page, term).catch(console.error);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 500),
        []
    );

    // Call fetch when page or searchTerm changes
    useEffect(() => {
        debouncedFetch(currentPage, searchTerm);
    }, [currentPage, searchTerm, debouncedFetch]);

    return (
        <div className="min-h-screen bg-blue-50 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-6 py-8">

                {/* Search */}
                <div className="mb-8">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search certificates..."
                            className="w-full pl-10 pr-4 py-3 border rounded-lg"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button onClick={handleClearSearch} className="absolute right-3 top-1/2 -translate-y-1/2">
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 mb-10">
                        {[...Array(4)].map((_, i) => (
                            <div
                                key={i}
                                className="w-full h-48 bg-gray-300 rounded-xl animate-pulse"
                            ></div>
                        ))}
                    </div>
                ) : certificates.length > 0 ? (
                    <>
                        {/* Counter */}
                        <p className="text-sm mb-6 text-gray-600">
                            Showing <span className="font-semibold">{certificates.length}</span> results
                        </p>

                        {/* Grid */}
                        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 mb-10">
                            {certificates.map((certificate, index) => (
                                <motion.div
                                    key={certificate.id}
                                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
                                    className={`${certificate.is_expired ? "bg-red-100" : "bg-white"} border rounded-xl p-6 hover:shadow-lg transition`}
                                >
                                    {/* Certificate content */}
                                    <div className="space-y-5">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Company</p>
                                                <p className="font-semibold">{certificate.company}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Brand</p>
                                                <p className="font-semibold uppercase">{certificate.brand}</p>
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

                        {/* Pagination */}
                        {pagination?.lastPage > 1 && (
                            <div className="flex justify-center gap-2 flex-wrap pb-12">
                                {pagination.links.map((link, idx) => {
                                    // URL example: http://localhost:8000/api/pdf?page=4
                                    let pageNum = null;

                                    if (link.url) {
                                        const urlParams = new URLSearchParams(link.url.split("?")[1]);
                                        pageNum = Number(urlParams.get("page"));
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setLoading(true);
                                                pageNum && handlePageChange(pageNum);
                                            }}
                                            disabled={!pageNum}
                                            className={`px-3 py-2 rounded-lg border ${link.active
                                                ? "bg-blue-600 text-white"
                                                : "bg-white text-gray-700"
                                                }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20">
                        <Search className="mx-auto mb-3" />
                        <p className="font-semibold">No results found</p>
                    </div>
                )}

                {/* Modal */}
                <ViewCertificateModal isOpen={isModalOpen} certificate={selectedCert} onClose={closeModal} />
            </div>
        </div>
    );
};

export default CertificateList;
