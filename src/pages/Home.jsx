import { useEffect, useState } from "react";
import PersonForm from "../components/person/PersonForm";;
import GenInfo from "../components/person/GenInfo";
import EmpInfo from "../components/person/EmpInfo";
import LeaveInfo from "../components/person/LeaveInfo";
import Tab from "../components/Tab"
import Deputy from "../components/person/Deputy";
import AdditionsPaper from "../components/person/AdditionsPaper";
import DeductionsPaper from "../components/person/DeductionsPaper";
import ChangesPaper from "../components/person/ChangesPaper";


const Home = () => {
  const [activeTab, setActiveTab] = useState('info');
  const [activePaper, setActivePaper] = useState('additions');


  return (

    <div className="flex-1 bg-gray-50" dir="rtl">
      {/* Side Section */}
      {/* <aside className="w-1/5 sticky top-17 h-[calc(100vh-5rem)] rounded-2xl bg-blue-50 border border-blue-200 p-1">
        <div className="w-full mt-8 px-2">
          <SideSection />
        </div>
      </aside> */}

      <div className="flex-1 bg-gray-50 py-8">
        <div className="flex-6 mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

          {/* General Info */}

          <GenInfo />

          {/* Monthly Card */}
          <div className="flex-col w-fit">
            <p className="font-medium text-xl text-gray-700">معلومات البطاقة الشهرية</p>
            <h1 className="flex-1 mt-3 border rounded-3xl border-gray-600"></h1>
          </div>

          {/* Tabs */}
          <div className="justify-start border-b border-gray-200 mb-1">

            <Tab label="المعلومات الرئيسية" clickCmd={() => setActiveTab('info')} activeTab={activeTab} tabName="info" />
            <Tab label="المعلومات الوظيفية" clickCmd={() => setActiveTab('Emp')} activeTab={activeTab} tabName="Emp" />
            <Tab label="الإجازات غير الإدارية" clickCmd={() => setActiveTab('Leave')} activeTab={activeTab} tabName="Leave" />
            <Tab label="المعتمد" clickCmd={() => setActiveTab('Deputy')} activeTab={activeTab} tabName="Deputy" />

          </div>

          {/* Tab content */}
          <div className="flex-1">
            {activeTab === 'info' && (<PersonForm />)}
            {activeTab === 'Emp' && (<EmpInfo />)}
            {activeTab === 'Leave' && (<LeaveInfo />)}
            {activeTab === 'Deputy' && (<Deputy />)}
          </div>


          {/* Bottom Section */}
          <div className="flex-col w-fit">
            <p className="font-medium text-xl text-gray-700">تفاصيل الراتب</p>
            <h1 className="flex-1 mt-3 border rounded-3xl border-gray-600"></h1>
          </div>

          {/* Papers */}
          <div className="flex-1 justify-start border-b border-gray-200 mb-1">

            <Tab label="التعويضات والمنح" clickCmd={() => setActivePaper('additions')} activeTab={activePaper} tabName="additions" />
            <Tab label="الحسميات" clickCmd={() => setActivePaper('deductions')} activeTab={activePaper} tabName="deductions" />
            <Tab label="التبديلات" clickCmd={() => setActivePaper('changes')} activeTab={activePaper} tabName="changes" />

          </div>

          {/* Paper content */}
          <div className="flex-1">
            {activePaper === 'additions' && (<AdditionsPaper />)}
            {activePaper === 'deductions' && (<DeductionsPaper />)}
            {activePaper === 'changes' && (<ChangesPaper />)}
          </div>

        </div>
      </div>

    </div>
  )
}

export default Home