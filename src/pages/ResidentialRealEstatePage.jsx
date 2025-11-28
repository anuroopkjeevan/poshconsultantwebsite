import React, { useState } from 'react'; // CHANGE: Add useState
import { Icon, AccordionItem } from '../components/SharedComponents.jsx'; // CHANGE: Add AccordionItem
import { residentialRealEstateFAQ } from '../components/Data.js';

const ResidentialRealEstatePage = ({ handleNavClick }) => { // CHANGE: Remove () and add {
  // ADD THESE 4 LINES:
  const [activeIndex, setActiveIndex] = useState(null);

  const handleFAQClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const safeResidentialFAQ = residentialRealEstateFAQ || [];

  return (
    <>
        {/* Residential Real Estate Hero */}
        <section className="pt-32 pb-24 bg-gray-900 border-b border-yellow-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            {/* Yellow Pattern Overlay */}
            <div className="absolute inset-0 opacity-5 z-0" 
                 style={{
                     backgroundImage: `radial-gradient(circle at 20% 80%, #e8be69 0%, transparent 50%),
                                      radial-gradient(circle at 80% 20%, #e8be69 0%, transparent 50%),
                                      radial-gradient(circle at 40% 40%, #e8be69 0%, transparent 50%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center">
                    <p className="text-yellow-500 text-lg font-semibold mb-2">
                        <Icon path="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" className="w-5 h-5 mr-2 inline" />
                        Home / Residential Real Estate
                    </p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                        Buy or Sell Residential Property <span className="text-yellow-500">in the UAE</span>
                    </h1>
                    <p className="text-xl text-gray-300 mt-4 max-w-3xl mx-auto">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-5 h-5 mr-2 inline text-yellow-500" />
                        Off-Plan, Ready, and Everything in Between. At POSH Consultants, we help clients navigate the UAE's residential real estate market with complete clarity and transparency.
                    </p>
                </div>
            </div>
        </section>

        {/* Off-Plan Properties Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1373&q=80"
                            alt="Modern off-plan residential development in UAE"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Off-Plan Properties with <span className="text-yellow-500">Excellent Potential</span>
                        </h2>
                        <p className="text-lg text-gray-700">
                            Off-plan projects in the UAE offer excellent potential — from flexible payment plans to attractive long-term returns. We help you understand each project thoroughly and choose options that align with your lifestyle or investment goals.
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Do for Off-Plan Clients</h3>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Present off-plan options from top developers that match your needs</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Compare units, layouts, amenities, handover dates, and payment plans</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Help you understand potential ROI, future appreciation, and location value</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Highlight differences between marketing hype and real, practical benefits</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Support you throughout the booking, paperwork, and developer process</span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleNavClick('contactpage')}
                            className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
                        >
                            <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" className="w-5 h-5 mr-2" />
                            EXPLORE OFF-PLAN OPPORTUNITIES
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* Ready Properties Section */}
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Buying <span className="text-yellow-500">Ready Properties</span>
                        </h2>
                        <p className="text-lg text-gray-700">
                            Whether you're looking for an apartment, townhouse, villa, penthouse, or any ready-to-move option, we take time to understand your exact requirements and present properties that fit.
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">We help you by:</h3>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Understanding your purpose, budget, and lifestyle</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Shortlisting suitable properties across the UAE</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Explaining the pros and cons of each option</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Arranging viewings and guiding negotiations</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Handling documentation and transfer processes</span>
                            </div>
                        </div>

                        <p className="text-lg text-gray-700 font-semibold">
                            You get clear, straightforward support from start to finish.
                        </p>

                        <button
                            onClick={() => handleNavClick('contactpage')}
                            className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
                        >
                            <Icon path="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" className="w-5 h-5 mr-2" />
                            FIND YOUR DREAM HOME
                        </button>
                    </div>

                    {/* Image */}
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                            alt="Luxury ready property in UAE"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>
                </div>
            </div>
        </section>

        {/* Selling Properties Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1373&q=80"
                            alt="Selling property in UAE"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Selling Your <span className="text-yellow-500">Property</span>
                        </h2>
                        <p className="text-lg text-gray-700">
                            For sellers, we gather all details about your property and present it professionally to the right audience.
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">We ensure:</h3>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Accurate market evaluation</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Proper documentation and profiling</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Targeted marketing to reach serious buyers</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Transparent negotiation</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Smooth closing and transfer</span>
                            </div>
                        </div>

                        <p className="text-lg text-gray-700 font-semibold">
                            Our priority is achieving the best value for your property while keeping the process simple and stress-free.
                        </p>

                        <button
                            onClick={() => handleNavClick('contactpage')}
                            className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
                        >
                            <Icon path="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" className="w-5 h-5 mr-2" />
                            SELL YOUR PROPERTY
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* Transactions Section */}
        <section className="py-24 bg-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            <div className="absolute inset-0 opacity-5 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 30% 70%, #e8be69 0%, transparent 40%),
                                      radial-gradient(circle at 70% 30%, #e8be69 0%, transparent 40%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                        Transactions Between <span className="text-yellow-500">Buyers & Sellers</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        When we work directly with a buyer and seller, we act as a trusted, neutral partner to both sides.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-3">Complete Transparency</h3>
                        <p className="text-gray-300">Full disclosure and honest communication throughout the process</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-3">Fair Communication</h3>
                        <p className="text-gray-300">Balanced negotiations that respect both parties' interests</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-3">Accurate Documentation</h3>
                        <p className="text-gray-300">Proper handling of all legal documents and transfer processes</p>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        We make sure every step is clearly understood by everyone involved.
                    </p>
                </div>
            </div>
        </section>

        {/* Why POSH Consultants Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                        Why Choose <span className="text-yellow-500">POSH Consultants</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We don't just help you buy or sell property — we help you make the right decision.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M15 12a3 3 0 11-6 0 3 3 0 016 0z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Transparent & Honest</h3>
                        <p className="text-gray-600">Complete transparency and honesty from start to finish with no hidden agendas.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Client-Focused</h3>
                        <p className="text-gray-600">Simple, client-focused communication with your best interests at heart.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Market Expertise</h3>
                        <p className="text-gray-600">Deep understanding of the UAE real estate market and emerging opportunities.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Knowledge-Based</h3>
                        <p className="text-gray-600">Knowledge-based comparisons and advice, not sales pressure tactics.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M13 10V3L4 14h7v7l9-11h-7z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">End-to-End Support</h3>
                        <p className="text-gray-600">Complete support through the entire transaction process and beyond.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200">
                        <Icon path="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Long-Term Focus</h3>
                        <p className="text-gray-600">Solutions designed for long-term satisfaction, not quick deals.</p>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button onClick={() => handleNavClick('contactpage')} className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500">
                        <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" className="w-5 h-5 mr-2" />
                        Contact Our Real Estate Team
                    </button>
                </div>
            </div>
        </section>
        {/* FAQ Section - UPDATE THIS PART: */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900">Residential Real Estate FAQs</h2>
            </div>
            <div className="space-y-4">
              {safeResidentialFAQ.map((item, index) => ( // CHANGE: Use safeResidentialFAQ
                <AccordionItem 
                  key={index} 
                  question={item.q} 
                  answer={item.a} 
                  isOpen={activeIndex === index} 
                  onClick={() => handleFAQClick(index)} 
                />
              ))}
            </div>
          </div>
        </section>
    </>
  ); // KEEP this closing parenthesis and bracket
}; // CHANGE: Add this closing bracket

export default ResidentialRealEstatePage;