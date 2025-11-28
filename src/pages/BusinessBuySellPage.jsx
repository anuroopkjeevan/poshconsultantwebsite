import React, { useState } from 'react';
import { Shield, Users, Handshake, Target, Award, Star, CheckCircle, Lock, UserCheck, EyeOff, AccordionItem } from '../components/SharedComponents.jsx';
import { businessBuySellFAQ } from '../components/Data.js';

const BusinessBuySellPage = ({ handleNavClick }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleFAQClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const safeBusinessFAQ = businessBuySellFAQ || [];

  return (
    <>

        {/* Hero Section */}
        <section className="pt-32 pb-24 bg-gray-900 border-b border-yellow-500 relative overflow-hidden">
            {/* Background Pattern */}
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
                    <p className="text-yellow-500 text-lg font-semibold mb-4">Home / Business Buy & Sell</p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white mb-6">
                        BUSINESS <span className="text-yellow-500">BUYING & SELLING</span> SERVICES IN THE UAE
                    </h1>
                    <p className="text-xl text-gray-300 mb-6 max-w-3xl mx-auto">
                        Transparent, Professional & Fully Confidential
                    </p>
                    <div className="mt-8">
                        <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
                            At POSH Consultants, we help clients buy and sell businesses across the UAE with complete clarity, trust, and honesty. Whether you are looking to acquire a business that fits your goals or sell your existing company, we manage every stage of the process with precision and care.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* For Buyers Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Content */}
                    <div className="space-y-10">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-full mb-6">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">
                                For <span className="text-yellow-500">Buyers</span>
                            </h2>
                            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                                We take time to understand your requirements — your sector preferences, budget, expectations, experience, and long-term goals. Based on that, we find businesses that truly match what you're looking for.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-10 rounded-2xl shadow-lg border border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">What we do for buyers:</h3>
                            <ul className="space-y-5 mb-8">
                                {[
                                    "Understand your needs and expectations",
                                    "Present suitable business opportunities across the UAE",
                                    "Share detailed business information, financials, operations, and risks",
                                    "Guide negotiations and assist with finalising the deal",
                                    "Manage all legal, documentation, and transfer processes",
                                    "Provide post-handover assistance if required"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start group hover:bg-white hover:shadow-md p-4 rounded-lg transition duration-300">
                                        <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center mt-0.5 mr-4">
                                            <CheckCircle className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-700 text-lg group-hover:text-gray-900 transition duration-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="text-center">
                                <button 
                                    onClick={() => handleNavClick('contactpage')}
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] border-2 border-yellow-500"
                                >
                                    <Target className="w-5 h-5" />
                                    Find Your Perfect Business Match
                                    <span className="ml-2">→</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                            alt="Business buyer analyzing opportunities"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>
                </div>
            </div>
        </section>

        {/* For Sellers Section */}
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Image */}
                    <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500 order-2 lg:order-1">
                        <img
                            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
                            alt="Business seller presenting company value"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-10 order-1 lg:order-2">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-full mb-6">
                                <Handshake className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">
                                For <span className="text-yellow-500">Sellers</span>
                            </h2>
                            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                                We collect every important detail about your business — financials, operations, assets, liabilities, contracts, performance, and more — and present it professionally to the right buyers or investors.
                            </p>
                        </div>

                        <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">What we do for sellers:</h3>
                            <ul className="space-y-5 mb-8">
                                {[
                                    "Study your business thoroughly",
                                    "Prepare a complete business profile and financial summary",
                                    "Connect you with qualified buyers locally and internationally",
                                    "Handle negotiations to secure the best value",
                                    "Manage all documentation, agreements, and legal processes",
                                    "Provide full support until the final handover"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start group hover:bg-gray-50 hover:shadow-md p-4 rounded-lg transition duration-300">
                                        <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center mt-0.5 mr-4">
                                            <CheckCircle className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-700 text-lg group-hover:text-gray-900 transition duration-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="text-center">
                                <button 
                                    onClick={() => handleNavClick('contactpage')}
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-gray-800 transition duration-300 transform hover:scale-[1.02] border-2 border-gray-900"
                                >
                                    <Award className="w-5 h-5" />
                                    Maximize Your Business Value
                                    <span className="ml-2">→</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Confidentiality Section */}
        <section className="py-24 bg-gray-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            {/* Yellow Pattern Overlay */}
            <div className="absolute inset-0 opacity-5 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 30% 70%, #e8be69 0%, transparent 40%),
                                      radial-gradient(circle at 70% 30%, #e8be69 0%, transparent 40%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500 rounded-full mb-8">
                        <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">
                        Confidentiality at <span className="text-yellow-500">Every Step</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-6">
                        Business transactions require privacy and discretion.
                    </p>
                    <p className="text-lg text-gray-300 max-w-4xl mx-auto">
                        Your trust is our priority, and we operate with the highest level of privacy throughout the process.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
                    {[
                        {
                            icon: UserCheck,
                            title: "Verified Buyers Only",
                            description: "Your business details are shared only with verified, serious buyers"
                        },
                        {
                            icon: Shield,
                            title: "Identity Protection",
                            description: "Identity and sensitive information remain protected"
                        },
                        {
                            icon: Lock,
                            title: "Secure Data Handling",
                            description: "Internal data, financials, and key documents are handled securely"
                        },
                        {
                            icon: EyeOff,
                            title: "Private Negotiations",
                            description: "Discussions and negotiations are kept completely confidential"
                        }
                    ].map((item, index) => (
                        <div key={index} className="bg-gray-800 p-10 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20 text-center group hover:transform hover:translate-y-[-5px]">
                            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300">
                                <item.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-gray-300 leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>

                {/* Why Choose POSH Consultants */}
                <div className="bg-black p-12 rounded-3xl shadow-2xl border-2 border-yellow-500">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                            Why Clients Choose <span className="text-yellow-500">POSH Consultants</span>
                        </h3>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            We stand out through our commitment to excellence and client satisfaction
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            "Transparent, honest, and trust-based approach",
                            "Balanced support to both buyers and sellers",
                            "Deep understanding of business valuations and opportunities",
                            "Complete end-to-end transaction support",
                            "Strict confidentiality and professional handling",
                            "Clear communication with no hidden steps"
                        ].map((item, index) => (
                            <div key={index} className="flex items-center bg-gray-800/50 p-5 rounded-lg hover:bg-gray-800 transition duration-300 group">
                                <Star className="w-5 h-5 text-yellow-500 mr-4 flex-shrink-0 group-hover:scale-110 transition duration-300" />
                                <span className="text-white text-lg group-hover:text-yellow-100 transition duration-300">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Beyond the Deal Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8">
                                Beyond the <span className="text-yellow-500">Deal</span>
                            </h2>
                            <p className="text-2xl text-yellow-500 font-bold mb-6">
                                Support That Continues Even After the Handover
                            </p>
                            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                                Our relationship doesn't end once the papers are signed. Whether it's operational guidance, transition planning, or coordination with government authorities, we make sure the post-handover phase is just as smooth.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-yellow-50 p-8 rounded-xl border-l-4 border-yellow-500 hover:shadow-lg transition duration-300">
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Operational Guidance</h4>
                                <p className="text-gray-700">Expert advice to ensure smooth business operations post-acquisition</p>
                            </div>
                            <div className="bg-yellow-50 p-8 rounded-xl border-l-4 border-yellow-500 hover:shadow-lg transition duration-300">
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Transition Planning</h4>
                                <p className="text-gray-700">Strategic planning for seamless ownership and management transitions</p>
                            </div>
                            <div className="bg-yellow-50 p-8 rounded-xl border-l-4 border-yellow-500 hover:shadow-lg transition duration-300">
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Government Coordination</h4>
                                <p className="text-gray-700">Assistance with regulatory compliance and government authority coordination</p>
                            </div>
                        </div>
                    </div>

                    {/* Final CTA Section */}
                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-12 rounded-3xl shadow-2xl text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-8">
                            <Handshake className="w-10 h-10 text-yellow-500" />
                        </div>
                        <h3 className="text-3xl font-extrabold text-white mb-6">
                            Let's Move Your Business Journey Forward
                        </h3>
                        <p className="text-yellow-100 text-lg mb-10 leading-relaxed">
                            Whether you're looking to buy a business, sell your company, or simply explore options, POSH Consultants is here to make the process seamless, transparent, and reliable from start to finish.
                        </p>
                        <div className="space-y-5">
                            <button 
                                onClick={() => handleNavClick('contactpage')}
                                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-yellow-600 text-lg font-bold rounded-xl shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-[1.02] border-2 border-white"
                            >
                                <Target className="w-5 h-5" />
                                Start Your Business Transaction
                                <span className="ml-2">→</span>
                            </button>
                            <button 
                                onClick={() => handleNavClick('contactpage')}
                                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent text-white text-lg font-bold rounded-xl shadow-lg hover:bg-white/10 transition duration-300 transform hover:scale-[1.02] border-2 border-white"
                            >
                                <Award className="w-5 h-5" />
                                Get Free Business Valuation
                                <span className="ml-2">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8">Business Buy & Sell FAQs</h2>
            </div>
            <div className="space-y-6">
              {safeBusinessFAQ.map((item, index) => (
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
  );
};

export default BusinessBuySellPage;