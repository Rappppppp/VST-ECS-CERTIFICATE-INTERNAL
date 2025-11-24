const RightImages = () => {
    return (
        <div className="grid grid-cols-2 gap-5 auto-rows-max">
            {/* IMAGE 1 */}
            <div className="aspect-square rounded-xl overflow-hidden shadow-md bg-gradient-to-br from-blue-200/40 to-blue-50 
                transform rotate-[-2deg] -translate-y-1 transition-all duration-300 hover:rotate-0 hover:translate-y-0">
                <img 
                    src="/storage/assets/partner-with-us.png"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* IMAGE 2 */}
            <div className="aspect-square rounded-xl overflow-hidden shadow-md bg-gradient-to-br from-primary/30 to-white 
                transform rotate-[3deg] translate-x-1 transition-all duration-300 hover:rotate-0 hover:translate-x-0">
                <img 
                    src="/storage/assets/verify-02.png"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* IMAGE 3 */}
            <div className="aspect-square rounded-xl overflow-hidden shadow-md bg-gradient-to-br from-indigo-200/40 to-white 
                transform rotate-[-4deg] translate-y-1 transition-all duration-300 hover:rotate-0 hover:translate-y-0">
                <img 
                    src="/storage/assets/verify-03.jpg"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* IMAGE 4 */}
            <div className="aspect-square rounded-xl overflow-hidden shadow-md bg-gradient-to-br from-blue-300/40 to-white 
                transform rotate-[2deg] -translate-x-1 transition-all duration-300 hover:rotate-0 hover:translate-x-0">
                <img 
                    src="/storage/assets/verify-04.jpg"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    )
}

export default RightImages
