import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Dialog, DialogHeader, DialogTitle, DialogContent } from '../components/Dialog'
import { Plus, Users, Filter, Search, MoreVertical } from 'lucide-react'

const mockAudiences = [
  {
    id: 1,
    name: 'Tech Enthusiasts',
    criteria: 'Age 25-45, Interest in Technology',
    size: 2450,
    engagement: '34.2%',
    lastUpdated: '2 days ago',
  },
  {
    id: 2,
    name: 'Young Professionals',
    criteria: 'Age 22-35, Income $50k+',
    size: 1890,
    engagement: '28.7%',
    lastUpdated: '5 days ago',
  },
  {
    id: 3,
    name: 'E-commerce Shoppers',
    criteria: 'Online shopping behavior',
    size: 3210,
    engagement: '41.5%',
    lastUpdated: '1 day ago',
  },
]

export function Audiences() {
  const [audiences, setAudiences] = useState(mockAudiences)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newAudience, setNewAudience] = useState({
    name: '',
    criteria: '',
    ageRange: '',
    interests: '',
    location: ''
  })

  const handleCreateAudience = () => {
    if (newAudience.name && newAudience.criteria) {
      const audience = {
        id: audiences.length + 1,
        name: newAudience.name,
        criteria: newAudience.criteria,
        size: Math.floor(Math.random() * 5000) + 500,
        engagement: `${(Math.random() * 40 + 10).toFixed(1)}%`,
        lastUpdated: 'Just now',
      }
      setAudiences([...audiences, audience])
      setNewAudience({ name: '', criteria: '', ageRange: '', interests: '', location: '' })
      setShowCreateDialog(false)
    }
  }

  const filteredAudiences = audiences.filter(audience =>
    audience.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    audience.criteria.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Audience Management</h1>
          <p className="text-muted-foreground">
            Define and manage your target audiences for better campaign targeting
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)} className="gradient-primary">
          <Plus className="w-4 h-4 mr-2" />
          Create Audience
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search audiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Audiences Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAudiences.map((audience) => (
          <Card key={audience.id} className="gradient-card">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{audience.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {audience.criteria}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Audience Size</span>
                  <span className="font-medium">{audience.size.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Engagement Rate</span>
                  <span className="font-medium text-green-500">{audience.engagement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Last Updated</span>
                  <span className="text-sm">{audience.lastUpdated}</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" className="flex-1">
                    Create Campaign
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Audience Dialog */}
      <Dialog isOpen={showCreateDialog} onClose={() => setShowCreateDialog(false)}>
        <DialogHeader>
          <DialogTitle>Create New Audience</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Audience Name</label>
              <Input
                placeholder="e.g., Tech Professionals"
                value={newAudience.name}
                onChange={(e) => setNewAudience({ ...newAudience, name: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Criteria Description</label>
              <Input
                placeholder="e.g., Age 25-45, Tech industry professionals"
                value={newAudience.criteria}
                onChange={(e) => setNewAudience({ ...newAudience, criteria: e.target.value })}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Age Range</label>
                <Input
                  placeholder="e.g., 25-45"
                  value={newAudience.ageRange}
                  onChange={(e) => setNewAudience({ ...newAudience, ageRange: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input
                  placeholder="e.g., United States"
                  value={newAudience.location}
                  onChange={(e) => setNewAudience({ ...newAudience, location: e.target.value })}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Interests</label>
              <Input
                placeholder="e.g., Technology, Software, Innovation"
                value={newAudience.interests}
                onChange={(e) => setNewAudience({ ...newAudience, interests: e.target.value })}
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
                onClick={handleCreateAudience}
                className="flex-1 gradient-primary"
              >
                Create Audience
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}