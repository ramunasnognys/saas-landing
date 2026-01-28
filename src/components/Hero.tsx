import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 blur-3xl opacity-40">
        <div className="w-[800px] h-[800px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content Section */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <span className="text-sm font-medium text-white">
                ✨ Trusted by 10,000+ founders
              </span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Ship Your SaaS in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
                Days, Not Months
              </span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto lg:mx-0">
              Launch faster without compromising quality. Our production-ready platform 
              gives you everything you need to build, deploy, and scale your SaaS in record time.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-indigo-600 bg-white rounded-xl hover:bg-indigo-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl hover:bg-white/20 transition-all duration-200">
                <Play className="mr-2 w-5 h-5 fill-white" />
                Watch Demo
              </button>
            </div>
            
            {/* Social Proof */}
            <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium">4.9/5 rating</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/30" />
              <span className="hidden sm:inline">No credit card required</span>
            </div>
          </div>
          
          {/* Mockup Section */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Floating card effect */}
            <div className="relative w-full max-w-lg">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl blur-3xl opacity-30 animate-pulse" />
              
              {/* Main mockup placeholder */}
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <div className="aspect-[4/3] bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-white/60 text-sm font-medium">Product Screenshot</p>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl opacity-80 blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl opacity-60 blur-xl" />
              </div>
              
              {/* Floating badge elements */}
              <div className="absolute -left-6 top-1/4 bg-white rounded-xl px-4 py-3 shadow-xl transform -rotate-6 hover:rotate-0 transition-transform hidden lg:block">
                <p className="text-xs font-semibold text-gray-600">⚡ Lightning Fast</p>
              </div>
              
              <div className="absolute -right-6 bottom-1/4 bg-white rounded-xl px-4 py-3 shadow-xl transform rotate-6 hover:rotate-0 transition-transform hidden lg:block">
                <p className="text-xs font-semibold text-gray-600">🚀 Ready to Scale</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-auto text-white" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
}
