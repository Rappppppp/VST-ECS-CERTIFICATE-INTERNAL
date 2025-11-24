import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { Search, Loader2 } from 'lucide-react'
import { motion } from 'motion/react'

import InputField from '../components/InputField'
import CertificateModal from '../components/CertificateModal'
import ApiErrorMessage from '../components/ApiErrorMessage'

import { useVerifyCertificate } from '../hooks/api/useVerifyCertificate'
import { useSubmissionGuard } from '../hooks/useSubmissionGuard'
import useVerifyForm from '../hooks/zod/useVerifyForm'
import Header from '../components/Header'
import RightImages from '../components/RightImages'

const LandingPage = () => {
    const [modalOpen, setModalOpen] = useState(false);

    const { verifyCertificate, loading, result, error: apiError, setError: setApiError } = useVerifyCertificate();

    const { form, setForm, errors, setErrors, handleField } = useVerifyForm();

    const { errors: submissionErrors, tooManyRequests, handleSubmit } = useSubmissionGuard(verifyCertificate, setModalOpen);

    // Check params
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const company = queryParams.get('company');
    const control_no = queryParams.get('control_no');

    useEffect(() => {
        const redirectVerify = async (form) => {
            await handleSubmit(form);
        }

        if (control_no && company) {
            const newForm = { company, control_no };
            setForm(newForm);
            redirectVerify(newForm);
        }
    }, [])

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-indigo-50">
            {/* HEADER */}
            <Header />

            {/* HERO / SEARCH */}
            <section className="flex-1 py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* LEFT */}
                        <div>
                            <div className='space-y-6 pb-6'>
                                <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 pt-7">
                                    Verify <span className='text-blue'>VST ECS</span> Reseller Certificate{' '}
                                    <span className="text-orange">Authenticity</span>
                                </h1>
                                <p className="text-lg text-gray-600">
                                    A fast and reliable tool for verifying the authenticity of <a href="https://vstecs.com.ph/" className='text-orange font-semibold'>VST ECS Phils., Inc.</a> reseller certificates.
                                </p>
                            </div>

                            <form onSubmit={async (e) => {
                                e.preventDefault();
                                await handleSubmit(form);
                            }} className="space-y-6 pb-6">
                                <div className='space-y-6'>
                                    {/* BUSINESS NAME */}
                                    <InputField
                                        label="Company Name"
                                        value={form.company}
                                        onChange={(e) => {
                                            handleField("company", e.target.value);

                                            // Clear Zod error
                                            setErrors(prev => ({
                                                ...prev,
                                                company: undefined,
                                            }));

                                            // Clear API error
                                            setApiError(prev => ({
                                                ...prev,
                                                company: undefined,
                                            }));
                                        }}
                                        error={errors.company || submissionErrors?.company || apiError?.company?.[0]}
                                        placeholder="Enter company name"
                                        disabled={tooManyRequests > 0}
                                    />

                                    {/* CONTROL NUMBER */}
                                    <InputField
                                        label="Control Number"
                                        value={form.control_no}
                                        onChange={(e) => {
                                            handleField("control_no", e.target.value);

                                            // Clear Zod error
                                            setErrors(prev => ({
                                                ...prev,
                                                control_no: undefined,
                                            }));

                                            // Clear API error
                                            setApiError(prev => ({
                                                ...prev,
                                                control_no: undefined,
                                            }));
                                        }}
                                        error={errors.control_no || submissionErrors?.control_no || apiError?.control_no?.[0]}
                                        placeholder="Enter control number"
                                        disabled={tooManyRequests > 0}
                                    />

                                    <ApiErrorMessage message={errors?.form?.general || submissionErrors?.form?.general || apiError?.message} />

                                    {/* BUTTON */}
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`w-full md:w-auto px-10 py-4 rounded-xl font-semibold text-white  shadow-lg flex items-center gap-2 justify-center ${tooManyRequests > 0 ? 'cursor-not-allowed bg-orange-400' : 'bg-orange'}`}
                                        disabled={tooManyRequests > 0 || loading}
                                    >
                                        {loading ? (
                                            <>
                                                Verifying...
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            </>
                                        ) : tooManyRequests > 0 ? (
                                            <>Wait {tooManyRequests}s</>
                                        ) : (
                                            <>
                                                Verify Certificate
                                                <Search className="w-5 h-5" />
                                            </>
                                        )}
                                    </motion.button>
                                </div>

                            </form>
                        </div>

                        {/* RIGHT IMAGES */}
                        <div className='hidden md:block'>
                            <RightImages />
                        </div>
                    </div>
                </div>
            </section>

            <CertificateModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                result={result}
            />
        </div>
    )
}

export default LandingPage
