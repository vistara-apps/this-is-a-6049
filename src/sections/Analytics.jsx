import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { BarChart3, TrendingUp, Users, Zap, DollarSign, Activity } from "lucide-react"

export function Analytics() {
  // Mock analytics data
  const metrics = [
    { title: "Total Revenue", value: "$24,892", change: "+23.1%", positive: true },
    { title: "Campaign Performance", value: "78.4%", change: "+5.2%", positive: true },
    { title: "Lead Conversion", value: "12.8%", change: "-2.1%", positive: false },
    { title: "Customer Acquisition Cost", value: "$23.45", change: "-12.4%", positive: true }
  ]

  const topCampaigns = [
    { name: "SaaS Product Launch", revenue: "$8,432", conversion: "3.2%", status: "Active" },
    { name: "Black Friday Sale", revenue: "$12,180", conversion: "9.8%", status: "Completed" },
    { name: "Newsletter Signup", revenue: "$1,890", conversion: "15.6%", status: "Active" },
    { name: "Webinar Promotion", revenue: "$2,390", conversion: "6.4%", status: "Paused" }
  ]

  const audienceInsights = [
    { segment: "Tech Entrepreneurs", size: 1247, engagement: "High", conversionRate: "3.8%" },
    { segment: "E-commerce Owners", size: 892, engagement: "Medium", conversionRate: "2.1%" },
    { segment: "Marketing Professionals", size: 634, engagement: "High", conversionRate: "4.2%" },
    { segment: "Small Business Owners", size: 1156, engagement: "Medium", conversionRate: "1.9%" }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Comprehensive insights into your marketing performance and ROI.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="animate-slide-in" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className={`text-xs ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change} from last month
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Monthly revenue growth over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <p className="text-muted-foreground">Revenue chart visualization</p>
                <p className="text-sm text-muted-foreground mt-2">
                  +23.1% growth this month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              Campaign Performance
            </CardTitle>
            <CardDescription>Conversion rates by campaign type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Activity className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-muted-foreground">Performance breakdown chart</p>
                <p className="text-sm text-muted-foreground mt-2">
                  78.4% avg. open rate
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Campaigns */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Campaigns</CardTitle>
          <CardDescription>Your highest converting marketing campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topCampaigns.map((campaign, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <p className="font-medium">{campaign.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className={`text-xs px-2 py-1 rounded ${
                      campaign.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : campaign.status === 'Completed'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {campaign.status}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {campaign.conversion} conversion
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-600">{campaign.revenue}</p>
                  <p className="text-sm text-muted-foreground">revenue</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audience Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Audience Insights
          </CardTitle>
          <CardDescription>Performance breakdown by audience segment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium">Segment</th>
                  <th className="text-left py-3 px-4 font-medium">Size</th>
                  <th className="text-left py-3 px-4 font-medium">Engagement</th>
                  <th className="text-left py-3 px-4 font-medium">Conversion Rate</th>
                </tr>
              </thead>
              <tbody>
                {audienceInsights.map((insight, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-3 px-4">{insight.segment}</td>
                    <td className="py-3 px-4">{insight.size.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        insight.engagement === 'High' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {insight.engagement}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium">{insight.conversionRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* ROI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">4.2x</p>
            <p className="text-sm text-muted-foreground">Average ROI</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">3,929</p>
            <p className="text-sm text-muted-foreground">Total Leads Generated</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">$23.45</p>
            <p className="text-sm text-muted-foreground">Cost per Acquisition</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}