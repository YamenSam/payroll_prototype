import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import Person from './components/person/Person.jsx'
import SideSection from './components/SideSection.jsx'
import Payslips from './pages/Payslips.jsx'

const App = () => {
  return (
    <>
      <Navbar />
      <div className='flex' dir="rtl">
        <SideSection />

        <main className='flex flex-1 w-full'>
          <Routes className="flex flex-1 p-4">

            <Route index element={<Home />} />
            <Route path="payslips" element={<Payslips />} />
            <Route path="person" element={<Person />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </main>
      </div>

    </>
  )
}

export default App

