import { Check, X, ArrowRight } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import PricingCard from '../components/PricingCard';



export default function Pricing() { 
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'For small hotels & gaming centers',
      features: [
        'Up to 200 wristbands',
        'Basic QR scanning',
        'Real-time billing',
        'Basic reporting',
        'Email support',
        '5 facility types',
        'Mobile app access',
        'Standard security',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$79',
      description: 'For growing businesses',
      features: [
        'Up to 1,000 guests',
        'Advanced scanning features',
        'Pricing rules + discounts',
        'Full analytics & reporting',
        'Offline scanning support',
        'Multi-facility management',
        'Priority email support',
        'Custom branding',
        'API access',
        'Advanced security',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large venues & chains',
      features: [
        'Unlimited guests',
        'White-label solution',
        'Custom workflows',
        'Dedicated account manager',
        '24/7 phone + email support',
        'Custom integrations',
        'Advanced API access',
        'SLA guarantee',
        'Custom onboarding',
        'Training & workshops',
      ],
      popular: false,
    },
  ];

  const comparisonFeatures = [
    {
      category: 'Core Features',
      features: [
        { name: 'QR Wristband Management', starter: true, pro: true, enterprise: true },
        { name: 'Facility Access Scanning', starter: true, pro: true, enterprise: true },
        { name: 'Real-time Billing', starter: true, pro: true, enterprise: true },
        { name: 'Guest Self-Check Balance', starter: true, pro: true, enterprise: true },
        { name: 'Mobile App Access', starter: true, pro: true, enterprise: true },
      ],
    },
    {
      category: 'Advanced Features',
      features: [
        { name: 'Offline Scanning', starter: false, pro: true, enterprise: true },
        { name: 'Dynamic Pricing Rules', starter: false, pro: true, enterprise: true },
        { name: 'Multi-facility Management', starter: false, pro: true, enterprise: true },
        { name: 'Custom Branding', starter: false, pro: true, enterprise: true },
        { name: 'API Access', starter: false, pro: true, enterprise: true },
      ],
    },
    {
      category: 'Enterprise Features',
      features: [
        { name: 'White-label Solution', starter: false, pro: false, enterprise: true },
        { name: 'Custom Integrations', starter: false, pro: false, enterprise: true },
        { name: 'Dedicated Account Manager', starter: false, pro: false, enterprise: true },
        { name: 'Custom Workflows', starter: false, pro: false, enterprise: true },
        { name: 'SLA Guarantee', starter: false, pro: false, enterprise: true },
      ],
    },
    {
      category: 'Support',
      features: [
        { name: 'Email Support', starter: 'Standard', pro: 'Priority', enterprise: '24/7' },
        { name: 'Phone Support', starter: false, pro: false, enterprise: true },
        { name: 'Onboarding', starter: 'Self-service', pro: 'Guided', enterprise: 'Custom' },
        { name: 'Training', starter: false, pro: 'Documentation', enterprise: 'Workshops' },
      ],
    },
  ];

  return (
    <>
      <SectionWrapper className="pt-32">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6">
            Simple, Transparent Pricing
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-fadeInDown">
            Choose the Perfect Plan for{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Your Facility
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            Start free for 14 days. No credit card required. Cancel anytime. Scale as you grow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div 
                key={index} 
                className={`animate-slideUp ${plan.popular ? 'transform scale-[1.03] shadow-2xl' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PricingCard {...plan} />
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper gradient>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Compare All Features</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Detailed breakdown of what's included in each plan
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 w-1/2">
                    Features
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Starter
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-blue-800 bg-blue-100/70"> 
                    Professional
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((category, categoryIndex) => (
                  <>
                    <tr key={`category-${categoryIndex}`} className="bg-gray-100/50">
                      <td colSpan={4} className="px-6 py-3 text-sm font-bold text-gray-900">
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feature, featureIndex) => (
                      <tr
                        key={`feature-${categoryIndex}-${featureIndex}`}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-gray-700">{feature.name}</td>
                        <td className="px-6 py-4 text-center">
                          {typeof feature.starter === 'boolean' ? (
                            feature.starter ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm text-gray-700">{feature.starter}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center bg-blue-50/50"> 
                          {typeof feature.pro === 'boolean' ? (
                            feature.pro ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm text-gray-700">{feature.pro}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {typeof feature.enterprise === 'boolean' ? (
                            feature.enterprise ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm text-gray-700">{feature.enterprise}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}