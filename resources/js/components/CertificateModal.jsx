import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react';

const CertificateModal = ({ open, onClose, result }) => {
     // Disable body scroll when modal is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        // Cleanup in case component unmounts while modal is open
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ duration: 0.25 }}
                        className="max-w-2xl md:max-w-3xl w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-white rounded-t-2xl shadow-xl w-full relative animate-in scale-in-90 py-8">
                            <button
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition"
                                onClick={onClose}
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className='text-center font-bold'>
                                <div className='flex items-center justify-center gap-5 mb-5'>
                                    <img src="/storage/assets/authorized-reseller-1.png" alt="" className='md:w-32 md:h-32 w-16 h-16' />
                                    <img src="/storage/assets/vst-logo.png" alt="" className='w-48 md:w-72' />
                                    <div className="w-px h-24 bg-gray-300 hidden md:block" />
                                    <div className='flex flex-col text-left text-sm font-normal hidden md:block'>
                                        <p>Great Products.</p>
                                        <p>Great People.</p>
                                        <p>Great Solutions.</p>
                                        <br />
                                        <p>Your Link to Technology.</p>
                                    </div>
                                </div>

                                <h3 className='md:text-xl'>This is to Certify that</h3>
                                <h1 className='uppercase text-2xl md:text-4xl bg-blue text-white p-2'>{result?.data?.company}</h1>

                                <div className='space-y-2 px-4'>
                                    <p className='text-md md:text-lg mt-4'>is an Authorized Dealer of VST ECS Phils., Inc. for the following product/s</p>
                                    <h2 className='text-2xl md:text-3xl'>{result?.data?.brand?.name}</h2>
                                    <p className='text-md md:text-lg '>Valid from: {result?.data?.date_issued} to {result?.data?.date_expiry}</p>
                                </div>
                            </div>
                        </div>
                        {
                            result?.data?.is_expired === true && (
                                <div className={`bg-red-500 text-white w-full text-center  p-1`}>This certificate has expired</div>
                            )
                        }
                        <div className='bg-orange text-white w-full text-center p-1 rounded-b-2xl'>
                            <a href='https://www.vstecs.com.ph' target='_blank' className='text-sm'>www.vstecs.com.ph</a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default CertificateModal;