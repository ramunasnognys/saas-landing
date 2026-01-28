import { BarChart3, Shield, Puzzle, Code2, Users, Clock } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Get deep insights into your data with powerful analytics tools and real-time reporting dashboards.',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Enterprise-grade security with end-to-end encryption, ensuring your data stays safe and compliant.',
    },
    {
      icon: Puzzle,
      title: 'Integrations',
      description: 'Seamlessly connect with your favorite tools and platforms through our extensive integration library.',
    },
    {
      icon: Code2,
      title: 'API Access',
      description: 'Full-featured REST API with comprehensive documentation to build custom integrations and workflows.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Work together efficiently with real-time collaboration, shared workspaces, and team management tools.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support from our dedicated team to help you succeed at any time.',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help your business grow faster and work smarter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
