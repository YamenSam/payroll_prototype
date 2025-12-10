import React, { useState } from 'react'
import AddDeductionRow from '../AddDeductionRow';
import { Plus, Minus, Calculator } from "lucide-react";
import AddDeductionDetails from '../AddDeductionDetails';

const DeductionsPaper = () => {

  const [deductionIndex, setdeductionIndex] = useState(null);

  const [rows, setRows] = useState([
    { nameCol: "", amountCol: "", instalCol: "", decNoCol: "", decDateCol: "", cutChk: false, showChk: false }
  ]);

  const addRow = () => {
    setRows([
      ...rows,
      { nameCol: "", amountCol: "", instalCol: "", decNoCol: "", decDateCol: "", cutChk: false, showChk: false }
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

  const handleShowDeductionDetails = (index) => {
    setdeductionIndex(index);
  };

  const [detRows, setDetRows] = useState([
    { nameCol: "" }
  ]);

  const addDetRow = () => {
    setDetRows([
      ...detRows,
      { nameCol: "" }
    ]);
  };

  const deleteLastDetRow = () => {
    if (detRows.length > 1) setDetRows(detRows.slice(0, -1));
  };

  const updateDetRow = (index, field, value) => {
    const updated = [...detRows];
    updated[index][field] = value;
    setDetRows(updated);
  };

  return (
    <div className="rounded-xl shadow-lg border bg-white border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4">

        {/* Table */}
        <div className='flex flex-row'>

          {/* Main Table */}
          <div className="flex-2 flex-col gap-0 items-center">
            {rows.map((row, idx) => (
              <AddDeductionRow
                key={idx}
                row={row}
                index={idx}
                onChange={updateRow}
                showDet={handleShowDeductionDetails}
                labels={idx > 0 ? false : true} />
            ))}

            {/* Buttons */}
            <div className="flex gap-3 mt-10 mx-2 justify-between">
              <div className='flex gap-3'>
                <button
                  onClick={addRow}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50/60 text-emerald-700 border border-emerald-300
                            shadow-sm hover:bg-emerald-100 transition-all duration-150"
                >
                  <Plus className="w-5 h-5" />
                </button>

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

          {/* Details Table */}
          <div className='flex-1 flex-col border-r-2 border-r-gray-300 px-2 gap-0 items-center'>

            {deductionIndex !== null &&
              <p className="text-sm mb-3 text-gray-500 font-medium">تفاصيل الحسمية</p>}

            {deductionIndex !== null &&
              detRows.map((row, idx) => (
                <AddDeductionDetails
                  key={idx}
                  row={row}
                  index={idx}
                  onChange={updateDetRow}
                  labels={idx > 0 ? false : true} />
              ))}

            {/* Details Summary */}
            {deductionIndex !== null &&
              <div className='flex flex-row justify-between mt-4 border-t-2 border-gray-400'>
                <p className="text-sm mb-3 text-green-500 font-medium">الرصيد الحالي</p>
                <p className="text-sm mb-3 text-green-500 font-medium">0</p>
                <p className="text-sm mb-3 text-blue-500 font-medium">المبلغ المترتب</p>
                <p className="text-sm mb-3 text-blue-500 font-medium">0</p>
                <p className="text-sm mb-3 text-red-500 font-medium">المتبقي</p>
                <p className="text-sm mb-3 text-red-500 font-medium">0</p>
              </div>
            }

            {/* Details Buttons */}
            {deductionIndex !== null &&
              <div className="flex gap-3 mt-10 mx-2 justify-between">
                <div className='flex gap-3'>
                  <button
                    onClick={addDetRow}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50/60 text-emerald-700 border border-emerald-300
                              shadow-sm hover:bg-emerald-100 transition-all duration-150"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <button
                    onClick={deleteLastDetRow}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-50/60 text-rose-700
                        border border-rose-300 shadow-sm hover:bg-rose-100 transition-all duration-150"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>

              </div>
            }
          </div>


        </div>


      </div>
    </div>
  )
}

export default DeductionsPaper