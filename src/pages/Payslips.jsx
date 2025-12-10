import React from 'react'
import PayslipGenInfo from '../components/person/PayslipGenInfo'
import Payslip from '../components/Payslip'

const Payslips = () => {
  return (
    <div className="flex flex-1 bg-gray-50" dir="rtl">

      <div className="w-full bg-gray-50 py-8">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <PayslipGenInfo />

          <Payslip />
        </div>


      </div>
    </div>
  )
}

export default Payslips