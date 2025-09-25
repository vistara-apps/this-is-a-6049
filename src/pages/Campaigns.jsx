import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { Input, Textarea } from '../components/Input'
import { Dialog, DialogHeader, DialogTitle, DialogContent } from '../components/Dialog'
import { Plus, Play, Pause, BarChart3, Settings, Mail, MessageSquare } from 'lucide-react'

const mockCampaigns = [
  {
    id: 1,
    name: 'Black Friday Sale',
    status: 'Active',
    audience: 'Tech Enthusiasts',
    type: 'Email + SMS',
    sent: 2450,
    opened: 892,
    clicked: 234,
    revenue: '$12,450',
    createdAt: '2023-11-01',
  },
  {
    id: 2,
    name: 'Holiday Promo',
    status: 'Active',
    audience: 'Young Professionals',
    type: 'Email',
    sent: 1890,
    opened: 567,
    clicked: 123,
    revenue: '$8,920',
    createdAt: '2023-11-15',
  },
  {
    id: 3,
    name: 'New Product Launch',
    status: 'Paused',
    audience: 'E-commerce Shoppers',
    type: 'Email + Social',
    sent: 3210,
    opened: 1205,
    clicked: 298,
    revenue: '$5,670',
    createdAt: '2023-10-20',
  },
]

export function Campaigns() {
  const [campaigns, setCampaigns] = useState(mockCampaigns)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    audience: '',
    type: 'email',
    subject: '',
    message: '',
    upsellOffer: '',
    schedule: 'immediate'
  })

  const handleCreateCampaign = () => {
    if (newCampaign.name && newCampaign.audience) {
      const campaign = {
        id: campaigns.length + 1,
        name: newCampaign.name,
        status: 'Active',
        audience: newCampaign.audience,
        type: newCampaign.type === 'email' ? 'Email' : 'Email + SMS',
        sent: 0,
        opened: 0,
        clicked: 0,
        revenue: '$0',
        createdAt: new Date().toISOString().split('T')[0],
      }
      setCampaigns([...campaigns, campaign])
      setNewCampaign({
        name: '',
        audience: '',
        type: 'email',
        subject: '',
        message: '',
        upsellOffer: '',
        schedule: 'immediate'
      })
      setShowCreateDialog(false)
    }
  }

  const toggleCampaignStatus = (id) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === id 
        ? { ...campaign, status: campaign.status === 'Active' ? 'Paused' : 'Active' }
        : campaign
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Campaign Management</h1>
          <p className="text-muted-foreground">
            Create and manage your marketing campaigns with automation
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)} className="gradient-primary">
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="gradient-card">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-bold">
                  {campaigns.filter(c => c.status === 'Active').length}
                </p>
              </div>
              <Play className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gradient-card">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sent</p>
                <p className="text-2xl font-bold">
                  {campaigns.reduce((sum, c) => sum + c.sent, 0).toLocaleString()}
                </p>
              </div>
              <Mail className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gradient-card">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Click Rate</p>
                <p className="text-2xl font-bold">
                  {((campaigns.reduce((sum, c) => sum + c.clicked, 0) / 
                     campaigns.reduce((sum, c) => sum + c.sent, 0)) * 100).toFixed(1)}%
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="gradient-card">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">
                  ${campaigns.reduce((sum, c) => sum + parseInt(c.revenue.replace(/[$,]/g, '')), 0).toLocaleString()}
                </p>
              </div>
              <div className="text-green-500 text-2xl font-bold">$</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaign List */}
      <Card>
        <CardHeader>
          <CardTitle>All Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="p-4 bg-muted rounded-lg">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${
                      campaign.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <h3 className="font-semibold">{campaign.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {campaign.audience} • {campaign.type}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Sent</p>
                      <p className="font-medium">{campaign.sent.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Opened</p>
                      <p className="font-medium">{campaign.opened.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Clicked</p>
                      <p className="font-medium">{campaign.clicked.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Revenue</p>
                      <p className="font-medium text-green-500">{campaign.revenue}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleCampaignStatus(campaign.id)}
                    >
                      {campaign.status === 'Active' ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Campaign Dialog */}
      <Dialog isOpen={showCreateDialog} onClose={() => setShowCreateDialog(false)}>
        <DialogHeader>
          <DialogTitle>Create New Campaign</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Name</label>
              <Input
                placeholder="e.g., Holiday Sale Campaign"
                value={newCampaign.name}
                onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Target Audience</label>
              <select
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={newCampaign.audience}
                onChange={(e) => setNewCampaign({ ...newCampaign, audience: e.target.value })}
              >
                <option value="">Select audience</option>
                <option value="Tech Enthusiasts">Tech Enthusiasts</option>
                <option value="Young Professionals">Young Professionals</option>
                <option value="E-commerce Shoppers">E-commerce Shoppers</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Type</label>
              <select
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={newCampaign.type}
                onChange={(e) => setNewCampaign({ ...newCampaign, type: e.target.value })}
              >
                <option value="email">Email Only</option>
                <option value="email-sms">Email + SMS</option>
                <option value="social">Email + Social</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Subject Line</label>
              <Input
                placeholder="Compelling subject that drives opens"
                value={newCampaign.subject}
                onChange={(e) => setNewCampaign({ ...newCampaign, subject: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Message Content</label>
              <Textarea
                placeholder="Your marketing message..."
                value={newCampaign.message}
                onChange={(e) => setNewCampaign({ ...newCampaign, message: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Upsell Offer (Optional)</label>
              <Input
                placeholder="e.g., Buy 2 get 1 free, 20% off next purchase"
                value={newCampaign.upsellOffer}
                onChange={(e) => setNewCampaign({ ...newCampaign, upsellOffer: e.target.value })}
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => setShowCreateDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateCampaign}
                className="flex-1 gradient-primary"
              >
                Create Campaign
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}