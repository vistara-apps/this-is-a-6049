import React from 'react'
import { Menu, Bell, User } from 'lucide-react'

export function Header({ onMenuClick }) {
  return (
    <header className="bg-card border-b border-border p-4 md:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg hover:bg-accent"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="hidden md:block">
            <h2 className="text-lg font-semibold">Marketing Dashboard</h2>
            <p className="text-sm text-muted-foreground">
              Boost your sales with smart automation
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg hover:bg-accent relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
          </button>
          
          <button className="p-2 rounded-lg hover:bg-accent">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}