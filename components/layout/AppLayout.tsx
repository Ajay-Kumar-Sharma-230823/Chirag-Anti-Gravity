'use client'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-root bg-grid">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <main className="page-scroll">
          {children}
        </main>
      </div>
    </div>
  )
}
