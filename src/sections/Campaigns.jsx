import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Textarea } from "../components/ui/Input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../components/ui/Dialog"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { mockCampaigns, mockAudiences } from "../data/mockData"
import { Plus, Zap, Play, Pause, BarChart3, Mail, Clock, Target } from "lucide-react"

export function Campaigns() {
  const [campaigns, setCampaigns] = useLocalStorage('campaigns', mockCampaigns)
  const [audiences] = useLocalStorage('audiences', mockAudiences)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    audienceId: '',
    emailSubject: '',
    emailContent: '',
    followUpDelay: 3,
    followUpSubject: '',
    offerDelay: 7,
    offerSubject: ''
  })

  const handleCreateCampaign = () => {
    const selectedAudience = audiences.find(a => a.audienceId === formData.audienceId)
    
    const newCampaign = {
      campaignId: `camp_${Date.now()}`,
      userId: "user_1",
      name: formData.name,
      audienceId: formData.audienceId,
      automationFlow: [
        {
          step: 1,
          type: "email",
          delay: 0,
          subject: formData.emailSubject,
          content: formData.emailContent
        },
        {
          step: 2,
          type: "follow_up",
          delay: parseInt(formData.followUpDelay),
          subject: formData.followUpSubject
        },
        {
          step: 3,
          type: "offer",
          delay: parseInt(formData.offerDelay),
          subject: formData.offerSubject
        }
      ],
      purchaseFlowConfig: {
        checkoutUrl: `https://checkout.coinflow.ai/${formData.name.toLowerCase().replace(/\s+/g, '-')}`,
        oneClickBuy: true,
        paymentMethods: ["stripe", "paypal"]
      },
      upsellStrategy: {
        primaryOffer: "Premium Upgrade",
        triggerCondition: "after_purchase",
        discount: 20
      },
      status: "draft",
      stats: {
        sent: 0,
        opened: 0,
        clicked: 0,
        converted: 0
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    setCampaigns(prev => [...prev, newCampaign])
    setShowCreateDialog(false)
    setFormData({
      name: '',
      audienceId: '',
      emailSubject: '',
      emailContent: '',
      followUpDelay: 3,
      followUpSubject: '',
      offerDelay: 7,
      offerSubject: ''
    })
  }

  const toggleCampaignStatus = (campaignId) => {
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.campaignId === campaignId 
          ? { 
              ...campaign, 
              status: campaign.status === 'active' ? 'paused' : 'active',
              updatedAt: new Date().toISOString()
            }
          : campaign
      )
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700'
      case 'paused': return 'bg-yellow-100 text-yellow-700'
      case 'completed': return 'bg-blue-100 text-blue-700'
      case 'draft': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Campaign Automation</h1>
          <p className="text-muted-foreground mt-2">
            Automate your outreach sequences and nurture leads efficiently.
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Campaigns</p>
                <p className="text-2xl font-bold">{campaigns.length}</p>
              </div>
              <Zap className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">
                  {campaigns.filter(c => c.status === 'active').length}
                </p>
              </div>
              <Play className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Sent</p>
                <p className="text-2xl font-bold">
                  {campaigns.reduce((sum, c) => sum + c.stats.sent, 0).toLocaleString()}
                </p>
              </div>
              <Mail className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Conversion</p>
                <p className="text-2xl font-bold">
                  {campaigns.length > 0 
                    ? ((campaigns.reduce((sum, c) => sum + (c.stats.sent > 0 ? (c.stats.converted / c.stats.sent) * 100 : 0), 0) / campaigns.length).toFixed(1) + '%')
                    : '0%'
                  }
                </p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns List */}
      <div className="space-y-4">
        {campaigns.map((campaign) => {
          const audience = audiences.find(a => a.audienceId === campaign.audienceId)
          const conversionRate = campaign.stats.sent > 0 ? ((campaign.stats.converted / campaign.stats.sent) * 100).toFixed(1) : '0'
          
          return (
            <Card key={campaign.campaignId} className="animate-slide-in">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl">{campaign.name}</CardTitle>
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </div>
                    <CardDescription className="mt-2">
                      Targeting: {audience?.name || 'Unknown Audience'} • {audience?.size.toLocaleString() || 0} people
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant={campaign.status === 'active' ? 'destructive' : 'default'}
                      size="sm"
                      onClick={() => toggleCampaignStatus(campaign.campaignId)}
                    >
                      {campaign.status === 'active' ? (
                        <>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          {campaign.status === 'draft' ? 'Launch' : 'Resume'}
                        </>
                      )}
                    </Button>
                    <Button variant="outline" size="sm">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Performance Stats */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Performance</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Sent</span>
                        <span className="text-sm font-medium">{campaign.stats.sent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Opened</span>
                        <span className="text-sm font-medium">{campaign.stats.opened.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Clicked</span>
                        <span className="text-sm font-medium">{campaign.stats.clicked.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Converted</span>
                        <span className="text-sm font-medium text-green-600">{campaign.stats.converted}</span>
                      </div>
                    </div>
                  </div>

                  {/* Automation Flow */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Automation Steps</p>
                    <div className="space-y-2">
                      {campaign.automationFlow.map((step, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium">{step.step}</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-muted-foreground capitalize">{step.type}</p>
                            <p className="text-xs truncate">{step.subject}</p>
                          </div>
                          {step.delay > 0 && (
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Clock className="h-3 w-3 mr-1" />
                              {step.delay}d
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Purchase Flow */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Purchase Flow</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-xs">One-Click Buy</span>
                        <span className="text-xs font-medium">
                          {campaign.purchaseFlowConfig.oneClickBuy ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs">Payment Methods</span>
                        <span className="text-xs font-medium">
                          {campaign.purchaseFlowConfig.paymentMethods.length}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Conversion Rate: {conversionRate}%
                      </div>
                    </div>
                  </div>

                  {/* Upsell Strategy */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Upsell Strategy</p>
                    <div className="space-y-2">
                      <div className="text-xs">
                        <span className="text-muted-foreground">Offer: </span>
                        <span className="font-medium">{campaign.upsellStrategy.primaryOffer}</span>
                      </div>
                      <div className="text-xs">
                        <span className="text-muted-foreground">Discount: </span>
                        <span className="font-medium">{campaign.upsellStrategy.discount}%</span>
                      </div>
                      <div className="text-xs">
                        <span className="text-muted-foreground">Trigger: </span>
                        <span className="font-medium capitalize">
                          {campaign.upsellStrategy.triggerCondition.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Create Campaign Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent onClose={() => setShowCreateDialog(false)}>
          <DialogHeader>
            <DialogTitle>Create New Campaign</DialogTitle>
            <DialogDescription>
              Set up an automated marketing campaign with email sequences and follow-ups.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto">
            <div>
              <label className="text-sm font-medium">Campaign Name</label>
              <Input
                placeholder="e.g., Product Launch Campaign"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Target Audience</label>
              <select
                className="w-full p-2 border border-border rounded-md bg-surface"
                value={formData.audienceId}
                onChange={(e) => setFormData(prev => ({ ...prev, audienceId: e.target.value }))}
              >
                <option value="">Select an audience</option>
                {audiences.map(audience => (
                  <option key={audience.audienceId} value={audience.audienceId}>
                    {audience.name} ({audience.size.toLocaleString()} people)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4 border-t pt-4">
              <h4 className="font-medium">Email Sequence</h4>
              
              <div>
                <label className="text-sm font-medium">Initial Email Subject</label>
                <Input
                  placeholder="e.g., Introducing our new product"
                  value={formData.emailSubject}
                  onChange={(e) => setFormData(prev => ({ ...prev, emailSubject: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Email Content</label>
                <Textarea
                  placeholder="Write your email content here..."
                  value={formData.emailContent}
                  onChange={(e) => setFormData(prev => ({ ...prev, emailContent: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Follow-up Delay (days)</label>
                  <Input
                    type="number"
                    value={formData.followUpDelay}
                    onChange={(e) => setFormData(prev => ({ ...prev, followUpDelay: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Offer Delay (days)</label>
                  <Input
                    type="number"
                    value={formData.offerDelay}
                    onChange={(e) => setFormData(prev => ({ ...prev, offerDelay: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Follow-up Subject</label>
                <Input
                  placeholder="e.g., Did you see our announcement?"
                  value={formData.followUpSubject}
                  onChange={(e) => setFormData(prev => ({ ...prev, followUpSubject: e.target.value }))}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Offer Email Subject</label>
                <Input
                  placeholder="e.g., Special 50% discount just for you"
                  value={formData.offerSubject}
                  onChange={(e) => setFormData(prev => ({ ...prev, offerSubject: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                className="flex-1"
                onClick={handleCreateCampaign}
                disabled={!formData.name || !formData.audienceId || !formData.emailSubject}
              >
                Create Campaign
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