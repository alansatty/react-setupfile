import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../../components/Navbar'
import Sidebar from '../../../components/Sidebar'


const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
    const closeSidebar = () => setSidebarOpen(false)
    return (
      <div className="h-screen flex flex-col">
        {/* ✅ Sticky Navbar */}
        <Navbar onMenuClick={toggleSidebar} className="sticky top-0 z-50" />
    
        <div className="flex flex-1 overflow-hidden">
          {/* ✅ Sidebar full height */}
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
    
          {/* ✅ Scroll only inside Outlet section */}
          <section className="flex-1 overflow-y-auto bg-[#F4F7FA] px-10 pb-5 pt-10">
            <Outlet />
          </section>
        </div>
      </div>
    );
    
}

export default AdminLayout