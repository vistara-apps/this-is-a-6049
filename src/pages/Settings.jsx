import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { User, Bell, CreditCard, Shield, Zap, Mail } from 'lucide-react'

export function Settings() {
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex@company.com',
    company: 'TechStart Inc.',
    phone: '+1 (555) 123-4567'
  })

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    marketing: true
  })

  const [integrations, setIntegrations] = useState({
    mailchimp: true,
    shopify: false,
    stripe: true,
    slack: false
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <CardTitle>Profile Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Company</label>
                <Input
                  value={profile.company}
                  onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
              <Button className="w-full">Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              <CardTitle>Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', description: 'Campaign updates and reports' },
                { key: 'push', label: 'Push Notifications', description: 'Real-time alerts' },
                { key: 'sms', label: 'SMS Notifications', description: 'Critical updates only' },
                { key: 'marketing', label: 'Marketing Updates', description: 'Tips and best practices' },
              ].map(({ key, label, description }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={notifications[key]}
                      onChange={(e) => setNotifications({ ...notifications, [key]: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subscription */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              <CardTitle>Subscription</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">Pro Plan</h4>
                  <span className="text-green-500 font-medium">Active</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Advanced features with unlimited campaigns
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">$29/month</span>
                  <Button variant="outline" size="sm">Manage</Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Campaigns sent this month</span>
                  <span className="text-sm font-medium">12 / Unlimited</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Audience size</span>
                  <span className="text-sm font-medium">8,429 / Unlimited</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Next billing date</span>
                  <span className="text-sm font-medium">Dec 15, 2023</span>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                <Zap className="w-4 h-4 mr-2" />
                Upgrade Plan
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Integrations */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <CardTitle>Integrations</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { key: 'mailchimp', name: 'Mailchimp', description: 'Email marketing platform' },
                { key: 'shopify', name: 'Shopify', description: 'E-commerce platform' },
                { key: 'stripe', name: 'Stripe', description: 'Payment processing' },
                { key: 'slack', name: 'Slack', description: 'Team communication' },
              ].map(({ key, name, description }) => (
                <div key={key} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium">{name}</p>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                  </div>
                  <Button
                    variant={integrations[key] ? 'destructive' : 'default'}
                    size="sm"
                    onClick={() => setIntegrations({ ...integrations, [key]: !integrations[key] })}
                  >
                    {integrations[key] ? 'Disconnect' : 'Connect'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <CardTitle>Security</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Change Password</h4>
              <div className="space-y-3">
                <Input type="password" placeholder="Current password" />
                <Input type="password" placeholder="New password" />
                <Input type="password" placeholder="Confirm new password" />
                <Button>Update Password</Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Two-Factor Authentication</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Add an extra layer of security to your account
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm">Status: Disabled</span>
                <Button variant="outline" size="sm">Enable 2FA</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}