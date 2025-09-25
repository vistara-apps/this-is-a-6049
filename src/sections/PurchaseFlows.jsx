import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../components/ui/Dialog"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { ShoppingCart, CreditCard, Smartphone, Globe, Plus, Edit, Check } from "lucide-react"

export function PurchaseFlows() {
  const [purchaseFlows, setPurchaseFlows] = useLocalStorage('purchaseFlows', [
    {
      id: "flow_1",
      name: "Standard Checkout",
      description: "Simple one-page checkout with multiple payment options",
      url: "https://checkout.coinflow.ai/standard",
      conversionRate: 2.8,
      averageOrderValue: 89,
      oneClickBuy: true,
      paymentMethods: ["stripe", "paypal", "apple_pay", "google_pay"],
      features: ["guest_checkout", "saved_cards", "auto_fill"],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "flow_2", 
      name: "Premium Express",
      description: "Ultra-fast checkout optimized for mobile",
      url: "https://checkout.coinflow.ai/express",
      conversionRate: 4.2,
      averageOrderValue: 156,
      oneClickBuy: true,
      paymentMethods: ["stripe", "paypal", "apple_pay", "google_pay", "crypto"],
      features: ["one_click", "biometric_auth", "instant_confirmation"],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ])
  
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: '',
    oneClickBuy: false,
    paymentMethods: [],
    features: []
  })

  const paymentMethodOptions = [
    { id: 'stripe', label: 'Stripe', icon: CreditCard },
    { id: 'paypal', label: 'PayPal', icon: CreditCard },
    { id: 'apple_pay', label: 'Apple Pay', icon: Smartphone },
    { id: 'google_pay', label: 'Google Pay', icon: Smartphone },
    { id: 'crypto', label: 'Cryptocurrency', icon: Globe }
  ]

  const featureOptions = [
    { id: 'guest_checkout', label: 'Guest Checkout' },
    { id: 'saved_cards', label: 'Saved Payment Methods' },
    { id: 'auto_fill', label: 'Auto-fill Information' },
    { id: 'one_click', label: 'One-Click Purchase' },
    { id: 'biometric_auth', label: 'Biometric Authentication' },
    { id: 'instant_confirmation', label: 'Instant Confirmation' }
  ]

  const handleCreateFlow = () => {
    const newFlow = {
      id: `flow_${Date.now()}`,
      name: formData.name,
      description: formData.description,
      url: formData.url || `https://checkout.coinflow.ai/${formData.name.toLowerCase().replace(/\s+/g, '-')}`,
      conversionRate: Math.random() * 3 + 1.5, // Random rate between 1.5-4.5%
      averageOrderValue: Math.floor(Math.random() * 200) + 50, // Random AOV between $50-$250
      oneClickBuy: formData.oneClickBuy,
      paymentMethods: formData.paymentMethods,
      features: formData.features,
      createdAt: new Date().toISOString()
    }

    setPurchaseFlows(prev => [...prev, newFlow])
    setShowCreateDialog(false)
    setFormData({
      name: '',
      description: '',
      url: '',
      oneClickBuy: false,
      paymentMethods: [],
      features: []
    })
  }

  const togglePaymentMethod = (methodId) => {
    setFormData(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.includes(methodId)
        ? prev.paymentMethods.filter(m => m !== methodId)
        : [...prev.paymentMethods, methodId]
    }))
  }

  const toggleFeature = (featureId) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId]
    }))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Purchase Flow Optimization</h1>
          <p className="text-muted-foreground mt-2">
            Streamline your checkout process to reduce friction and increase conversions.
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Flow
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Flows</p>
                <p className="text-2xl font-bold">{purchaseFlows.length}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Conversion</p>
                <p className="text-2xl font-bold">
                  {purchaseFlows.length > 0 
                    ? (purchaseFlows.reduce((sum, f) => sum + f.conversionRate, 0) / purchaseFlows.length).toFixed(1)
                    : '0'
                  }%
                </p>
              </div>
              <CreditCard className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Order Value</p>
                <p className="text-2xl font-bold">
                  ${purchaseFlows.length > 0 
                    ? Math.round(purchaseFlows.reduce((sum, f) => sum + f.averageOrderValue, 0) / purchaseFlows.length)
                    : '0'
                  }
                </p>
              </div>
              <Globe className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">One-Click Enabled</p>
                <p className="text-2xl font-bold">
                  {purchaseFlows.filter(f => f.oneClickBuy).length}
                </p>
              </div>
              <Smartphone className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Purchase Flows Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {purchaseFlows.map((flow) => (
          <Card key={flow.id} className="animate-slide-in">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-xl">{flow.name}</CardTitle>
                  <CardDescription className="mt-2">
                    {flow.description}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">{flow.conversionRate}%</p>
                    <p className="text-sm text-green-700">Conversion Rate</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">${flow.averageOrderValue}</p>
                    <p className="text-sm text-blue-700">Avg. Order Value</p>
                  </div>
                </div>

                {/* Checkout URL */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Checkout URL</p>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-mono break-all">{flow.url}</p>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Payment Methods</p>
                  <div className="flex flex-wrap gap-2">
                    {flow.paymentMethods.map(method => {
                      const option = paymentMethodOptions.find(opt => opt.id === method)
                      const Icon = option?.icon || CreditCard
                      return (
                        <div key={method} className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg">
                          <Icon className="h-4 w-4" />
                          <span className="text-sm">{option?.label || method}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Features</p>
                  <div className="grid grid-cols-2 gap-2">
                    {flow.features.map(feature => {
                      const option = featureOptions.find(opt => opt.id === feature)
                      return (
                        <div key={feature} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500" />
                          <span>{option?.label || feature.replace('_', ' ')}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1">
                    Test Flow
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    View Analytics
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Purchase Flow Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent onClose={() => setShowCreateDialog(false)}>
          <DialogHeader>
            <DialogTitle>Create Purchase Flow</DialogTitle>
            <DialogDescription>
              Design a streamlined checkout process to maximize conversions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto">
            <div>
              <label className="text-sm font-medium">Flow Name</label>
              <Input
                placeholder="e.g., Express Checkout"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Description</label>
              <Input
                placeholder="Brief description of this checkout flow"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Custom URL (optional)</label>
              <Input
                placeholder="https://checkout.yoursite.com/custom"
                value={formData.url}
                onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={formData.oneClickBuy}
                  onChange={(e) => setFormData(prev => ({ ...prev, oneClickBuy: e.target.checked }))}
                />
                Enable One-Click Purchase
              </label>
            </div>

            <div>
              <label className="text-sm font-medium mb-3 block">Payment Methods</label>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethodOptions.map(option => {
                  const Icon = option.icon
                  const isSelected = formData.paymentMethods.includes(option.id)
                  return (
                    <Button
                      key={option.id}
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => togglePaymentMethod(option.id)}
                      className="justify-start"
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {option.label}
                    </Button>
                  )
                })}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-3 block">Features</label>
              <div className="grid grid-cols-1 gap-2">
                {featureOptions.map(option => {
                  const isSelected = formData.features.includes(option.id)
                  return (
                    <label key={option.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFeature(option.id)}
                      />
                      {option.label}
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                className="flex-1"
                onClick={handleCreateFlow}
                disabled={!formData.name || formData.paymentMethods.length === 0}
              >
                Create Purchase Flow
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowCreateDialog(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}