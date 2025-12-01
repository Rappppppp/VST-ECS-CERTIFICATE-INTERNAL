import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

export default function CompanyAutocomplete({ companies = [], value = "", onChange, error }) {
  const [isOpen, setIsOpen] = useState(false);
  const [filtered, setFiltered] = useState(companies);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const val = value || "";
    setFiltered(
      companies.filter((c) => typeof c === "string" && c.toLowerCase().includes(val.toLowerCase()))
    );
  }, [value, companies]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <label
        htmlFor="company_name"
        className="block text-sm font-medium text-slate-700 mb-2"
      >
        Company Name *
      </label>
      <input
        id="company_name"
        name="company_name"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        placeholder="Select or type a company..."
        className={`w-full px-4 py-2 rounded-lg border ${
          error ? "border-red-500" : "border-slate-300"
        } bg-white text-slate-900`}
      />

      {/* {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          <X className="w-5 h-5" />
        </button>
      )} */}

      {isOpen && filtered.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 max-h-60 overflow-auto bg-white border border-slate-300 rounded-lg shadow-lg">
          {filtered.map((company, index) => (
            <li
              key={index}
              onClick={() => {
                onChange(company);
                setIsOpen(false);
              }}
              className="px-4 py-2 cursor-pointer hover:bg-blue-100"
            >
              {company}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
