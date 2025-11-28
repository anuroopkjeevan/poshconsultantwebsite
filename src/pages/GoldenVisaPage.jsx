import React from 'react';
import { SectionHeader, Icon } from '../components/SharedComponents.jsx';
import { goldenVisaBenefits, goldenVisaApplicationSteps } from '../components/Data.js';

const GoldenVisaPage = ({ handleNavClick }) => {
    const benefitsWithIcons = goldenVisaBenefits.map(benefit => ({
        ...benefit,
        IconComponent: (props) => <Icon path={benefit.iconPath} {...props} />
    }));

    return (
        <>
            {/* Golden Visa Hero */}
            <section className="pt-32 pb-24 bg-gray-900 border-b border-yellow-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>

                <div
                    className="absolute inset-0 opacity-5 z-0"
                    style={{
                        backgroundImage: `radial-gradient(circle at 20% 80%, #e8be69 0%, transparent 50%),
                                          radial-gradient(circle at 80% 20%, #e8be69 0%, transparent 50%),
                                          radial-gradient(circle at 40% 40%, #e8be69 0%, transparent 50%)`
                    }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <p className="text-yellow-500 text-lg font-semibold mb-2">Home / Golden Visa</p>
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                            Let Our Experts Help you <span className="text-yellow-500">Get your UAE Golden Visa</span>
                        </h1>
                        <p className="text-xl text-gray-300 mt-4 max-w-4xl mx-auto">
                            The UAE Golden Visa is a fantastic opportunity for individuals and families seeking long-term residency and exclusive benefits in the United Arab Emirates.
                        </p>
                        <p className="text-xl text-gray-300 mt-2 max-w-4xl mx-auto">
                            At Posh Consultants, we're here to guide you every step of the way. Our team of experts specializes in company formation and visa services, ensuring you meet all the eligibility requirements.
                        </p>
                    </div>
                </div>
            </section>

            {/* What is Golden Visa */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                            <img
                                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1470&q=80"
                                alt="Golden Visa concept showing UAE residency documents and passport"
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-yellow-500/10"></div>
                        </div>

                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                                What is Golden Visa?
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                The UAE Golden Visa Dubai is a residency initiative introduced by the United Arab Emirates (UAE) government for qualified individuals. This program grants recipients the ability to reside and work in the UAE, aiming to attract investors, entrepreneurs, skilled professionals, and students to the nation.
                            </p>
                            <button
                                onClick={() => handleNavClick('contactpage')}
                                className="inline-flex items-center px-8 py-4 bg-yellow-500 text-white font-bold rounded-xl shadow-lg hover:bg-yellow-400 transition duration-300 border-2 border-yellow-500 mt-8"
                            >
                                <Icon path="M9 5l7 7-7 7" className="w-5 h-5 mr-2" />
                                Know More
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Eligibility & Benefits */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">KEY CRITERIA</p>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">
                            Eligibility & Benefits of <span className="text-yellow-500">UAE Golden Visa</span>
                        </h2>
                        <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Eligibility */}
                        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                <Icon
                                    path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    className="w-6 h-6 mr-3 text-yellow-500"
                                />
                                The Requirements
                            </h3>

                            <p className="text-lg text-gray-700 mb-6">
                                The requirements for the UAE Golden Visa depend on the category you apply under, but here's a general breakdown:
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-yellow-500 text-xl mb-4">Categories:</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {['Employment', 'Investment', 'Entrepreneurship', 'Exceptional Talent', 'Family'].map((cat, index) => (
                                            <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-yellow-500/10 transition border border-gray-200">
                                                <Icon path="M5 13l4 4L19 7" className="w-5 h-5 mr-3 text-yellow-500" />
                                                <span className="text-gray-700 font-medium">{cat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="text-sm text-gray-600 bg-yellow-500/5 p-4 rounded-lg border border-yellow-500/20">
                                    <Icon
                                        path="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z"
                                        className="w-4 h-4 inline mr-2 text-yellow-500"
                                    />
                                    *If you work in key sectors like healthcare, education, IT or research, you may qualify if your salary meets the criteria.
                                </div>
                            </div>
                        </div>

                        {/* BENEFITS — UPDATED */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 h-auto">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                <Icon
                                    path="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    className="w-6 h-6 mr-3 text-yellow-500"
                                />
                                Benefits
                            </h3>

                            <ul className="space-y-4">
                                <li className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-yellow-500/10 transition">
                                    <Icon path="M5 13l4 4L19 7" className="w-5 h-5 mr-3 text-yellow-500 mt-1" />
                                    <span className="text-gray-700 text-base">
                                        Allows applicants to include their spouse and unmarried children of any age
                                    </span>
                                </li>

                                <li className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-yellow-500/10 transition">
                                    <Icon path="M9 12l2 2 4-4" className="w-5 h-5 mr-3 text-yellow-500 mt-1" />
                                    <span className="text-gray-700 text-base">
                                        No requirement to reside in UAE to maintain Golden Visa
                                    </span>
                                </li>

                                <li className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-yellow-500/10 transition">
                                    <Icon
                                        path="M12 8c-1.657 0-3 1.343-3 3 0 2.25 3 5 3 5s3-2.75 3-5c0-1.657-1.343-3-3-3zm0 5a2 2 0 110-4 2 2 0 010 4z"
                                        className="w-5 h-5 mr-3 text-yellow-500 mt-1"
                                    />
                                    <span className="text-gray-700 text-base">
                                        No personal income tax
                                    </span>
                                </li>

                                <li className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-yellow-500/10 transition">
                                    <Icon
                                        path="M3 7v10a2 2 0 002 2h10l6-6V7a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                                        className="w-5 h-5 mr-3 text-yellow-500 mt-1"
                                    />
                                    <span className="text-gray-700 text-base">
                                        Esaad Privilege Card
                                    </span>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </section>

            {/* How to Apply */}
            <section className="py-24 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">OUR PROCESS</p>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2">
                            How to Apply for the <span className="text-yellow-500">UAE Golden Visa</span>
                        </h2>
                        <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {goldenVisaApplicationSteps.map((step) => (
                            <div
                                key={step.num}
                                className="p-6 text-center rounded-2xl border border-gray-700 shadow-lg hover:border-yellow-500 hover:shadow-xl transition bg-gray-800"
                            >
                                <div className="w-12 h-12 bg-yellow-500 text-white flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">
                                    {step.num}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                <p className="text-gray-300 text-sm">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default GoldenVisaPage;
