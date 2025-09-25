import { useState } from 'react'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Dashboard } from './sections/Dashboard'
import { Audiences } from './sections/Audiences'
import { Campaigns } from './sections/Campaigns'
import { PurchaseFlows } from './sections/PurchaseFlows'
import { Upsells } from './sections/Upsells'
import { Analytics } from './sections/Analytics'
import { Settings } from './sections/Settings'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'audiences':
        return <Audiences />
      case 'campaigns':
        return <Campaigns />
      case 'purchase-flows':
        return <PurchaseFlows />
      case 'upsells':
        return <Upsells />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard onSectionChange={setActiveSection} />
    }
  }

  return (
    <DashboardLayout 
      activeSection={activeSection} 
      onSectionChange={setActiveSection}
    >
      {renderActiveSection()}
    </DashboardLayout>
  )
}

export default App