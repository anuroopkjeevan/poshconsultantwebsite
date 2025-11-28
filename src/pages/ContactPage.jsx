import React from 'react';
import { MapPin, Phone, Mail } from '../components/SharedComponents.jsx';
import { contactDetails, contactServiceOptions } from '../components/Data.js';

const ContactPage = () => (
    <>
        {/* Contact Hero */}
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
                    <p className="text-yellow-500 text-lg font-semibold mb-2">Home / Contact Us</p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                        NEED ANY <span className="text-yellow-500">HELP</span>?
                    </h1>
                    <p className="text-xl text-gray-300 mt-4 max-w-4xl mx-auto">
                        Get in touch with us. If you are looking for reliable and professional Business Setup Consultants in Dubai, then contact Posh Consultants today!
                    </p>
                </div>
            </div>
        </section>

        {/* Contact Form & Details Section */}
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-3 z-0"
                 style={{
                     backgroundImage: `radial-gradient(circle at 10% 20%, yellow-500 0%, transparent 25%),
                                      radial-gradient(circle at 90% 80%, yellow-500 0%, transparent 25%)`
                 }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-gray-50 p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200">
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">SEND US EMAIL</h2>
                        <p className="text-lg text-gray-600 mb-8">Feel free to write.</p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input 
                                    type="text" 
                                    placeholder="Your Name" 
                                    className="p-4 rounded-lg bg-white border border-gray-300 text-gray-900 focus:ring-yellow-500 focus:border-yellow-500 transition duration-300" 
                                    required 
                                />
                                <input 
                                    type="email" 
                                    placeholder="Your Email" 
                                    className="p-4 rounded-lg bg-white border border-gray-300 text-gray-900 focus:ring-yellow-500 focus:border-yellow-500 transition duration-300" 
                                    required 
                                />
                            </div>
                            <select 
                                className="w-full p-4 rounded-lg bg-white border border-gray-300 text-gray-600 focus:ring-yellow-500 focus:border-yellow-500 transition duration-300"
                                defaultValue={contactServiceOptions[0]}
                            >
                                {contactServiceOptions.map((option, index) => (
                                    <option key={index} value={option} disabled={index === 0}>{option}</option>
                                ))}
                            </select>
                            <textarea 
                                placeholder="Your Message" 
                                rows="5" 
                                className="w-full p-4 rounded-lg bg-white border border-gray-300 text-gray-900 focus:ring-yellow-500 focus:border-yellow-500 transition duration-300" 
                                required
                            ></textarea>
                            <button 
                                type="submit" 
                                className="w-full py-4 bg-yellow-500 text-white font-bold rounded-lg shadow-lg hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.01] active:scale-[0.99] border-2 border-yellow-500"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-8">
                        {/* UAE Office */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <MapPin className="w-7 h-7 mr-3 text-yellow-500" /> UAE Headquarters
                            </h3>
                            <div className="space-y-3 text-gray-700">
                                <p className="flex items-start">
                                    <MapPin className="w-5 h-5 mr-3 mt-1 text-yellow-500 flex-shrink-0" />
                                    {contactDetails.uae.addressDetail}
                                </p>
                                <p className="flex items-center">
                                    <Phone className="w-5 h-5 mr-3 text-yellow-500 flex-shrink-0" />
                                    {contactDetails.uae.telPrefix} : <a href={`tel:${contactDetails.uae.phone}`} className="ml-1 hover:text-gray-900 transition">{contactDetails.uae.phone}</a>
                                </p>
                                <p className="flex items-center">
                                    <Mail className="w-5 h-5 mr-3 text-yellow-500 flex-shrink-0" />
                                    Email: <a href={`mailto:${contactDetails.uae.email}`} className="ml-1 hover:text-gray-900 transition">{contactDetails.uae.email}</a>
                                </p>
                            </div>
                        </div>

                        {/* India Office */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <MapPin className="w-7 h-7 mr-3 text-yellow-500" /> India Branch
                            </h3>
                            <div className="space-y-3 text-gray-700">
                                <p className="flex items-start">
                                    <MapPin className="w-5 h-5 mr-3 mt-1 text-yellow-500 flex-shrink-0" />
                                    {contactDetails.india.addressDetail}
                                </p>
                                <p className="flex items-start">
                                    <Phone className="w-5 h-5 mr-3 mt-1 text-yellow-500 flex-shrink-0" />
                                    {contactDetails.india.telPrefix} :
                                    <span className="ml-1">
                                        <a href={`tel:${contactDetails.india.phone1}`} className="hover:text-gray-900 transition">{contactDetails.india.phone1}</a> | <a href={`tel:${contactDetails.india.phone2}`} className="hover:text-gray-900 transition">{contactDetails.india.phone2}</a>
                                    </span>
                                </p>
                                <p className="flex items-center">
                                    <Mail className="w-5 h-5 mr-3 text-yellow-500 flex-shrink-0" />
                                    Email: <a href={`mailto:${contactDetails.uae.email}`} className="ml-1 hover:text-gray-900 transition">{contactDetails.uae.email}</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </
>
);

export default ContactPage;