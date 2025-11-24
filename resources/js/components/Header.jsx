import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
    const [open, setOpen] = useState(false)

    return (
        <header className="border-b border-gray-200 bg-white fixed top-0 z-50 w-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Logo */}
                <motion.img
                    src="/storage/assets/vst-logo.png"
                    className="w-32 h-auto"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    alt="VST Logo"
                />

                <nav className="hidden md:flex items-center gap-8">
                    <motion.a
                        href="https://www.vstecs.com.ph/reseller"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
                        whileHover={{ y: -2 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        Become a Reseller
                    </motion.a>
                    <motion.a
                        href="https://www.vstecs.com.ph/contact-us"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
                        whileHover={{ y: -2 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        Contact Us
                    </motion.a>
                </nav>

                {/* <div className="hidden md:block">
                    <motion.button
                        className="px-6 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                    >
                        Get Started
                    </motion.button>
                </div> */}

                {/* Mobile Burger */}
                <button
                    className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden bg-white border-t border-gray-200 shadow-md"
                    >
                        <nav className="flex flex-col p-4 space-y-2">
                            <motion.a
                                className="py-3 px-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors rounded-lg font-medium"
                                onClick={() => setOpen(false)}
                                href="https://www.vstecs.com.ph/reseller"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 4 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                Become a Reseller
                            </motion.a>
                            <motion.a
                                className="py-3 px-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors rounded-lg font-medium"
                                onClick={() => setOpen(false)}
                                href="https://www.vstecs.com.ph/contact-us"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 4 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                Contact Us
                            </motion.a>
                            {/* <motion.button
                                className="w-full mt-2 py-3 px-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            >
                                Get Started
                            </motion.button> */}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header
