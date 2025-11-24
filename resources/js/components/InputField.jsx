const InputField = ({ label, value, onChange, error, disabled,placeholder }) => (
    <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">
            {label}
        </label>

        <input
            required
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full px-5 py-4 rounded-xl border ${
                error ? "border-red-500 bg-red-50" : "border-gray-300 bg-white"
            } shadow-inner text-gray-900 placeholder:text-gray-400
            focus:ring-2 focus:ring-primary focus:border-primary transition ${disabled ? 'cursor-not-allowed' : ''}`}
        />

        {error && (
            <div className="mt-2 text-sm text-red-600 whitespace-pre-line">
                {error}
            </div>
        )}
    </div>
)

export default InputField;  