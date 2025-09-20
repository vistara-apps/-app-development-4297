export const generateMockReport = (searchData) => {
  const { location, businessCategory } = searchData;
  
  return {
    reportId: Date.now().toString(),
    location,
    businessCategory,
    generatedAt: new Date().toISOString(),
    marketScore: Math.floor(Math.random() * 40) + 60, // 60-100
    revenueRange: `$${Math.floor(Math.random() * 300 + 100)}K-$${Math.floor(Math.random() * 500 + 400)}K`,
    riskLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
    marketSize: ['Small', 'Medium', 'Large'][Math.floor(Math.random() * 3)],
    
    demandAnalysis: {
      trends: [
        { month: 'Jan', demand: Math.floor(Math.random() * 20) + 70 },
        { month: 'Feb', demand: Math.floor(Math.random() * 20) + 75 },
        { month: 'Mar', demand: Math.floor(Math.random() * 20) + 80 },
        { month: 'Apr', demand: Math.floor(Math.random() * 20) + 85 },
        { month: 'May', demand: Math.floor(Math.random() * 20) + 90 },
        { month: 'Jun', demand: Math.floor(Math.random() * 20) + 85 },
      ],
      unmetNeeds: [
        { category: 'Online Ordering', demandScore: Math.floor(Math.random() * 30) + 70 },
        { category: 'Delivery Service', demandScore: Math.floor(Math.random() * 30) + 65 },
        { category: 'Mobile Payment', demandScore: Math.floor(Math.random() * 30) + 80 },
        { category: 'Customer Loyalty', demandScore: Math.floor(Math.random() * 30) + 60 },
      ]
    },
    
    competitorGap: {
      saturation: [
        { name: 'Saturated', value: Math.floor(Math.random() * 30) + 20 },
        { name: 'Moderate', value: Math.floor(Math.random() * 30) + 40 },
        { name: 'Low', value: Math.floor(Math.random() * 30) + 30 },
      ],
      opportunities: [
        {
          area: 'Premium Service Tier',
          potential: Math.floor(Math.random() * 30) + 70,
          description: 'High-end customers seeking premium experiences'
        },
        {
          area: 'Digital Integration',
          potential: Math.floor(Math.random() * 25) + 65,
          description: 'Tech-savvy customers wanting seamless digital experiences'
        },
        {
          area: 'Sustainable Options',
          potential: Math.floor(Math.random() * 20) + 60,
          description: 'Environmentally conscious consumer segment'
        }
      ]
    },
    
    marketSize: {
      projections: [
        { scenario: 'Conservative', revenue: Math.floor(Math.random() * 100) + 150 },
        { scenario: 'Realistic', revenue: Math.floor(Math.random() * 150) + 250 },
        { scenario: 'Optimistic', revenue: Math.floor(Math.random() * 200) + 400 },
      ],
      factors: [
        { name: 'Population Growth', impact: Math.floor(Math.random() * 30) + 70 },
        { name: 'Economic Health', impact: Math.floor(Math.random() * 25) + 65 },
        { name: 'Consumer Spending', impact: Math.floor(Math.random() * 35) + 60 },
        { name: 'Digital Adoption', impact: Math.floor(Math.random() * 40) + 55 },
      ]
    },
    
    riskProfile: {
      factors: [
        {
          category: 'Regulatory Risk',
          level: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
          description: 'Local business licensing and regulatory requirements'
        },
        {
          category: 'Economic Risk',
          level: ['Low', 'Medium'][Math.floor(Math.random() * 2)],
          description: 'Local economic stability and growth trends'
        },
        {
          category: 'Competition Risk',
          level: ['Medium', 'High'][Math.floor(Math.random() * 2)],
          description: 'Intensity of existing and potential competition'
        },
        {
          category: 'Market Risk',
          level: ['Low', 'Medium'][Math.floor(Math.random() * 2)],
          description: 'Consumer demand volatility and market trends'
        }
      ],
      mitigations: [
        {
          title: 'Start Small & Scale',
          action: 'Begin with a minimal viable product to test market response'
        },
        {
          title: 'Build Strong Brand',
          action: 'Focus on unique value proposition and customer loyalty'
        },
        {
          title: 'Monitor Competitors',
          action: 'Regular competitive analysis and market positioning'
        },
        {
          title: 'Diversify Revenue',
          action: 'Multiple revenue streams to reduce dependency risk'
        }
      ]
    },
    
    nextSteps: [
      {
        title: 'Conduct Field Research',
        description: 'Visit the location and conduct customer interviews to validate findings'
      },
      {
        title: 'Financial Planning',
        description: 'Develop detailed business plan with financial projections'
      },
      {
        title: 'Test Market Response',
        description: 'Run a pilot program or MVP to gauge customer interest'
      },
      {
        title: 'Secure Funding',
        description: 'Based on validation, seek appropriate funding sources'
      }
    ]
  };
};