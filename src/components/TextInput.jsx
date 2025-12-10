import React from 'react'

const TextInput = ({ label, val, read = false, disabled = false }) => {
    return (
        <div className="flex flex-col text-right flex-1 w-full">
            <label className="text-sm text-gray-500">{label}</label>
            <input
                type="text"
                value={val}
                disabled={disabled}
                readOnly={read}
                className="px-3 py-1 border-b border-gray-500 focus:outline-none focus:border-blue-600 transition-all duration-200 text-center w-full"
            />
        </div>
    )
}

export default TextInput