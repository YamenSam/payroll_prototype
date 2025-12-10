import React from 'react'
import TextInput from '../TextInput'

const Deputy = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4">

        {/* 1st Row */}
        <p className="text-sm text-gray-500 font-medium"></p>
        <div className="flex gap-4 items-center w-4/11">

          <TextInput label="اسم المعتمد" />

        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

        {/* 1st Row */}
        <p className="text-sm text-gray-500 font-medium"></p>
        <div className="flex gap-4 items-center w-4/11">

          <TextInput label="قائمة الطباعة" />

        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

      </div>
    </div>
  )
}

export default Deputy