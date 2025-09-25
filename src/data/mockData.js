// Mock data for development
export const mockUsers = [
  {
    userId: "user_1",
    email: "demo@coinflow.ai",
    subscriptionPlan: "pro",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockAudiences = [
  {
    audienceId: "aud_1",
    userId: "user_1",
    name: "Tech Entrepreneurs",
    criteria: {
      demographics: { age: "25-45", location: "US, UK, Canada" },
      interests: ["technology", "startups", "SaaS"],
      behavior: ["high engagement", "frequent buyers"]
    },
    size: 1247,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    audienceId: "aud_2",
    userId: "user_1",
    name: "E-commerce Owners",
    criteria: {
      demographics: { age: "30-55", location: "US, EU" },
      interests: ["e-commerce", "marketing", "sales"],
      behavior: ["business owners", "marketing tools users"]
    },
    size: 892,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockCampaigns = [
  {
    campaignId: "camp_1",
    userId: "user_1",
    name: "SaaS Product Launch",
    audienceId: "aud_1",
    automationFlow: [
      { step: 1, type: "email", delay: 0, subject: "Introducing our new SaaS tool" },
      { step: 2, type: "follow_up", delay: 3, subject: "Did you see our launch?" },
      { step: 3, type: "offer", delay: 7, subject: "Special 50% off for early adopters" }
    ],
    purchaseFlowConfig: {
      checkoutUrl: "https://checkout.coinflow.ai/saas-tool",
      oneClickBuy: true,
      paymentMethods: ["stripe", "paypal"]
    },
    upsellStrategy: {
      primaryOffer: "Premium Plan",
      triggerCondition: "after_purchase",
      discount: 25
    },
    status: "active",
    stats: {
      sent: 1247,
      opened: 623,
      clicked: 187,
      converted: 24
    },
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    campaignId: "camp_2",
    userId: "user_1",
    name: "Black Friday E-commerce",
    audienceId: "aud_2",
    automationFlow: [
      { step: 1, type: "email", delay: 0, subject: "Black Friday deals are here!" },
      { step: 2, type: "reminder", delay: 1, subject: "24 hours left!" }
    ],
    purchaseFlowConfig: {
      checkoutUrl: "https://checkout.coinflow.ai/black-friday",
      oneClickBuy: true,
      paymentMethods: ["stripe", "paypal", "apple_pay"]
    },
    upsellStrategy: {
      primaryOffer: "Bundle Deal",
      triggerCondition: "cart_value_over_100",
      discount: 15
    },
    status: "completed",
    stats: {
      sent: 892,
      opened: 534,
      clicked: 267,
      converted: 89
    },
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString()
  }
]

export const mockLeads = [
  {
    leadId: "lead_1",
    campaignId: "camp_1",
    email: "john@techstartup.com",
    status: "converted",
    lastContacted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    leadId: "lead_2",
    campaignId: "camp_1",
    email: "sarah@innovate.co",
    status: "engaged",
    lastContacted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }
]