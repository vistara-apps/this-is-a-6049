import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../components/ui/Dialog"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { mockAudiences } from "../data/mockData"
import { Plus, Users, Edit, Trash2, Target } from "lucide-react"

export function Audiences() {
  const [audiences, setAudiences] = useLocalStorage('audiences', mockAudiences)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [editingAudience, setEditingAudience] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    ageRange: '',
    location: '',
    interests: '',
    behavior: ''
  })

  const handleCreateAudience = () => {
    const newAudience = {
      audienceId: `aud_${Date.now()}`,
      userId: "user_1",
      name: formData.name,
      criteria: {
        demographics: { 
          age: formData.ageRange, 
          location: formData.location 
        },
        interests: formData.interests.split(',').map(i => i.trim()),
        behavior: formData.behavior.split(',').map(b => b.trim())
      },
      size: Math.floor(Math.random() * 2000) + 100,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    setAudiences(prev => [...prev, newAudience])
    setShowCreateDialog(false)
    setFormData({ name: '', ageRange: '', location: '', interests: '', behavior: '' })
  }

  const handleEditAudience = (audience) => {
    setEditingAudience(audience)
    setFormData({
      name: audience.name,
      ageRange: audience.criteria.demographics.age,
      location: audience.criteria.demographics.location,
      interests: audience.criteria.interests.join(', '),
      behavior: audience.criteria.behavior.join(', ')
    })
    setShowCreateDialog(true)
  }

  const handleUpdateAudience = () => {
    const updatedAudience = {
      ...editingAudience,
      name: formData.name,
      criteria: {
        demographics: { 
          age: formData.ageRange, 
          location: formData.location 
        },
        interests: formData.interests.split(',').map(i => i.trim()),
        behavior: formData.behavior.split(',').map(b => b.trim())
      },
      updatedAt: new Date().toISOString()
    }

    setAudiences(prev => 
      prev.map(a => a.audienceId === editingAudience.audienceId ? updatedAudience : a)
    )
    setShowCreateDialog(false)
    setEditingAudience(null)
    setFormData({ name: '', ageRange: '', location: '', interests: '', behavior: '' })
  }

  const handleDeleteAudience = (audienceId) => {
    setAudiences(prev => prev.filter(a => a.audienceId !== audienceId))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Audience Targeting</h1>
          <p className="text-muted-foreground mt-2">
            Define and segment your ideal customer base for maximum marketing impact.
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Audience
        </Button>
      </div>

      {/* Audience Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Audiences</p>
                <p className="text-2xl font-bold">{audiences.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Reach</p>
                <p className="text-2xl font-bold">{audiences.reduce((sum, a) => sum + a.size, 0).toLocaleString()}</p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Audience Size</p>
                <p className="text-2xl font-bold">
                  {audiences.length > 0 ? Math.round(audiences.reduce((sum, a) => sum + a.size, 0) / audiences.length).toLocaleString() : 0}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audiences Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {audiences.map((audience) => (
          <Card key={audience.audienceId} className="animate-slide-in">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{audience.name}</CardTitle>
                  <CardDescription>
                    {audience.size.toLocaleString()} potential customers
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleEditAudience(audience)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleDeleteAudience(audience.audienceId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Demographics</p>
                  <p className="text-sm">
                    Age: {audience.criteria.demographics.age} • {audience.criteria.demographics.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Interests</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {audience.criteria.interests.slice(0, 3).map((interest, index) => (
                      <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Behavior</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {audience.criteria.behavior.slice(0, 2).map((behavior, index) => (
                      <span key={index} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                        {behavior}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Audience Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent onClose={() => setShowCreateDialog(false)}>
          <DialogHeader>
            <DialogTitle>
              {editingAudience ? 'Edit Audience' : 'Create New Audience'}
            </DialogTitle>
            <DialogDescription>
              Define your target audience criteria to improve marketing effectiveness.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium">Audience Name</label>
              <Input
                placeholder="e.g., Tech Entrepreneurs"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Age Range</label>
                <Input
                  placeholder="e.g., 25-45"
                  value={formData.ageRange}
                  onChange={(e) => setFormData(prev => ({ ...prev, ageRange: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Location</label>
                <Input
                  placeholder="e.g., US, UK, Canada"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Interests (comma-separated)</label>
              <Input
                placeholder="e.g., technology, startups, SaaS"
                value={formData.interests}
                onChange={(e) => setFormData(prev => ({ ...prev, interests: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Behavior (comma-separated)</label>
              <Input
                placeholder="e.g., high engagement, frequent buyers"
                value={formData.behavior}
                onChange={(e) => setFormData(prev => ({ ...prev, behavior: e.target.value }))}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button 
                className="flex-1"
                onClick={editingAudience ? handleUpdateAudience : handleCreateAudience}
              >
                {editingAudience ? 'Update Audience' : 'Create Audience'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowCreateDialog(false)
                  setEditingAudience(null)
                  setFormData({ name: '', ageRange: '', location: '', interests: '', behavior: '' })
                }}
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