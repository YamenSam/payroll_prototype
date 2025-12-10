import React, { useState } from 'react'
import { useForm } from "react-hook-form";
import CheckBox from '../CheckBox';
import DateInput from '../DateInput';
import TextInput from '../TextInput';

const EmpInfo = () => {

  const [dates, setDates] = useState({
    graduationDate: "",
    gradYears: "",
    gradDays: "",
    employmentDate: "",
    empYears: "",
    empDays: "",
    orgEmpDate: "",
    orgEmpYears: "",
    orgEmpDays: "",
  });

  const [engChecked, setEngChecked] = useState(false);
  const [engAgeChecked, setEngAgeChecked] = useState(false);
  const [insPenChecked, setInsPenChecked] = useState(false);
  const [insSocChecked, setInsSocChecked] = useState(false);
  const [taxChecked, setTaxChecked] = useState(false);
  const [coopChecked, setCoopChecked] = useState(false);
  const [coopBoxChecked, setCoopBoxChecked] = useState(false);
  const [traUniChecked, setTraUniChecked] = useState(false);
  const [solChecked, setSolChecked] = useState(false);
  const [promChecked, setPromChecked] = useState(false);
  const [healthInsChecked, setHealthInsChecked] = useState(false);

  // Function to calculate years and remaining days
  const calculateYearsAndDays = (dateString) => {
    if (!dateString) return { years: "", days: "" };

    const start = new Date(dateString);
    const today = new Date();

    // Completed full years
    let years = today.getFullYear() - start.getFullYear();

    // Calculate days since last anniversary
    const anniversary = new Date(today.getFullYear(), start.getMonth(), start.getDate());
    let days = Math.floor((today - anniversary) / (1000 * 60 * 60 * 24));

    // Adjust if anniversary hasn't occurred yet this year
    if (days < 0) {
      years -= 1;
      const lastAnniversary = new Date(today.getFullYear() - 1, start.getMonth(), start.getDate());
      days = Math.floor((today - lastAnniversary) / (1000 * 60 * 60 * 24));
    }

    return { years, days };
  };

  // Handler for both dates
  const handleDateChange = (field, value) => {
    const { years, days } = calculateYearsAndDays(value);

    setDates((prev) => ({
      ...prev,
      [field]: value,
      [field === "graduationDate" ? "gradYears" : ""]: years,
      [field === "employmentDate" ? "empYears" : ""]: years,
      [field === "orgEmpDate" ? "orgEmpYears" : ""]: years,
      [field === "graduationDate" ? "gradDays" : ""]: days,
      [field === "employmentDate" ? "empDays" : ""]: days,
      [field === "orgEmpDate" ? "orgEmpDays" : ""]: days,

    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="space-y-4" >
        {/* 1st Row */}
        <div className="flex-1 flex gap-4 items-center">

          <DateInput label="تاريخ التوظيف في الدولة" val={dates.employmentDate} onChangeCmd={(e) => handleDateChange("employmentDate", e.target.value)} />

          <TextInput label="سنة" val={dates.empYears} read={true} />
          <TextInput label="يوم" val={dates.empDays} read={true} />

          <DateInput label="تاريخ الشهادة العلمية" val={dates.graduationDate} onChangeCmd={(e) => handleDateChange("graduationDate", e.target.value)} />

          <TextInput label="سنة" val={dates.gradYears} read={true} />
          <TextInput label="يوم" val={dates.gradDays} read={true} />

          <DateInput label="تاريخ المباشرة في المؤسسة" val={dates.orgEmpDate} onChangeCmd={(e) => handleDateChange("orgEmpDate", e.target.value)} />

          <TextInput label="سنة" val={dates.orgEmpYears} read={true} />
          <TextInput label="يوم" val={dates.orgEmpDays} read={true} />

        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>


        {/* 2nd Row */}
        <div className='flex flex-row'>
          <div className='flex-1'>
            <p className="text-sm text-gray-500 font-medium mb-2">اقتطاعات</p>
            <div className="flex-1 grid grid-cols-3  gap-4 items-center pt-2">

              <CheckBox label="نقابة المهندسين" val={engChecked} setVal={() => setEngChecked(!engChecked)} />
              <CheckBox label="إعانة شيخوخة" val={engAgeChecked} setVal={() => setEngAgeChecked(!engAgeChecked)} />
              <CheckBox label="التأمين والمعاش" val={insPenChecked} setVal={() => setInsPenChecked(!insPenChecked)} />
              <CheckBox label="التأمينات الاجتماعية" val={insSocChecked} setVal={() => setInsSocChecked(!insSocChecked)} />
              <CheckBox label="الضريبة" val={taxChecked} setVal={() => setTaxChecked(!taxChecked)} />
              <CheckBox label="تعاون وإسعاف" val={coopChecked} setVal={() => setCoopChecked(!coopChecked)} />
              <CheckBox label="صندوق تعاوني" val={coopBoxChecked} setVal={() => setCoopBoxChecked(!coopBoxChecked)} />
              <CheckBox label="نقابة العمال" val={traUniChecked} setVal={() => setTraUniChecked(!traUniChecked)} />
              <CheckBox label="تكافل" val={solChecked} setVal={() => setSolChecked(!solChecked)} />

            </div>
          </div>
          <div className='flex-1'>
            {(engChecked || engAgeChecked) &&
              <div className='mr-10'>
                <p className="text-sm text-gray-500 font-medium mb-2">بيانات نقابة المهندسين</p>
                <div className="flex gap-4 items-center pt-2">

                  <TextInput label="رقم بطاقة النقابة" />
                  <TextInput label="رقم بطاقة الائتمان" />

                </div>
              </div>
            }

          </div>
        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

        {/* 3rd Row */}
        <p className="text-sm text-gray-500 font-medium">الترفيعات</p>
        <div className="flex-1 flex gap-4 items-center">

            <TextInput label="قدم الراتب المؤهل للترفيع" />
            <TextInput label="أيام مستحقة الترفيع" />
            <TextInput label="بلا أجر مؤثرة في الترفيع" />

            <CheckBox label="يرفع دورياً" val={promChecked} setVal={() => setPromChecked(!promChecked)} flex={"flex-0.5"} />
            
        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

        {/* 4nd Row */}
        <div className='flex flex-row'>
          <div className='flex-1'>
            <p className="text-sm text-gray-500 font-medium mb-2">التأمين الصحي</p>
            <div className="flex-1 grid grid-cols-3  gap-4 items-center pt-2">

              <CheckBox label="يمنح تأمين صحي" val={healthInsChecked} setVal={() => setHealthInsChecked(!healthInsChecked)} />

            </div>
          </div>
          <div className='flex-1'>
            {healthInsChecked  &&
              <div className='mr-10'>
                
                <div className="flex gap-4 items-center pt-2">

                  <TextInput label="مبلغ التأمين الصحي" />

                </div>
              </div>
            }

          </div>
        </div>

        <div className="w-full border-t border-dashed border-gray-300 my-4"></div>

        

      </div>
    </div>
  )
}

export default EmpInfo