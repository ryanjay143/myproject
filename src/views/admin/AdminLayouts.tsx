import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './layouts/Sidebar'
import Footer from './layouts/Footer'
import { Header } from './layouts/HeaderLayout'

function AdminLayouts() {
  // This state now correctly controls the mobile sidebar overlay.
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false)

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <div className="hidden lg:block">
        <AdminSidebar />
      </div>
      {isSidebarOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-40 bg-black/50"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50">
            <AdminSidebar />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        <Header
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default AdminLayouts