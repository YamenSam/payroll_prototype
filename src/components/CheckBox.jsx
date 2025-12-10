import React from 'react'

const CheckBox = ({label, val, setVal, flex = "flex-3"}) => {
    return (
        <div className={`flex flex-row text-right justify-between ${flex}`}>
            <label className="text-sm text-gray-500 pb-1.5">{label}</label>
            <input
                type="checkbox"
                checked={val}
                onChange={setVal}
                className="w-5 h-5 mx-2"
            />
        </div>
    )
}

export default CheckBox