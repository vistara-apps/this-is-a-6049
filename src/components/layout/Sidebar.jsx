import { useState } from "react"
import { cn } from "../../utils/cn"
import { Button } from "../ui/Button"
import { 
  BarChart3, 
  Users, 
  Zap, 
  ShoppingCart, 
  TrendingUp, 
  Settings, 
  Home,
  Menu,
  X
} from "lucide-react"

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "audiences", label: "Audiences", icon: Users },
  { id: "campaigns", label: "Campaigns", icon: Zap },
  { id: "purchase-flows", label: "Purchase Flows", icon: ShoppingCart },
  { id: "upsells", label: "Upsells", icon: TrendingUp },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings }
]

export function Sidebar({ activeSection, onSectionChange, className }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Overlay for mobile */}
      {!collapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-40 h-full w-64 bg-surface border-r border-border transition-transform duration-300 md:translate-x-0",
        collapsed ? "-translate-x-full" : "translate-x-0",
        className
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">CoinFlow AI</h1>
                <p className="text-xs text-muted-foreground">Smart Marketing</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => {
                    onSectionChange(item.id)
                    setCollapsed(true)
                  }}
                >
                  <Icon className="h-4 w-4 mr-3" />
                  {item.label}
                </Button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground">
              <p>Pro Plan</p>
              <p>14 days left</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}