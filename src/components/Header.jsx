import React from 'react';
import { Search, BarChart3, User, CreditCard } from 'lucide-react';
import Button from './ui/Button';

const Header = ({ user, currentView, onViewChange, onShowSubscription }) => {
  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-gray-900">Niche Navigator</h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => onViewChange('dashboard')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  currentView === 'dashboard' 
                    ? 'bg-primary text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onViewChange('search')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  currentView === 'search' 
                    ? 'bg-primary text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                New Search
              </button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2">
              <span className="text-sm text-gray-600">Plan:</span>
              <span className="px-2 py-1 text-xs font-medium bg-accent text-white rounded">
                {user?.subscriptionTier}
              </span>
            </div>
            
            <Button
              variant="outlined"
              onClick={onShowSubscription}
              className="hidden sm:flex items-center space-x-1"
            >
              <CreditCard className="h-4 w-4" />
              <span>Upgrade</span>
            </Button>
            
            <div className="flex items-center space-x-1 text-gray-600">
              <User className="h-5 w-5" />
              <span className="hidden sm:inline text-sm">{user?.email}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;