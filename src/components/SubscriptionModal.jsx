import React from 'react';
import { X, Check, Star } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

const SubscriptionModal = ({ currentTier, onUpgrade, onClose }) => {
  const plans = [
    {
      name: 'Explorer',
      price: 19,
      features: [
        '5 market analyses per month',
        'Basic demand analysis',
        'Competitor overview',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Strategist',
      price: 49,
      features: [
        '25 market analyses per month',
        'Advanced risk profiling',
        'Detailed market sizing',
        'Priority support',
        'Export to PDF'
      ],
      popular: true
    },
    {
      name: 'Pro',
      price: 99,
      features: [
        'Unlimited market analyses',
        'Real-time data updates',
        'Custom market reports',
        'API access',
        'Dedicated account manager'
      ],
      popular: false
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="text-gray-600 mt-2">Unlock powerful market intelligence tools</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative p-6 ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="h-3 w-3" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.popular ? 'primary' : 'outlined'}
                  className="w-full"
                  onClick={() => onUpgrade(plan.name)}
                  disabled={currentTier === plan.name}
                >
                  {currentTier === plan.name ? 'Current Plan' : `Upgrade to ${plan.name}`}
                </Button>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              All plans include a 14-day free trial. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;