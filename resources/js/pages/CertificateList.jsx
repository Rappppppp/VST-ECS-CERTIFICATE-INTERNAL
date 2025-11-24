import { useEffect, useState } from "react"
import { useFetchCertificates } from "../hooks/api/useCertificates"
import { ChevronLeft, ChevronRight, Calendar, Search, X, EyeOff, Eye } from "lucide-react"

const CertificateList = () => {
    const { loading, certificates, fetchCertificate } = useFetchCertificates()

    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [searchTerm, setSearchTerm] = useState("")
    const [filteredCertificates, setFilteredCertificates] = useState([])

    // FIX: store visibility per certificate
    const [passwordVisible, setPasswordVisible] = useState({})

    const togglePassword = (id) => {
        setPasswordVisible((prev) => ({
            ...prev,
            [id]: !prev[id],
        }))
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchCertificate(currentPage)
                setTotalPages(data?.last_page || 1)
                window.scrollTo({ top: 0, behavior: "smooth" })
            } catch (err) {
                console.error(err)
            }
        }
        fetchData()
    }, [currentPage])

    useEffect(() => {
        if (!certificates) {
            setFilteredCertificates([])
            return
        }

        const filtered = certificates.filter((cert) =>
            Object.values(cert).some((value) =>
                value?.toString().toLowerCase().includes(searchTerm.toLowerCase()),
            )
        )

        setFilteredCertificates(filtered)
    }, [certificates, searchTerm])

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage)
        }
    }

    const handleClearSearch = () => setSearchTerm("")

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
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4"></div>
                        <p className="text-muted-foreground text-sm">Loading certificates...</p>
                    </div>
                ) : filteredCertificates.length > 0 ? (
                    <>
                        {/* Counter */}
                        <div className="mb-6">
                            <p className="text-sm text-muted-foreground">
                                Showing <span className="font-semibold">{filteredCertificates.length}</span> result
                            </p>
                        </div>

                        {/* Grid */}
                        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 mb-10">
                            {filteredCertificates.map((certificate) => (
                                <div
                                    key={certificate.id}
                                    className="group relative bg-white border rounded-xl p-6 hover:shadow-lg transition-all"
                                >
                                    <div className="space-y-5">
                                        {/* Company + Brand */}
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Company</p>
                                                <p className="font-semibold">{certificate.company}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Brand</p>
                                                <p className="font-semibold">{certificate.brand}</p>
                                            </div>

                                            {/* Control Number */}
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Control Number</p>
                                                <p className="font-mono">{certificate.control_no}</p>
                                            </div>

                                            {/* Password — FIXED */}
                                            <div>
                                                <p className="text-xs uppercase text-muted-foreground">Password</p>

                                                <div className="flex items-center justify-between bg-slate-100 border rounded-md px-3 py-2">
                                                    <p className="font-mono">
                                                        {passwordVisible[certificate.id]
                                                            ? certificate.password
                                                            : "••••••••"}
                                                    </p>

                                                    <button
                                                        type="button"
                                                        onClick={() => togglePassword(certificate.id)}
                                                        className="p-1 hover:opacity-70 transition"
                                                    >
                                                        {passwordVisible[certificate.id] ? (
                                                            <EyeOff className="w-4 h-4" />
                                                        ) : (
                                                            <Eye className="w-4 h-4" />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Dates */}
                                        <div className="flex items-center justify-between gap-6 border-t pt-5 w-full">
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
                                            {/* Button Tomorrow  */}
                                            <button className="">
                                                asd
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-center gap-3 pb-12">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="border rounded-lg px-3 py-2 disabled:opacity-40"
                                >
                                    <ChevronLeft />
                                </button>

                                <span className="px-3 py-2">
                                    Page {currentPage} of {totalPages}
                                </span>

                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="border rounded-lg px-3 py-2 disabled:opacity-40"
                                >
                                    <ChevronRight />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20">
                        <Search className="mx-auto mb-3" />
                        <p className="font-semibold">No results found</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CertificateList
