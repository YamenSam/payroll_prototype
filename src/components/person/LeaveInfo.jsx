import React, { useState } from 'react'
import TextInput from '../TextInput'
import DateInput from '../DateInput'

const LeaveInfo = () => {

  const [dates, setDates] = useState({
    noSalStart: "",
    noSalEnd: "",
    noSalDays: "",
    noSalDaysThisMonth: ""
  });

  // Calculate total days
  const calculateTotalDays = (start, end) => {
    if (!start || !end) return { total: "", thisMonth: "" };

    const startDate = new Date(start);
    const endDate = new Date(end);

    // TOTAL DAYS
    const diffMs = endDate - startDate;
    const total = Math.max(Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1, 0);

    // CURRENT MONTH DAYS
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const rangeStart = startDate > monthStart ? startDate : monthStart;
    const rangeEnd = endDate < monthEnd ? endDate : monthEnd;

    let thisMonth = 0;
    if (rangeEnd >= rangeStart) {
      const diffMsCur = rangeEnd - rangeStart;
      thisMonth = Math.floor(diffMsCur / (1000 * 60 * 60 * 24)) + 1;
    }

    return { total, thisMonth };
  };

  const handleNoSalDateChange = (field, value) => {
    setDates((prev) => {
      const updated = { ...prev, [field]: value };

      const { total, thisMonth } = calculateTotalDays(
        updated.noSalStart,
        updated.noSalEnd
      );

      updated.noSalDays = total;
      updated.noSalDaysThisMonth = thisMonth;

      return updated;
    });
  };


  return (
    <div className="flex flex-1 bg-white rounded-xl shadow-lg border border-gray-100 p-6" style={{ marginBottom: '5px' }}>
      <div className="flex-1 space-y-4">
        {/* 1st Row */}
        <p className="text-sm text-gray-500 font-medium">إجازة بلا أجر</p>
        <div className="flex gap-4 items-center">

          <DateInput label="تاريخ البداية" val={dates.noSalStart} onChangeCmd={(e) => handleNoSalDateChange("noSalStart", e.target.value)} />
          <DateInput label="تاريخ النهاية" val={dates.noSalEnd} onChangeCmd={(e) => handleNoSalDateChange("noSalEnd", e.target.value)} />

          <TextInput label="عدد الأيام" val={dates.noSalDays} read={true} />
          <TextInput label="عدد الأيام هذا الشهر" val={dates.noSalDaysThisMonth} read={true} />

        </div>

        <div className="border-t border-dashed border-gray-300 my-4"></div>

        {/* 2nd Row */}
        <p className="text-sm text-gray-500 font-medium">إجازة صحية</p>
        <div className="flex flex-1 gap-4 items-center w-fit">

          <TextInput label="عدد أيام الإجازة الصحية هذا الشهر" />

        </div>

        <div className="border-t border-dashed border-gray-300 my-4"></div>

      </div>
    </div>
  )
}

export default LeaveInfo