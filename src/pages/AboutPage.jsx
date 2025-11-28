import React from 'react';
import { Target, Compass, Award } from '../components/SharedComponents.jsx';

const AboutPage = ({ handleNavClick }) => (
    <>
        {/* About Hero / Intro */}
        <section className="pt-32 pb-24 bg-gray-900 border-b border-yellow-500 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            {/* Yellow Pattern Overlay */}
            <div className="absolute inset-0 opacity-5 z-0" 
                 style={{
                     backgroundImage: `radial-gradient(circle at 20% 80%, yellow-500 0%, transparent 50%),
                                      radial-gradient(circle at 80% 20%, yellow-500 0%, transparent 50%),
                                      radial-gradient(circle at 40% 40%, yellow-500 0%, transparent 50%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center">
                    <p className="text-yellow-500 text-lg font-semibold mb-2">Home / About</p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                        CRAFT YOUR BUSINESS <span className="text-yellow-500">LEGACY</span> WITH US
                    </h1>
                    <p className="text-xl text-gray-300 mt-4 max-w-3xl mx-auto">
                        Empowering your business, simplifying success.
                    </p>
                    <div className="mt-8">
                        <p className="text-2xl font-bold text-white">About Us</p>
                        <p className="text-lg text-gray-300 mt-2">
                            If you are looking for reliable and professional Business Setup Consultants in Dubai, then contact Posh Consultants today!
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Mission/Vision/Value Section */}
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-white z-0"></div>
            
            {/* Subtle Yellow Pattern */}
            <div className="absolute inset-0 opacity-3 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 10% 20%, yellow-500 0%, transparent 25%),
                                      radial-gradient(circle at 90% 80%, yellow-500 0%, transparent 25%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-12">
                        {/* Core Narrative */}
                        <div className="mb-8">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                                Expert Guidance for Every Step of the Way
                            </h2>
                            <h3 className="text-2xl font-bold text-yellow-500 mb-4">Launch Your UAE Business with Confidence</h3>
                            <p className="text-lg text-gray-700">
                                At Posh Consultants, a neo-aged business setup company based in the UAE, we empower entrepreneurs to establish and seamlessly grow their businesses. Our team of seasoned experts provides personalized consultancy services, guiding you through every step of the process, from initial company formation to expansion and ongoing operations.
                            </p>
                            <p className="text-lg text-gray-700 mt-4">
                                We specialize in simplifying the complexities of doing business in the UAE, offering comprehensive solutions tailored to your unique needs. Whether you're a startup, an established company looking to expand, or seeking expert advice on any aspect of your business, Posh Consultants is your trusted partner for success.
                            </p>
                        </div>

                        {/* 3 Pillars of M/V/V */}
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-4 rounded-xl border border-gray-200 bg-white hover:border-yellow-500 transition duration-300 shadow-lg hover:shadow-yellow-500/20">
                                <Target className="w-8 h-8 mx-auto text-yellow-500 mb-2" />
                                <p className="font-bold text-xl text-gray-900">01</p>
                                <p className="text-sm text-gray-600">Our Mission</p>
                            </div>
                            <div className="p-4 rounded-xl border border-gray-200 bg-white hover:border-yellow-500 transition duration-300 shadow-lg hover:shadow-yellow-500/20">
                                <Compass className="w-8 h-8 mx-auto text-yellow-500 mb-2" />
                                <p className="font-bold text-xl text-gray-900">02</p>
                                <p className="text-sm text-gray-600">Our Vision</p>
                            </div>
                            <div className="p-4 rounded-xl border border-gray-200 bg-white hover:border-yellow-500 transition duration-300 shadow-lg hover:shadow-yellow-500/20">
                                <Award className="w-8 h-8 mx-auto text-yellow-500 mb-2" />
                                <p className="font-bold text-xl text-gray-900">03</p>
                                <p className="text-sm text-gray-600">Our Value</p>
                            </div>
                        </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="relative h-[550px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                            alt="Business team collaborating in an office"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-yellow-500/10"></div>
                    </div>
                </div>
            </div>
        </section>

        {/* Our 3 C's Section */}
        <section className="py-24 bg-gray-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
            
            {/* Yellow Pattern Overlay */}
            <div className="absolute inset-0 opacity-5 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 30% 70%, yellow-500 0%, transparent 40%),
                                      radial-gradient(circle at 70% 30%, yellow-500 0%, transparent 40%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                        Our <span className="text-yellow-500">3 C's</span>
                    </h2>
                    <p className="text-xl text-gray-300 mt-2 max-w-3xl mx-auto">
                        At Posh Consultants, our commitment to excellence, client-centric approach, and adherence to compliance and ethics are the three pillars that define us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Commitment */}
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <h3 className="text-3xl font-bold text-yellow-500 mb-3">Commitment</h3>
                        <p className="text-gray-300">
                            At Posh Consultants, we are committed to delivering on our promises and driving the success of our clients. Our team ensures complete involvement to address every business setup and corporate service need, taking each project to its logical conclusion with dedication and integrity.
                        </p>
                    </div>

                    {/* Client-Centric */}
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <h3 className="text-3xl font-bold text-yellow-500 mb-3">Client-Centric</h3>
                        <p className="text-gray-300">
                            Our clients are at the heart of everything we do. We focus on understanding their unique needs and providing personalized solutions that empower them to achieve their business goals seamlessly.
                        </p>
                    </div>

                    {/* Compliance and Ethics */}
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                        <h3 className="text-3xl font-bold text-yellow-500 mb-3">Compliance and Ethics</h3>
                        <p className="text-gray-300">
                            We uphold the highest standards of integrity, ensuring full compliance with UAE regulations. Our approach is rooted in transparency and accountability, building trust with every client we serve.
                        </p>
                    </div>
                </div>
                <div className="text-center mt-12">
                    <button onClick={() => handleNavClick('contactpage')} className="inline-block px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500">
                        Contact Our Team
                    </button>
                </div>
            </div>
        </section>
    </
>
);

export default AboutPage;