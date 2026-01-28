import { ArrowRight, Mail } from 'lucide-react';
import { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Handle email submission here
      console.log('Email submitted:', email);
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
      
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to Launch?
        </h2>
        
        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Join thousands of developers who are building faster with LaunchFast.
          Start your journey today.
        </p>

        {/* Email Signup Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-11 pr-4 py-3 rounded-lg border-2 border-transparent focus:border-white focus:outline-none text-gray-900 placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {submitted ? (
                'Submitted!'
              ) : (
                <>
                  Get Started
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Alternative CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-blue-100 text-sm">
          <span>No credit card required</span>
          <span className="hidden sm:inline">•</span>
          <span>Free 14-day trial</span>
          <span className="hidden sm:inline">•</span>
          <span>Cancel anytime</span>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mt-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 text-white">
            🎉 Thank you! We'll be in touch soon.
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-3xl" />
    </section>
  );
}
