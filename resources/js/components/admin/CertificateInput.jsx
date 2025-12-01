export default function CertificateInput({ label, name, type = "text", placeholder, rows, store }) {
  const value = store.formData[name];
  const error = store.formErrors[name];

  // console.log(error)

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-2">
        {label} *
      </label>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={(e) => store.setFormData(name, e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${error ? "border-red-500" : "border-slate-300"} bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all`}
          placeholder={placeholder}
          rows={rows || 3}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={(e) => store.setFormData(name, e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${error ? "border-red-500" : "border-slate-300"} bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all`}
          placeholder={placeholder}
        />
      )}
      {error && <p className="text-red-500 mt-1 text-sm">{error}</p>}
    </div>
  );
}
