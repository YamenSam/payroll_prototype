import React, {useState} from 'react'
import { Plus, Minus, Calculator } from "lucide-react";
import AddChangesRow from '../AddChangesRow';

const ChangesPaper = () => {
  const [rows, setRows] = useState([
    { fileCol: "", valCol: "", addCol: "", reasonCol: "", stDateCol: "", enDateCol: "", decCol: "", decDateCol: "", execChk: false }
  ]);

  const addRow = () => {
    setRows([
      ...rows,
      { fileCol: "", valCol: "", addCol: "", reasonCol: "", stDateCol: "", enDateCol: "", decCol: "", decDateCol: "", execChk: false }
    ]);
  };

  const deleteLastRow = () => {
    if (rows.length > 1) setRows(rows.slice(0, -1));
  };

  const updateRow = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4">


        {/* Table */}
        <div className="flex-1 flex-col gap-0 items-center">
          {rows.map((row, idx) => (
            <AddChangesRow
              key={idx}
              row={row}
              index={idx}
              onChange={updateRow}
              labels={idx > 0 ? false : true} />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-10 justify-between">
          {/* Add Row */}
          <div className='flex gap-3'>
            <button
              onClick={addRow}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50/60 text-emerald-700 border border-emerald-300
                        shadow-sm hover:bg-emerald-100 transition-all duration-150"
            >
              <Plus className="w-5 h-5" />
            </button>

            {/* Delete Last Row */}
            <button
              onClick={deleteLastRow}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-50/60 text-rose-700
                        border border-rose-300 shadow-sm hover:bg-rose-100 transition-all duration-150"
            >
              <Minus className="w-5 h-5" />
            </button>
          </div>
          <div>
            <button
              onClick=""
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-50/60 text-blue-700
                        border border-blue-300 shadow-sm hover:bg-blue-100  transition-all duration-150"
            >
              <Calculator className="w-5 h-5" />
              <span>حساب الكل</span>
            </button>
          </div>
        </div>


      </div>
    </div>
  )
}

export default ChangesPaper