import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { BarChart3, Users, Zap, TrendingUp, DollarSign, Activity } from "lucide-react"

export function Dashboard({ onSectionChange }) {
  const stats = [
    {
      title: "Total Revenue",
      value: "$12,584",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Active Campaigns",
      value: "8",
      change: "+2",
      icon: Zap,
      color: "text-blue-600"
    },
    {
      title: "Total Audiences",
      value: "24",
      change: "+4",
      icon: Users,
      color: "text-purple-600"
    },
    {
      title: "Conversion Rate",
      value: "3.2%",
      change: "+0.8%",
      icon: TrendingUp,
      color: "text-orange-600"
    }
  ]

  const recentCampaigns = [
    { name: "SaaS Product Launch", status: "Active", conversion: "1.9%", revenue: "$3,240" },
    { name: "Black Friday Sale", status: "Completed", conversion: "9.8%", revenue: "$8,120" },
    { name: "Newsletter Signup", status: "Active", conversion: "12.3%", revenue: "$890" }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome back! Here's your marketing performance overview.
          </p>
        </div>
        <Button onClick={() => onSectionChange('campaigns')}>
          <Zap className="h-4 w-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="animate-slide-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className={`text-xs ${stat.color}`}>{stat.change} from last month</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Performance Overview
            </CardTitle>
            <CardDescription>Revenue and conversion trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Chart visualization would go here</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Integration with charting library needed
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Campaigns */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
            <CardDescription>Your latest marketing campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCampaigns.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{campaign.name}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className={`text-xs px-2 py-1 rounded ${
                        campaign.status === 'Active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {campaign.status}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {campaign.conversion} conversion
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{campaign.revenue}</p>
                    <p className="text-sm text-muted-foreground">revenue</p>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => onSectionChange('campaigns')}
            >
              View All Campaigns
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Get started with these common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" onClick={() => onSectionChange('audiences')}>
              <Users className="h-4 w-4 mr-2" />
              Create Audience
            </Button>
            <Button variant="outline" onClick={() => onSectionChange('campaigns')}>
              <Zap className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
            <Button variant="outline" onClick={() => onSectionChange('purchase-flows')}>
              <DollarSign className="h-4 w-4 mr-2" />
              Setup Checkout
            </Button>
            <Button variant="outline" onClick={() => onSectionChange('upsells')}>
              <TrendingUp className="h-4 w-4 mr-2" />
              Create Upsell
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}