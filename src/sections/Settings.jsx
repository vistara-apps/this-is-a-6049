import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Alert, AlertDescription } from "../components/ui/Alert"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { Settings as SettingsIcon, User, CreditCard, Bell, Shield, Trash2, CheckCircle2 } from "lucide-react"

export function Settings() {
  const [userSettings, setUserSettings] = useLocalStorage('userSettings', {
    name: 'Demo User',
    email: 'demo@coinflow.ai',
    company: 'CoinFlow AI',
    notifications: {
      email: true,
      push: true,
      weekly_reports: true,
      campaign_alerts: true
    },
    subscription: {
      plan: 'Pro',
      billing_cycle: 'monthly',
      next_billing: '2024-02-15'
    }
  })

  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: userSettings.name,
    email: userSettings.email,
    company: userSettings.company
  })

  const handleSaveProfile = () => {
    setUserSettings(prev => ({
      ...prev,
      ...formData
    }))
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleNotificationToggle = (key) => {
    setUserSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }))
  }

  const subscriptionPlans = [
    {
      name: 'Free',
      price: 0,
      features: ['Basic audience targeting', '1 active campaign', 'Standard support'],
      current: false
    },
    {
      name: 'Pro',
      price: 29,
      features: ['Advanced targeting', '10 active campaigns', 'Priority support', 'Analytics'],
      current: true
    },
    {
      name: 'Business', 
      price: 79,
      features: ['Unlimited campaigns', 'Custom integrations', 'Dedicated support', 'White-label'],
      current: false
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account preferences and subscription.
        </p>
      </div>

      {/* Success Alert */}
      {showSuccess && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            Settings saved successfully!
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile Information
              </CardTitle>
              <CardDescription>
                Update your personal and company information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Company</label>
                <Input
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                />
              </div>

              <Button onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notifications
              </CardTitle>
              <CardDescription>
                Choose what notifications you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium">Email Notifications</span>
                  <input
                    type="checkbox"
                    checked={userSettings.notifications.email}
                    onChange={() => handleNotificationToggle('email')}
                    className="w-4 h-4"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium">Push Notifications</span>
                  <input
                    type="checkbox"
                    checked={userSettings.notifications.push}
                    onChange={() => handleNotificationToggle('push')}
                    className="w-4 h-4"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium">Weekly Reports</span>
                  <input
                    type="checkbox"
                    checked={userSettings.notifications.weekly_reports}
                    onChange={() => handleNotificationToggle('weekly_reports')}
                    className="w-4 h-4"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium">Campaign Alerts</span>
                  <input
                    type="checkbox"
                    checked={userSettings.notifications.campaign_alerts}
                    onChange={() => handleNotificationToggle('campaign_alerts')}
                    className="w-4 h-4"
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security
              </CardTitle>
              <CardDescription>
                Manage your account security and privacy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline">
                Change Password
              </Button>
              <Button variant="outline">
                Enable Two-Factor Authentication
              </Button>
              <Button variant="outline">
                Download Account Data
              </Button>
              <Button variant="destructive" className="mt-4">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Subscription & Billing */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Current Plan
              </CardTitle>
              <CardDescription>
                You're on the {userSettings.subscription.plan} plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-blue-50">
                  <h3 className="font-semibold text-blue-900">{userSettings.subscription.plan} Plan</h3>
                  <p className="text-blue-700">$29/month</p>
                  <p className="text-sm text-blue-600 mt-2">
                    Next billing: {userSettings.subscription.next_billing}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    Manage Billing
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Usage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Plans */}
          <Card>
            <CardHeader>
              <CardTitle>Available Plans</CardTitle>
              <CardDescription>
                Upgrade or downgrade your subscription
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subscriptionPlans.map((plan, index) => (
                  <div 
                    key={index} 
                    className={`p-4 border rounded-lg ${
                      plan.current ? 'border-blue-200 bg-blue-50' : 'border-border'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{plan.name}</h4>
                      <span className="text-lg font-bold">
                        ${plan.price}{plan.price > 0 && '/mo'}
                      </span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 mb-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                    {plan.current ? (
                      <div className="text-sm text-blue-600 font-medium">Current Plan</div>
                    ) : (
                      <Button variant="outline" size="sm" className="w-full">
                        {plan.price > 29 ? 'Upgrade' : 'Downgrade'}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card>
            <CardHeader>
              <CardTitle>Support</CardTitle>
              <CardDescription>
                Get help when you need it
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  Contact Support
                </Button>
                <Button variant="outline" className="w-full">
                  Help Center
                </Button>
                <Button variant="outline" className="w-full">
                  Feature Requests
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}