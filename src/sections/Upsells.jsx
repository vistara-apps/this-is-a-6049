import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Textarea } from "../components/ui/Input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../components/ui/Dialog"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { TrendingUp, Plus, Edit, DollarSign, Target, Zap, ShoppingBag } from "lucide-react"

export function Upsells() {
  const [upsells, setUpsells] = useLocalStorage('upsells', [
    {
      id: "upsell_1",
      name: "Premium Upgrade",
      description: "Upgrade to premium features with advanced analytics and priority support",
      triggerCondition: "after_purchase",
      originalPrice: 49,
      upsellPrice: 79,
      discount: 20,
      acceptanceRate: 18.5,
      additionalRevenue: 2840,
      products: ["Analytics Pro", "Priority Support", "Custom Integrations"],
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "upsell_2",
      name: "Bundle Deal",
      description: "Complete marketing toolkit with templates and automation",
      triggerCondition: "cart_value_over_100",
      originalPrice: 129,
      upsellPrice: 199,
      discount: 25,
      acceptanceRate: 12.3,
      additionalRevenue: 1960,
      products: ["Email Templates", "Automation Tools", "Landing Pages", "Analytics"],
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "upsell_3",
      name: "Extended Support",
      description: "1-year premium support with dedicated account manager",
      triggerCondition: "high_value_customer",
      originalPrice: 299,
      upsellPrice: 399,
      discount: 15,
      acceptanceRate: 8.7,
      additionalRevenue: 1240,
      products: ["Dedicated Account Manager", "24/7 Support", "Custom Training"],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
  ])
  
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    triggerCondition: 'after_purchase',
    originalPrice: '',
    upsellPrice: '',
    discount: '',
    products: ''
  })

  const triggerOptions = [
    { value: 'after_purchase', label: 'After Purchase' },
    { value: 'cart_value_over_50', label: 'Cart Value Over $50' },
    { value: 'cart_value_over_100', label: 'Cart Value Over $100' },
    { value: 'cart_value_over_200', label: 'Cart Value Over $200' },
    { value: 'high_value_customer', label: 'High Value Customer' },
    { value: 'returning_customer', label: 'Returning Customer' },
    { value: 'first_time_buyer', label: 'First Time Buyer' }
  ]

  const handleCreateUpsell = () => {
    const newUpsell = {
      id: `upsell_${Date.now()}`,
      name: formData.name,
      description: formData.description,
      triggerCondition: formData.triggerCondition,
      originalPrice: parseInt(formData.originalPrice),
      upsellPrice: parseInt(formData.upsellPrice),
      discount: parseInt(formData.discount),
      acceptanceRate: Math.random() * 20 + 5, // Random rate between 5-25%
      additionalRevenue: Math.floor(Math.random() * 5000) + 500, // Random revenue between $500-$5500
      products: formData.products.split(',').map(p => p.trim()).filter(p => p),
      createdAt: new Date().toISOString()
    }

    setUpsells(prev => [...prev, newUpsell])
    setShowCreateDialog(false)
    setFormData({
      name: '',
      description: '',
      triggerCondition: 'after_purchase',
      originalPrice: '',
      upsellPrice: '',
      discount: '',
      products: ''
    })
  }

  const calculateSavings = (originalPrice, upsellPrice, discount) => {
    const discountedPrice = upsellPrice * (1 - discount / 100)
    return originalPrice - discountedPrice
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Smart Upsell & Cross-sell</h1>
          <p className="text-muted-foreground mt-2">
            Maximize revenue by suggesting relevant additional products at the right time.
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Upsell
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Upsells</p>
                <p className="text-2xl font-bold">{upsells.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Acceptance</p>
                <p className="text-2xl font-bold">
                  {upsells.length > 0 
                    ? (upsells.reduce((sum, u) => sum + u.acceptanceRate, 0) / upsells.length).toFixed(1)
                    : '0'
                  }%
                </p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Additional Revenue</p>
                <p className="text-2xl font-bold">
                  ${upsells.reduce((sum, u) => sum + u.additionalRevenue, 0).toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Order Lift</p>
                <p className="text-2xl font-bold">
                  {upsells.length > 0 
                    ? Math.round((upsells.reduce((sum, u) => sum + u.upsellPrice, 0) / upsells.length) - (upsells.reduce((sum, u) => sum + u.originalPrice, 0) / upsells.length))
                    : '0'
                  }%
                </p>
              </div>
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upsells Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {upsells.map((upsell) => {
          const savings = calculateSavings(upsell.originalPrice, upsell.upsellPrice, upsell.discount)
          const triggerLabel = triggerOptions.find(opt => opt.value === upsell.triggerCondition)?.label
          
          return (
            <Card key={upsell.id} className="animate-slide-in">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{upsell.name}</CardTitle>
                    <CardDescription className="mt-2">
                      {upsell.description}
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
                      <p className="text-2xl font-bold text-green-600">{upsell.acceptanceRate}%</p>
                      <p className="text-sm text-green-700">Acceptance Rate</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">${upsell.additionalRevenue.toLocaleString()}</p>
                      <p className="text-sm text-blue-700">Additional Revenue</p>
                    </div>
                  </div>

                  {/* Pricing Information */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Pricing Strategy</p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Original</p>
                        <p className="text-lg font-semibold">${upsell.originalPrice}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Upsell</p>
                        <p className="text-lg font-semibold text-blue-600">${upsell.upsellPrice}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Discount</p>
                        <p className="text-lg font-semibold text-green-600">{upsell.discount}%</p>
                      </div>
                    </div>
                    {savings > 0 && (
                      <p className="text-center text-sm text-green-600">
                        Customer saves ${savings.toFixed(2)} with this offer
                      </p>
                    )}
                  </div>

                  {/* Trigger Condition */}
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Trigger Condition</p>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm font-medium text-purple-700">{triggerLabel}</p>
                    </div>
                  </div>

                  {/* Included Products */}
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-3">Included Products/Services</p>
                    <div className="space-y-2">
                      {upsell.products.map((product, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">{product}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2 pt-4 border-t">
                    <Button variant="outline" size="sm" className="flex-1">
                      Test Offer
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      View Analytics
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Create Upsell Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent onClose={() => setShowCreateDialog(false)}>
          <DialogHeader>
            <DialogTitle>Create Upsell Offer</DialogTitle>
            <DialogDescription>
              Design an intelligent upsell to increase average order value.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto">
            <div>
              <label className="text-sm font-medium">Offer Name</label>
              <Input
                placeholder="e.g., Premium Upgrade"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                placeholder="Describe what makes this offer compelling..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Trigger Condition</label>
              <select
                className="w-full p-2 border border-border rounded-md bg-surface"
                value={formData.triggerCondition}
                onChange={(e) => setFormData(prev => ({ ...prev, triggerCondition: e.target.value }))}
              >
                {triggerOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium">Original Price ($)</label>
                <Input
                  type="number"
                  placeholder="49"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Upsell Price ($)</label>
                <Input
                  type="number"
                  placeholder="79"
                  value={formData.upsellPrice}
                  onChange={(e) => setFormData(prev => ({ ...prev, upsellPrice: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Discount (%)</label>
                <Input
                  type="number"
                  placeholder="20"
                  value={formData.discount}
                  onChange={(e) => setFormData(prev => ({ ...prev, discount: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Included Products (comma-separated)</label>
              <Textarea
                placeholder="Analytics Pro, Priority Support, Custom Integrations"
                value={formData.products}
                onChange={(e) => setFormData(prev => ({ ...prev, products: e.target.value }))}
                rows={2}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                className="flex-1"
                onClick={handleCreateUpsell}
                disabled={!formData.name || !formData.originalPrice || !formData.upsellPrice}
              >
                Create Upsell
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