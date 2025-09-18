
import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'

const Mainlayout = () => {
  
  return (
    <div className="min-h-screen bg-background ">
    {/* Navbar */}
    <div className="flex">
      {/* Main Content */}
      <section className="w-full mt-0bg-[#F4F7FA]">
          <Outlet />
        </section>
    </div>
  </div>
  )
}

export default Mainlayout