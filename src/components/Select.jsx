import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const Select = ({ value, onChange, options, placeholder, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        onChange(option);
        setIsOpen(false);
    };

    const selectedLabel = options.find((opt) => opt.value === value)?.label || placeholder;

    return (
        <div className={`relative w-full ${className} ${isOpen ? "z-50" : ""}`} ref={selectRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`
          flex items-center justify-between w-full px-3 py-2 text-sm bg-[#111111]/40 
          border border-[#af9f9f]/30 rounded-lg text-gray-300 
          hover:border-[#af9f9f]/60 hover:bg-[#111111]/60 transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500/20
          ${isOpen ? "border-[#af9f9f]/60 bg-[#111111]/60" : ""}
        `}
            >
                <span className="truncate">{selectedLabel}</span>
                <ChevronDown
                    size={16}
                    className={`ml-2 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-[#1a1a1a] border border-[#af9f9f]/30 rounded-lg shadow-xl max-h-60 overflow-y-auto backdrop-blur-sm">
                    <div className="py-1">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleSelect(option)}
                                className={`
                  w-full px-3 py-2 text-sm text-left transition-colors duration-150
                  ${value === option.value
                                        ? "bg-blue-600/20 text-blue-400"
                                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                                    }
                `}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Select;
