import React from 'react'

const DateInput = ({ label, val="", onChangeCmd={} }) => {
    return (
        <div className="flex flex-col text-right flex-3 w-full">
            <label className="text-sm text-gray-500 pb-1.5">{label}</label>
            <input
                type="date"
                value={val}
                onChange={onChangeCmd}
                className="px-4 py-1 border-b border-gray-500 focus:outline-none focus:border-blue-600 transition-all duration-200 text-center"
            />
        </div>
    )
}

export default DateInput