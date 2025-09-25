import React from 'react'
import { 
  BarChart3, 
  Users, 
  Megaphone, 
  TrendingUp, 
  Settings,
  X
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', id: 'dashboard', icon: BarChart3 },
  { name: 'Audiences', id: 'audiences', icon: Users },
  { name: 'Campaigns', id: 'campaigns', icon: Megaphone },
  { name: 'Analytics', id: 'analytics', icon: TrendingUp },
  { name: 'Settings', id: 'settings', icon: Settings },
]

export function Sidebar({ currentPage, onPageChange, isOpen, onToggle }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}
      
      <div className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h1 className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
            CoinFlow AI
          </h1>
          <button
            onClick={onToggle}
            className="md:hidden p-2 rounded-lg hover:bg-accent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id)
                  onToggle()
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left
                  transition-colors duration-200
                  ${isActive 
                    ? 'bg-accent text-accent-foreground font-medium' 
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </button>
            )
          })}
        </nav>
      </div>
    </>
  )
}