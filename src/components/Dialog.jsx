import React from 'react'
import { X } from 'lucide-react'

export function Dialog({ isOpen, onClose, children }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card rounded-lg border border-border p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-accent"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ children }) {
  return <div className="pb-4 pr-8">{children}</div>
}

export function DialogTitle({ children }) {
  return <h2 className="text-lg font-semibold">{children}</h2>
}

export function DialogContent({ children }) {
  return <div>{children}</div>
}