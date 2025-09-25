import { Sidebar } from "./Sidebar"

export function DashboardLayout({ activeSection, onSectionChange, children }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={onSectionChange} 
      />
      <main className="md:ml-64 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}