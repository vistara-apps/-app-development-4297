import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SearchForm from './components/SearchForm';
import ReportViewer from './components/ReportViewer';
import SubscriptionModal from './components/SubscriptionModal';
import { generateMockReport } from './utils/mockData';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [currentReport, setCurrentReport] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Mock user login
    setCurrentUser({
      userId: '1',
      email: 'demo@nichenavigator.com',
      subscriptionTier: 'Explorer',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }, []);

  const handleSearch = async (searchData) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const report = generateMockReport(searchData);
    
    const searchQuery = {
      queryId: Date.now().toString(),
      userId: currentUser.userId,
      location: searchData.location,
      businessCategory: searchData.businessCategory,
      timestamp: new Date().toISOString(),
      reportId: report.reportId
    };
    
    setSearchHistory(prev => [searchQuery, ...prev.slice(0, 9)]);
    setCurrentReport(report);
    setCurrentView('report');
    setIsLoading(false);
  };

  const handleUpgradeSubscription = (tier) => {
    setCurrentUser(prev => ({
      ...prev,
      subscriptionTier: tier,
      updatedAt: new Date().toISOString()
    }));
    setShowSubscriptionModal(false);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        user={currentUser}
        currentView={currentView}
        onViewChange={setCurrentView}
        onShowSubscription={() => setShowSubscriptionModal(true)}
      />
      
      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        {currentView === 'dashboard' && (
          <Dashboard 
            user={currentUser}
            searchHistory={searchHistory}
            onNewSearch={() => setCurrentView('search')}
            onViewReport={(report) => {
              setCurrentReport(report);
              setCurrentView('report');
            }}
          />
        )}
        
        {currentView === 'search' && (
          <SearchForm 
            onSearch={handleSearch}
            isLoading={isLoading}
            user={currentUser}
          />
        )}
        
        {currentView === 'report' && currentReport && (
          <ReportViewer 
            report={currentReport}
            user={currentUser}
            onNewSearch={() => setCurrentView('search')}
          />
        )}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal
          currentTier={currentUser?.subscriptionTier}
          onUpgrade={handleUpgradeSubscription}
          onClose={() => setShowSubscriptionModal(false)}
        />
      )}
    </div>
  );
}

export default App;