import React from 'react';
import { Icon } from './SharedComponents.jsx';
import { footerServices } from './Data.js';
import logoImage from '../assets/posh_logo_cropped.png';

const Footer = ({ handleNavClick, contactDetails }) => {
    return (
        <footer className="bg-gray-900 border-t border-gray-700 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-700 pb-10 mb-8">
                    
                    {/* Column 1: Company Overview & Mission with Logo */}
                    <div>
                        <button 
                            onClick={() => handleNavClick('home')} 
                            className="focus:outline-none mb-4"
                        >
                            <img
                                src={logoImage}
                                alt="Posh Consultants - Business Setup in UAE"
                                className="h-12 w-auto"
                                onError={(e) => {
                                    // Fallback to text if logo doesn't load
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'block';
                                }}
                            />
                            {/* Fallback text logo - hidden by default, shows if image fails to load */}
                            <span className="text-3xl font-extrabold text-yellow-500 tracking-wide hidden">
                                POSH<span className="text-white">Consultants</span>
                            </span>
                        </button>
                        <p className="text-gray-400 text-sm mb-4">
                        At Posh Consultants, our primary focus is on buying and selling businesses, providing expert guidance and smooth, transparent processes from start to finish. We also support clients in property buying, selling, and complete real estate services. In addition, our team assists with business setup in the UAE, helping clients build and grow with confidence.</p>                        <div className="flex space-x-3 text-gray-400">
                            {/* Premium Social Media Icons */}
                            <a href="#" className="hover:text-yellow-500 transition transform hover:scale-110 duration-300">
                                <Icon path="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-yellow-500 transition transform hover:scale-110 duration-300">
                                <Icon path="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.016 10.016 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-yellow-500 transition transform hover:scale-110 duration-300">
                                <Icon path="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-yellow-500 transition transform hover:scale-110 duration-300">
                                <Icon path="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider flex items-center">
                            <Icon path="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" className="w-5 h-5 mr-2 text-yellow-500" />
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {footerServices.map((service, index) => (
                                <li key={index}>
                                    <button 
                                        onClick={() => handleNavClick('businesssetup')} 
                                        className="text-gray-400 hover:text-yellow-500 transition text-sm focus:outline-none flex items-center group"
                                    >
                                        <Icon path="M9 5l7 7-7 7" className="w-3 h-3 mr-2 text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        {service}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: UAE Contact */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider flex items-center">
                            <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="w-5 h-5 mr-2 text-yellow-500" />
                            UAE Office
                        </h3>
                        <div className="space-y-3 text-gray-400">
                            <p className="flex items-start text-sm">
                                <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="w-4 h-4 mr-2 text-yellow-500 mt-0.5 flex-shrink-0" />
                                {contactDetails.uae.addressDetail}
                            </p>
                            <p className="flex items-center text-sm hover:text-yellow-500 transition duration-300">
                                <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                                <a href={`tel:${contactDetails.uae.phone}`}>{contactDetails.uae.phone}</a>
                            </p>
                            <p className="flex items-center text-sm hover:text-yellow-500 transition duration-300">
                                <Icon path="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                                <a href={`mailto:${contactDetails.uae.email}`}>{contactDetails.uae.email}</a>
                            </p>
                        </div>
                    </div>

                    {/* Column 4: India Contact */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider flex items-center">
                            <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="w-5 h-5 mr-2 text-yellow-500" />
                            India Office
                        </h3>
                        <div className="space-y-3 text-gray-400">
                            <p className="flex items-start text-sm">
                                <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="w-4 h-4 mr-2 text-yellow-500 mt-0.5 flex-shrink-0" />
                                {contactDetails.india.addressDetail}
                            </p>
                            <p className="flex items-center text-sm hover:text-yellow-500 transition duration-300">
                                <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                                <a href={`tel:${contactDetails.india.phone1}`}>{contactDetails.india.phone1}</a>
                            </p>
                            <p className="flex items-center text-sm hover:text-yellow-500 transition duration-300">
                                <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                                <a href={`tel:${contactDetails.india.phone2}`}>{contactDetails.india.phone2}</a>
                            </p>
                            <p className="flex items-center text-sm hover:text-yellow-500 transition duration-300">
                                <Icon path="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
                                <a href={`mailto:${contactDetails.uae.email}`}>{contactDetails.uae.email}</a>
                            </p>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom Line */}
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p className="flex items-center">
                        <Icon path="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" className="w-4 h-4 mr-2 text-yellow-500" />
                        &copy; 2024 Posh Consultants. All rights reserved.
                    </p>
                    <a href="#" className="hover:text-yellow-500 transition duration-300 mt-2 md:mt-0 flex items-center">
                        <Icon path="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" className="w-4 h-4 mr-2 text-yellow-500" />
                        Privacy & Cookie Policy
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;