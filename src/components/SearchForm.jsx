import React, { useState } from 'react';
import { Search, MapPin, Building, Loader2 } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import InputField from './ui/InputField';

const SearchForm = ({ onSearch, isLoading, user }) => {
  const [formData, setFormData] = useState({
    location: '',
    businessCategory: ''
  });

  const [errors, setErrors] = useState({});

  const businessCategories = [
    'Restaurant & Food Service',
    'Retail & Shopping',
    'Health & Wellness',
    'Professional Services',
    'Home & Garden',
    'Automotive',
    'Beauty & Personal Care',
    'Technology Services',
    'Entertainment & Recreation',
    'Education & Training',
    'Real Estate',
    'Financial Services'
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.businessCategory) {
      newErrors.businessCategory = 'Business category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSearch(formData);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Analyze Your Local Market</h2>
        <p className="text-gray-600 leading-7">
          Discover untapped opportunities and validate your business ideas with comprehensive local market intelligence.
        </p>
      </div>

      <Card className="p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <InputField
              label="Location"
              placeholder="Enter city, state, or ZIP code"
              value={formData.location}
              onChange={(value) => handleInputChange('location', value)}
              error={errors.location}
              icon={MapPin}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Category
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={formData.businessCategory}
                onChange={(e) => handleInputChange('businessCategory', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                  errors.businessCategory ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select a business category</option>
                {businessCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            {errors.businessCategory && (
              <p className="text-red-500 text-sm mt-1">{errors.businessCategory}</p>
            )}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">What you'll get:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Local demand analysis and trending consumer needs</li>
              <li>• Competitor gap identification and market opportunities</li>
              <li>• Revenue potential estimation with market sizing</li>
              <li>• Risk assessment including regulatory and economic factors</li>
            </ul>
          </div>

          <Button 
            type="submit"
            variant="primary"
            className="w-full py-4 text-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Analyzing Market...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Analyze Market</span>
              </div>
            )}
          </Button>

          {user?.subscriptionTier === 'Explorer' && (
            <p className="text-center text-sm text-gray-600">
              Explorer plan: Limited to basic analysis. 
              <button className="text-primary hover:underline ml-1">
                Upgrade for advanced features
              </button>
            </p>
          )}
        </form>
      </Card>
    </div>
  );
};

export default SearchForm;