import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card'
import { Button } from '../components/Button'
import { TrendingUp, TrendingDown, DollarSign, Users, Mail, MousePointer } from 'lucide-react'

const timeRanges = [
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' },
  { id: '90d', label: 'Last 90 days' },
  { id: '1y', label: 'Last year' },
]

const performanceData = {
  '7d': {
    revenue: { value: '$8,432', change: '+12.5%', trend: 'up' },
    conversions: { value: '234', change: '+8.2%', trend: 'up' },
    emailsSent: { value: '1,250', change: '+15.3%', trend: 'up' },
    clickRate: { value: '24.8%', change: '-2.1%', trend: 'down' },
  },
  '30d': {
    revenue: { value: '$32,450', change: '+18.7%', trend: 'up' },
    conversions: { value: '892', change: '+14.2%', trend: 'up' },
    emailsSent: { value: '5,640', change: '+22.1%', trend: 'up' },
    clickRate: { value: '26.3%', change: '+3.4%', trend: 'up' },
  },
  '90d': {
    revenue: { value: '$94,230', change: '+24.1%', trend: 'up' },
    conversions: { value: '2,340', change: '+19.8%', trend: 'up' },
    emailsSent: { value: '18,920', change: '+28.5%', trend: 'up' },
    clickRate: { value: '25.7%', change: '+1.2%', trend: 'up' },
  },
  '1y': {
    revenue: { value: '$387,650', change: '+31.4%', trend: 'up' },
    conversions: { value: '9,120', change: '+26.7%', trend: 'up' },
    emailsSent: { value: '76,430', change: '+35.2%', trend: 'up' },
    clickRate: { value: '27.1%', change: '+4.8%', trend: 'up' },
  },
}

const topCampaigns = [
  { name: 'Black Friday Sale', revenue: '$12,450', conversions: 342, roi: '450%' },
  { name: 'Holiday Promo', revenue: '$8,920', conversions: 234, roi: '380%' },
  { name: 'New Product Launch', revenue: '$5,670', conversions: 156, roi: '290%' },
  { name: 'Customer Retention', revenue: '$3,210', conversions: 89, roi: '220%' },
]

const audienceInsights = [
  { segment: 'Tech Enthusiasts', revenue: '$18,450', growth: '+28%' },
  { segment: 'Young Professionals', revenue: '$14,230', growth: '+22%' },
  { segment: 'E-commerce Shoppers', revenue: '$12,890', growth: '+19%' },
  { segment: 'Small Business Owners', revenue: '$8,670', growth: '+15%' },
]

export function Analytics() {
  const [selectedRange, setSelectedRange] = useState('30d')
  const currentData = performanceData[selectedRange]

  const metrics = [
    {
      title: 'Total Revenue',
      value: currentData.revenue.value,
      change: currentData.revenue.change,
      trend: currentData.revenue.trend,
      icon: DollarSign,
    },
    {
      title: 'Conversions',
      value: currentData.conversions.value,
      change: currentData.conversions.change,
      trend: currentData.conversions.trend,
      icon: TrendingUp,
    },
    {
      title: 'Emails Sent',
      value: currentData.emailsSent.value,
      change: currentData.emailsSent.change,
      trend: currentData.emailsSent.trend,
      icon: Mail,
    },
    {
      title: 'Click Rate',
      value: currentData.clickRate.value,
      change: currentData.clickRate.change,
      trend: currentData.clickRate.trend,
      icon: MousePointer,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground">
            Track your marketing performance and ROI
          </p>
        </div>
        
        <div className="flex gap-2">
          {timeRanges.map((range) => (
            <Button
              key={range.id}
              variant={selectedRange === range.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedRange(range.id)}
            >
              {range.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Card key={metric.title} className="gradient-card">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </div>
                  <div className="p-2 bg-accent rounded-lg">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {metric.change}
                  </span>
                  <span className="text-sm text-muted-foreground">vs previous period</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">Revenue trend chart would be displayed here</p>
              <p className="text-sm text-muted-foreground mt-1">
                Showing data for {timeRanges.find(r => r.id === selectedRange)?.label.toLowerCase()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Campaigns */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCampaigns.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{campaign.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {campaign.conversions} conversions
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-500">{campaign.revenue}</p>
                    <p className="text-sm text-muted-foreground">ROI: {campaign.roi}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Audience Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Audience Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {audienceInsights.map((audience, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium">{audience.segment}</p>
                      <p className="text-sm text-green-500">{audience.growth} growth</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{audience.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Funnel */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { stage: 'Emails Sent', count: 5640, percentage: 100 },
              { stage: 'Emails Opened', count: 2256, percentage: 40 },
              { stage: 'Links Clicked', count: 1128, percentage: 20 },
              { stage: 'Landing Page Views', count: 902, percentage: 16 },
              { stage: 'Conversions', count: 452, percentage: 8 },
            ].map((stage, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">{stage.stage}</div>
                <div className="flex-1 bg-muted rounded-full h-4 relative">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full"
                    style={{ width: `${stage.percentage}%` }}
                  />
                </div>
                <div className="w-20 text-right">
                  <div className="font-medium">{stage.count.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">{stage.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}