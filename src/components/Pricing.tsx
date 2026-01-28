import { Check } from 'lucide-react';

interface PricingTier {
  name: string;
  price: number;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: 9,
    cta: 'Get Started',
    features: [
      'Up to 10 projects',
      '5GB storage',
      'Basic analytics',
      'Email support',
      'Community access',
    ],
  },
  {
    name: 'Pro',
    price: 29,
    cta: 'Start Free Trial',
    highlighted: true,
    features: [
      'Unlimited projects',
      '100GB storage',
      'Advanced analytics',
      'Priority email & chat support',
      'Custom integrations',
      'Team collaboration',
      'API access',
    ],
  },
  {
    name: 'Enterprise',
    price: 99,
    cta: 'Contact Sales',
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'Custom analytics',
      'Dedicated account manager',
      'Advanced security',
      'SLA guarantee',
      'Custom contracts',
      'On-premise deployment',
    ],
  },
];

export default function Pricing() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Always know what you'll pay.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                tier.highlighted
                  ? 'bg-white border-2 border-blue-500 shadow-2xl scale-105 md:scale-110'
                  : 'bg-white border border-gray-200 shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Most Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">
                  ${tier.price}
                </span>
                <span className="text-gray-600 text-lg">/month</span>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                  tier.highlighted
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {tier.cta}
              </button>

              {/* Features List */}
              <ul className="space-y-4">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        tier.highlighted ? 'text-blue-600' : 'text-green-600'
                      }`}
                    />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            All plans include 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
