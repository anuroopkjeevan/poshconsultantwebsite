import React, { useState } from 'react'; // CHANGE: Add useState import
import { Icon, AccordionItem } from '../components/SharedComponents.jsx'; // CHANGE: Add AccordionItem import
import { commercialRealEstateFAQ } from '../components/Data.js';

const CommercialRealEstatePage = ({ handleNavClick }) => {
  // ADD THESE LINES FOR STATE MANAGEMENT:
  const [activeIndex, setActiveIndex] = useState(null);

  const handleFAQClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const safeCommercialFAQ = commercialRealEstateFAQ || [];

  return (
    <>
        {/* Commercial Real Estate Hero */}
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
                        Home / Commercial Real Estate
                    </p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                        Commercial Real Estate <span className="text-yellow-500">in the UAE</span>
                    </h1>
                    <p className="text-xl text-gray-300 mt-4 max-w-3xl mx-auto">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-5 h-5 mr-2 inline text-yellow-500" />
                        Professional Guidance for High-Value Property Decisions. POSH Consultants assists clients with buying and selling commercial-ready properties, offering transparent advice and complete transaction management.
                    </p>
                </div>
            </div>
        </section>

        {/* Property Types Section */}
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                        What We Help You <span className="text-yellow-500">Buy or Sell</span>
                    </h2>
                    <p className="text-xl text-gray-600 mt-2 max-w-3xl mx-auto">
                        Comprehensive commercial real estate solutions for all your business needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Residential Land */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Residential Land</h3>
                        <p className="text-gray-600">Prime residential land parcels for development projects and investment opportunities.</p>
                    </div>

                    {/* Commercial Land */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Commercial Land</h3>
                        <p className="text-gray-600">Strategic commercial land for office buildings, retail centers, and mixed-use developments.</p>
                    </div>

                    {/* Industrial Land */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Industrial Land</h3>
                        <p className="text-gray-600">Industrial zones and manufacturing facilities with optimal logistics and accessibility.</p>
                    </div>

                    {/* Warehouses */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Warehouses</h3>
                        <p className="text-gray-600">Modern warehouse facilities with storage solutions and distribution capabilities.</p>
                    </div>

                    {/* Showrooms & Retail */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Showrooms & Retail</h3>
                        <p className="text-gray-600">Prime retail spaces and showrooms in high-traffic commercial areas.</p>
                    </div>

                    {/* Commercial Buildings */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Commercial Buildings</h3>
                        <p className="text-gray-600">Office towers and commercial complexes for corporate headquarters and businesses.</p>
                    </div>

                    {/* Mixed-use Development Plots */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20 md:col-span-2 lg:col-span-1">
                        <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Mixed-use Plots</h3>
                        <p className="text-gray-600">Development plots for integrated residential, commercial, and retail projects.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* For Buyers Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            For <span className="text-yellow-500">Buyers</span>
                        </h2>
                        <p className="text-lg text-gray-700">
                            We understand your business goals, investment expectations, operational requirements, and budget. Based on this, we present the most suitable land parcels, warehouses, or commercial units.
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">We Compare:</h3>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Location advantages and accessibility</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Zoning regulations and development potential</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">ROI potential and investment returns</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Future development possibilities in the area</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Infrastructure and utility availability</span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleNavClick('contactpage')}
                            className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
                        >
                            <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" className="w-5 h-5 mr-2" />
                            FIND COMMERCIAL PROPERTIES
                        </button>
                    </div>

                    {/* Image */}
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"
                            alt="Commercial property buyers in UAE"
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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1373&q=80"
                            alt="Commercial property sellers in UAE"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>

                    {/* Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            For <span className="text-yellow-500">Sellers</span>
                        </h2>
                        <p className="text-lg text-gray-700">
                            We gather detailed information about your property, position it correctly in the market, and connect you with qualified and serious buyers.
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Approach Ensures:</h3>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Accurate market positioning and valuation</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Targeted marketing to reach serious investors</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Professional presentation to qualified buyers</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Smooth negotiation process with transparent communication</span>
                            </div>
                            <div className="flex items-start">
                                <Icon path="M5 13l4 4L19 7" className="w-6 h-6 mr-3 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">Strong closing price that reflects true market value</span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleNavClick('contactpage')}
                            className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
                        >
                            <Icon path="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" className="w-5 h-5 mr-2" />
                            SELL COMMERCIAL PROPERTY
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* Why Clients Trust Us Section */}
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
                        Why Clients <span className="text-yellow-500">Trust Us</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        In a market filled with pressure tactics and unclear communication, POSH Consultants stands out by staying true to our values.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Clean & Honest</h3>
                        <p className="text-gray-300">Clean, honest, and straightforward guidance with no hidden agendas</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Market Expertise</h3>
                        <p className="text-gray-300">Strong understanding of market dynamics and investment trends</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Clear Analysis</h3>
                        <p className="text-gray-300">Clear explanation of pros, cons, risks, and opportunities</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Due Diligence</h3>
                        <p className="text-gray-300">Deep due-diligence mindset and thorough property verification</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M13 10V3L4 14h7v7l9-11h-7z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">End-to-End Support</h3>
                        <p className="text-gray-300">Complete transaction management from start to finish</p>
                    </div>

                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 text-center">
                        <Icon path="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Client-First</h3>
                        <p className="text-gray-300">A client-first approach in every decision and recommendation</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Process Management Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                        Complete <span className="text-yellow-500">Process Management</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We assist with documentation, legal checks, agreements, NOCs, inspections, and all the steps involved in commercial or land transactions — giving you a seamless, worry-free experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Documentation */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-xl font-bold text-yellow-500 mb-3">Documentation</h3>
                        <p className="text-gray-600">Complete handling of all legal documents and paperwork requirements.</p>
                    </div>

                    {/* Legal Checks */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-xl font-bold text-yellow-500 mb-3">Legal Checks</h3>
                        <p className="text-gray-600">Thorough due diligence and legal verification of all property documents.</p>
                    </div>

                    {/* Agreements */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-xl font-bold text-yellow-500 mb-3">Agreements</h3>
                        <p className="text-gray-600">Professional drafting and review of sales and purchase agreements.</p>
                    </div>

                    {/* NOCs & Approvals */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <Icon path="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" className="w-8 h-8 text-yellow-500 mb-4" />
                        <h3 className="text-xl font-bold text-yellow-500 mb-3">NOCs & Approvals</h3>
                        <p className="text-gray-600">Managing all necessary no-objection certificates and government approvals.</p>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button onClick={() => handleNavClick('contactpage')} className="inline-flex items-center px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500">
                        <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" className="w-5 h-5 mr-2" />
                        Discuss Your Commercial Project
                    </button>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            <div className="absolute inset-0 opacity-5 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 20% 80%, #e8be69 0%, transparent 50%),
                                      radial-gradient(circle at 80% 20%, #e8be69 0%, transparent 50%)`
                 }}>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                    Honest Advice. Real Transparency. <span className="text-yellow-500">Genuine Care.</span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                    In a market filled with pressure tactics and unclear communication, POSH Consultants stands out by staying true to our values: honesty, clarity, and trust.
                </p>
                
                <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border border-yellow-500/20 mb-8">
                    <h3 className="text-2xl font-bold text-yellow-500 mb-6">What you can expect from us:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">Fully transparent communication</span>
                        </div>
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">No hidden agendas</span>
                        </div>
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">Clear comparisons and genuine advice</span>
                        </div>
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">Support before, during, and after the transaction</span>
                        </div>
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">A client-first approach in every decision</span>
                        </div>
                        <div className="flex items-center">
                            <Icon path="M5 13l4 4L19 7" className="w-5 h-5 text-yellow-500 mr-3" />
                            <span className="text-gray-300">Solutions for long-term satisfaction, not quick deals</span>
                        </div>
                    </div>
                </div>

                <button onClick={() => handleNavClick('contactpage')} className="inline-flex items-center px-12 py-5 bg-yellow-500 text-white text-xl font-bold rounded-xl shadow-2xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500">
                    <Icon path="M13 10V3L4 14h7v7l9-11h-7z" className="w-6 h-6 mr-3" />
                    Start Your Commercial Real Estate Journey
                </button>
            </div>
        </section>
        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900">Commercial Real Estate FAQs</h2>
            </div>
            <div className="space-y-4">
              {safeCommercialFAQ.map((item, index) => (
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
  ); // CHANGE: Add closing parenthesis and bracket
}; // CHANGE: Add closing bracket for the component

export default CommercialRealEstatePage;