import { Save, RotateCcw } from 'lucide-react';
import TextInput from '../TextInput';

const PersonForm = () => {

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4">
        {/* Salary Row */}
        <div className="flex-1 flex gap-4 items-center">

          <TextInput label="الراتب السابق" />
          <TextInput label="الراتب المقطوع" />
          <TextInput label="الراتب التأميني" />


          <div className="flex flex-col text-right flex-1">
            <label className="text-sm text-gray-500 pb-1.5">حسم التأمينات</label>
            <select
              className="px-4 py-1 border-b border-gray-500 focus:outline-none focus:border-blue-600 transition-all duration-200 text-center w-full">
              <option value="">اقتطاع التأمينات عن شهر</option>
            </select>
          </div>
        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

        {/* Situation Row */}
        <div className="flex-1 flex gap-4 items-center">
          
          <TextInput label="الفئة الوظيفية" />
          <TextInput label="المؤهل العلمي" />
          <TextInput label="الوضع الوظيفي" />
          <TextInput label="الهيئة الوظيفية" />
          <TextInput label="الفعالية" />
          <TextInput label="مستوى المسؤولية" />

        </div>

      </div>
    </div>
  );
};

export default PersonForm
