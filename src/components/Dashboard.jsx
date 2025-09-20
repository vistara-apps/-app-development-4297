import React from 'react';
import { TrendingUp, Search, FileText, Clock } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

const Dashboard = ({ user, searchHistory, onNewSearch, onViewReport }) => {
  const usageStats = {
    Explorer: { searches: 5, reportsGenerated: 3, remainingSearches: 2 },
    Strategist: { searches: 15, reportsGenerated: 8, remainingSearches: 10 },
    Pro: { searches: 50, reportsGenerated: 25, remainingSearches: 'Unlimited' }
  };

  const currentStats = usageStats[user?.subscriptionTier] || usageStats.Explorer;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome back!</h2>
          <p className="text-gray-600 mt-1">Ready to discover your next market opportunity?</p>
        </div>
        <Button variant="primary" onClick={onNewSearch} className="flex items-center space-x-2">
          <Search className="h-4 w-4" />
          <span>New Market Analysis</span>
        </Button>
      </div>

      {/* Usage Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Search className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Searches This Month</p>
              <p className="text-2xl font-bold text-gray-900">{currentStats.searches}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <FileText className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Reports Generated</p>
              <p className="text-2xl font-bold text-gray-900">{currentStats.reportsGenerated}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Remaining Searches</p>
              <p className="text-2xl font-bold text-gray-900">{currentStats.remainingSearches}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Searches */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Market Analyses</h3>
          {searchHistory.length > 0 && (
            <Button variant="outlined" onClick={onNewSearch}>
              Analyze New Market
            </Button>
          )}
        </div>

        {searchHistory.length === 0 ? (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No analyses yet</h4>
            <p className="text-gray-600 mb-4">Start exploring local market opportunities in your area.</p>
            <Button variant="primary" onClick={onNewSearch}>
              Get Started
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {searchHistory.slice(0, 5).map((search) => (
              <div 
                key={search.queryId}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{search.businessCategory}</p>
                    <p className="text-sm text-gray-600">{search.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">
                    {new Date(search.timestamp).toLocaleDateString()}
                  </span>
                  <Button 
                    variant="outlined" 
                    size="sm"
                    onClick={() => onViewReport({ reportId: search.reportId })}
                  >
                    View Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;