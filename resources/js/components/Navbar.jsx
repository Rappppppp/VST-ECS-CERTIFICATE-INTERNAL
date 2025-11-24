import React from 'react'
import { Building2, Check } from 'lucide-react'

const Navbar = () => {
    return (
        <>
            {/* Header with Logo and Verification Message */}
            <header className="bg-white">
                <div className="flex items-center">
                    {/* Left Section - Logo and Company Name */}
                    <div className="w-1/4 flex items-center justify-center gap-4">
                        <img src="/storage/assets/vst-logo.png" alt="VST ECS" className=" w-64 mb-1" />
                    </div>

                    Right Section - Verification Message
                    <div className="w-3/4 bg-orange-primary text-white">
                        <div className="flex gap-4 items-center">
                            <img src="/storage/assets/verify-badge.png" alt="Verify Badge" className="w-24" />
                            <div>
                                <h2 className="text-xl font-semi-bold leading-tight">Verify and authenticate the veracity of certificate</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation Bar */}
            <div className="bg-navy-primary text-white px-8 py-3">
                <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    <span className="text-lg font-semibold">Business Name Search</span>
                </div>
            </div>
        </>
    )
}

export default Navbar