import React from 'react';
import { ArrowLeft, Download, Share2, TrendingUp, AlertTriangle, DollarSign, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Card from './ui/Card';
import Button from './ui/Button';

const ReportViewer = ({ report, user, onNewSearch }) => {
  const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Button variant="outlined" onClick={onNewSearch} className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{report.businessCategory}</h2>
            <p className="text-gray-600">{report.location} • Generated {new Date(report.generatedAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outlined" className="flex items-center space-x-2">
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <Button variant="outlined" className="flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download PDF</span>
          </Button>
        </div>
      </div>

      {/* Executive Summary */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Executive Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-900">Market Score</span>
            </div>
            <p className="text-2xl font-bold text-green-600">{report.marketScore}/100</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-900">Revenue Potential</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">{report.revenueRange}</p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-900">Risk Level</span>
            </div>
            <p className="text-2xl font-bold text-orange-600">{report.riskLevel}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="h-5 w-5 text-purple-600" />
              <span className="font-medium text-purple-900">Market Size</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">{report.marketSize}</p>
          </div>
        </div>
      </Card>

      {/* Local Demand Analysis */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Local Demand Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Demand Trends</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={report.demandAnalysis.trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="demand" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Top Unmet Needs</h4>
            <div className="space-y-3">
              {report.demandAnalysis.unmetNeeds.map((need, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{need.category}</span>
                  <span className="text-primary font-bold">{need.demandScore}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Competitor Gap Analysis */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Competitor Gap Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Market Saturation</h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={report.competitorGap.saturation}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {report.competitorGap.saturation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Key Opportunities</h4>
            <div className="space-y-3">
              {report.competitorGap.opportunities.map((opp, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{opp.area}</span>
                    <span className="text-green-600 font-bold">{opp.potential}%</span>
                  </div>
                  <p className="text-sm text-gray-600">{opp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Revenue Potential */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Revenue Potential Estimation</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Revenue Projections</h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={report.marketSize.projections}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="scenario" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}K`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Market Factors</h4>
            <div className="space-y-3">
              {report.marketSize.factors.map((factor, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{factor.name}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${factor.impact}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">{factor.impact}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Risk Assessment */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Local Risk Assessment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Risk Factors</h4>
            <div className="space-y-3">
              {report.riskProfile.factors.map((risk, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <span className="font-medium">{risk.category}</span>
                    <p className="text-sm text-gray-600">{risk.description}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    risk.level === 'Low' ? 'bg-green-100 text-green-800' :
                    risk.level === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {risk.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Mitigation Strategies</h4>
            <div className="space-y-3">
              {report.riskProfile.mitigations.map((strategy, index) => (
                <div key={index} className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">{strategy.title}</p>
                  <p className="text-sm text-blue-700 mt-1">{strategy.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommended Next Steps</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {report.nextSteps.map((step, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg">
              <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{step.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ReportViewer;