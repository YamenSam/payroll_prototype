import React, { useState } from 'react'
import AddAdditionPayslipRow from './AddAdditionPayslipRow';
import AddDeductionPayslipRow from './AddDeductionPayslipRow';
import TextInput from '../components/TextInput'
import CheckBox from './CheckBox';

const Payslip = () => {

  const [addRows, setAddRows] = useState([
    { descCol: "", amountCol: "", excCol: "", totAmountCol: "", showChk: false, stopChk: false, stopDateCol: "", stopAllChk: false }
  ]);

  const [dedRows, setDedRows] = useState([
    { nameCol: "", creditCol: "", amountCol: "", showChk: false, calcCol: "" }
  ]);

  const updateRow = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  return (
    <div className="rounded-xl shadow-lg border bg-white border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4 border p-1 border-gray-400">

        {/* Employee Info */}
        <div className='flex flex-row gap-4'>
          <div className='flex-2'>
            <p>قسيمة الراتب</p>
            <div className='flex flex-row gap-4 p-2'>
              <TextInput label="بدء شهر" />
              <TextInput label="نهاية شهر" />
              <TextInput label="سنة" />
              <TextInput label="شهر" />
              <CheckBox label="قابلة للطباعة" flex='flex-1' />

            </div>

            <div className='flex flex-row gap-4 p-2'>
              <TextInput label="الرقم الذاتي" />
              <TextInput label="الاسم الثلاثي" />
              <TextInput label="الجنسية" />
              <TextInput label="أيام بلا أجر" />
            </div>

            <div className='flex flex-row gap-4 p-2'>
              <TextInput label="الفئة" />
              <TextInput label="الوضع الوظيفي" />
              <TextInput label="القسم" />
              <TextInput label="أيام صحية" />
            </div>

            <div className='flex flex-row gap-4 p-2'>
              <TextInput label="أجر مقطوع" />
              <TextInput label="أجر تأميني" />
              <TextInput label="قائمة الطباعة" />
            </div>
          </div>
          <div className='flex-1'>

          </div>
        </div>

        {/* Tables */}
        <p>الاستحقاقات والتعويضات</p>
        <div className='flex flex-row'>
          
          {/* Main Table */}
          <div className="flex-1 flex-col gap-0 items-center border border-gray-400 p-2">
            {addRows.map((row, idx) => (
              <AddAdditionPayslipRow
                key={idx}
                row={row}
                index={idx}
                onChange={updateRow}
                labels={idx === 0} />
            ))}
          </div>
          <div className="flex-1 flex-col gap-0 items-center border border-gray-400 p-2">
            {dedRows.map((row, idx) => (
              <AddDeductionPayslipRow
                key={idx}
                row={row}
                index={idx}
                onChange={updateRow}
                labels={idx > 0 ? false : true} />
            ))}
          </div>

        </div>

        {/* Detailed Info */}
        <div className='flex flex-col gap-4 border border-gray-400 p-2'>
          <div className='flex flex-row gap-4 p-2'>
            <TextInput label="ضريبة الدخل" />
            <TextInput label="تأمين ومعاش" />
            <TextInput label="تأمينات اجتماعية" />
            <TextInput label="نقابة المهندسين" />
            <TextInput label="تعاون وإسعاف" />
            <TextInput label="صندوق تعاوني" />
            <TextInput label="إعانة الشيخوخة والوفاة" />
            
          </div>
          <div className='flex flex-row gap-4 p-2 w-fit'>
            
            <TextInput label="مساعدة اجتماعية" />
            <TextInput label="نقابة عمال" />
            <TextInput label="تكافل اجتماعي" />
            <TextInput label="مبلغ التأمين الصحي" />
          </div>

          <div className='flex flex-row gap-4 p-2 mb-4'>
            
            <TextInput label="مجموع المقطوع" />
            <TextInput label="مجموع الاستقطاعات" />
            <TextInput label="مجمموع حسميات مختلفة" />
            <TextInput label="المبلغ المستحق لاحقاً" />
            <TextInput label="الصافي" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payslip