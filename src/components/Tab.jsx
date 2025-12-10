import React from 'react'

const Tab = ({ label, clickCmd, activeTab, tabName}) => {
    return (
        <button
            onClick={clickCmd}
            className={`px-4 py-2 font-medium transition-colors duration-300 ${activeTab === tabName
                ? 'bg-white border-t border-l border-r border-gray-200 text-blue-700'
                : 'text-gray-700 hover:text-blue-600'
                }`}>
            {label}
        </button>
    )
}

export default Tab