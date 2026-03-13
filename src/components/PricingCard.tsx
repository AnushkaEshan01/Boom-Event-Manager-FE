import { Check } from 'lucide-react';
import Button from './Button';

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export default function PricingCard({ name, price, description, features, popular = false }: PricingCardProps) {
  return (
    <div
      className={`relative bg-white rounded-2xl p-8 transition-all duration-300 ${
        popular
          ? 'border-2 border-blue-600 shadow-2xl scale-105'
          : 'border border-gray-200 shadow-sm hover:shadow-xl'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-medium rounded-full">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline">
          <span className="text-5xl font-bold text-gray-900">{price}</span>
          {price !== 'Custom' && <span className="text-gray-600 ml-2">/ month</span>}
        </div>
      </div>

      <Button
        variant={popular ? 'primary' : 'outline'}
        className="w-full mb-8"
      >
        Get Started
      </Button>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
              <Check className="w-3 h-3 text-blue-600" />
            </div>
            <span className="text-gray-700 text-sm">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
