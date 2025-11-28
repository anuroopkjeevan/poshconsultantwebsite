import React from 'react';
import { SectionHeader, AccordionItem } from '../components/SharedComponents.jsx';
import { freeZoneOptions, whyChoosePosh, pricingPackages, companyTypes, expertiseStats, faqData } from '../components/Data.js';

// Font Awesome Icons - Complete icons
const BusinessSetupIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-building text-yellow-500 ${className}`} {...props} />
);

const MainlandIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-city text-yellow-500 ${className}`} {...props} />
);

const FreezoneIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-warehouse text-yellow-500 ${className}`} {...props} />
);

const OffshoreIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-globe-americas text-yellow-500 ${className}`} {...props} />
);

const ProfessionalLicenseIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-id-card text-yellow-500 ${className}`} {...props} />
);

const CommercialLicenseIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-file-contract text-yellow-500 ${className}`} {...props} />
);

const IndustrialLicenseIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-industry text-yellow-500 ${className}`} {...props} />
);

const PackageIcon = ({ className = 'w-12 h-12', ...props }) => (
  <i className={`fas fa-box-open text-yellow-500 ${className}`} {...props} />
);

const CompanyTypesIcon = ({ className = 'w-12 h-12', ...props }) => (
  <i className={`fas fa-layer-group text-yellow-500 ${className}`} {...props} />
);

const FAQIcon = ({ className = 'w-12 h-12', ...props }) => (
  <i className={`fas fa-question-circle text-yellow-500 ${className}`} {...props} />
);

const ServicesHeaderIcon = ({ className = 'w-12 h-12', ...props }) => (
  <i className={`fas fa-briefcase text-yellow-500 ${className}`} {...props} />
);

const CheckGlyph = ({ className = 'w-5 h-5', ...props }) => (
  <i className={`fas fa-check text-yellow-500 ${className}`} {...props} />
);

const ConsultationIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-handshake text-yellow-500 ${className}`} {...props} />
);

const DocumentIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-file-alt text-yellow-500 ${className}`} {...props} />
);

const SupportIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-headset text-yellow-500 ${className}`} {...props} />
);

const ProcessIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-cogs text-yellow-500 ${className}`} {...props} />
);

const LicenseIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-certificate text-yellow-500 ${className}`} {...props} />
);

const VisaIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-passport text-yellow-500 ${className}`} {...props} />
);

const BankIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-university text-yellow-500 ${className}`} {...props} />
);

const LocationIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-map-marker-alt text-yellow-500 ${className}`} {...props} />
);

const TimeIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-clock text-yellow-500 ${className}`} {...props} />
);

const ShieldIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-shield-alt text-yellow-500 ${className}`} {...props} />
);

const ChartIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-chart-line text-yellow-500 ${className}`} {...props} />
);

const UsersIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-users text-yellow-500 ${className}`} {...props} />
);

const CalendarIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-calendar-check text-yellow-500 ${className}`} {...props} />
);

const PhoneIcon = ({ className = 'w-8 h-8', ...props }) => (
  <i className={`fas fa-phone text-yellow-500 ${className}`} {...props} />
);

const ArrowRightIcon = ({ className = 'w-5 h-5', ...props }) => (
  <i className={`fas fa-arrow-right text-yellow-500 ${className}`} {...props} />
);

const ChevronDownIcon = ({ className = 'w-6 h-6', ...props }) => (
  <i className={`fas fa-chevron-down text-yellow-500 ${className}`} {...props} />
);

// Map company types to icons
const companyTypeIcons = {
    'Mainland Companies': MainlandIcon,
    'Free Zone Companies': FreezoneIcon,
    'Offshore Companies': OffshoreIcon,
    'Professional Licenses': ProfessionalLicenseIcon,
    'Commercial Licenses': CommercialLicenseIcon,
    'Industrial Licenses': IndustrialLicenseIcon,
};

// Convert whyChoosePosh to use Font Awesome icons
const ChoosePoshIcons = [
    {
        title: 'Expert Consultation',
        description: 'Personalized guidance from experienced business setup specialists',
        IconComponent: ConsultationIcon
    },
    {
        title: 'Document Processing',
        description: 'Complete handling of all paperwork and government documentation',
        IconComponent: DocumentIcon
    },
    {
        title: 'Dedicated Support',
        description: '24/7 customer support throughout your business setup journey',
        IconComponent: SupportIcon
    },
    {
        title: 'Streamlined Process',
        description: 'Efficient and hassle-free company formation process',
        IconComponent: ProcessIcon
    },
    {
        title: 'License Assistance',
        description: 'Expert help with all types of business licenses and renewals',
        IconComponent: LicenseIcon
    },
    {
        title: 'Visa Services',
        description: 'Comprehensive visa processing for you and your employees',
        IconComponent: VisaIcon
    },
    {
        title: 'Bank Account Opening',
        description: 'Assistance with corporate bank account setup',
        IconComponent: BankIcon
    },
    {
        title: 'Office Space Solutions',
        description: 'Help with finding and setting up your business premises',
        IconComponent: LocationIcon
    }
];

const BusinessSetupPage = ({ handleNavClick }) => {
  const safePricingPackages = pricingPackages || [];
  const safeCompanyTypes = companyTypes || [];
  const safeExpertiseStats = expertiseStats || [];
  const safeFaqData = faqData || [];
  const [activeIndex, setActiveIndex] = React.useState(null);

  const handleFAQClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* Add Font Awesome CDN */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      {/* Business Setup Hero */}
      <section className="pt-32 pb-24 bg-gray-900 border-b border-yellow-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-0"></div>
        
        {/* Gold Pattern Overlay */}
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
              <i className="fas fa-home mr-2"></i>
              Home / Business Set Up
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
              Lets be united: <span className="text-yellow-500">Setup your business in UAE's Freezones</span>
            </h1>
            <p className="text-xl text-gray-300 mt-4 max-w-4xl mx-auto">
              <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
              The UAE has become a global business hub, and free zones play a crucial role in attracting foreign investment. Posh Consultants specializes in guiding businesses through the complexities of freezone establishment.
            </p>
            <p className="text-lg text-gray-300 mt-2 max-w-4xl mx-auto">
              <i className="fas fa-flag text-yellow-500 mr-2"></i>
              Let's explore the key features of setting up in Sharjah, Dubai, and Ras Al Khaimah.
            </p>
          </div>
        </div>
      </section>

      {/* Mainland Formation Section */}
      <section id="mainland-formation" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1 border-2 border-yellow-500">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                alt="Business professionals discussing company formation documents in Dubai office"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-yellow-500/10"></div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold mb-2">
                <i className="fas fa-info-circle mr-2"></i>
                TO KNOW MORE ABOUT US
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Tailored Packages for <span className="text-yellow-500">Mainland Company Formation</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                <i className="fas fa-chart-pie text-yellow-500 mr-2"></i>
                With a diverse economic landscape driven by sectors such as trade, tourism, finance, and technology, the UAE provides ample opportunities for local and international businesses to thrive.
              </p>
              <p className="text-lg text-gray-700 mb-10">
                <i className="fas fa-trophy text-yellow-500 mr-2"></i>
                Starting an LLC with a Dubai Mainland license, issued by the Department of Economic Development (DED) of Dubai, provides strategic advantages. These include no limitations on office locations, the ability to trade freely within the UAE and internationally, and access to lucrative government contracts. This makes DED company formation in Dubai Mainland a preferred choice for many businesses.
              </p>
              <button
                onClick={() => handleNavClick('contactpage')}
                className="inline-flex items-center gap-3 px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
              >
                <i className="fas fa-search"></i>
                DISCOVER MORE
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Free Zone Options */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
              <i className="fas fa-map-marked-alt mr-2"></i>
              JURISDICTIONS
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">
              Major UAE <span className="text-yellow-500">Free Zone Options</span>
            </h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {freeZoneOptions.map((zone, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 hover:shadow-2xl transition duration-300 hover:shadow-yellow-500/20">
                <div className="flex items-center mb-4">
                  <LocationIcon className="w-8 h-8 mr-3" />
                  <h3 className="text-3xl font-bold text-gray-900">{zone.title}</h3>
                </div>
                <p className="text-gray-700">{zone.description}</p>
                <button onClick={() => handleNavClick('contactpage')} className="mt-6 text-yellow-500 font-semibold hover:text-yellow-400 transition flex items-center">
                  Contact for Details 
                  <ArrowRightIcon className="ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <ServicesHeaderIcon className="w-16 h-16" />
            </div>
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
              <i className="fas fa-cogs mr-2"></i>
              OUR SERVICES
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">Comprehensive Business <span className="text-yellow-500">Setup Solutions</span></h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 transform hover:scale-[1.03] hover:shadow-yellow-500/20">
              <div className="mb-4">
                <MainlandIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mainland Company Setup</h3>
              <p className="text-gray-600 text-sm">Complete mainland business formation with DED licensing for local and international trade.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 transform hover:scale-[1.03] hover:shadow-yellow-500/20">
              <div className="mb-4">
                <FreezoneIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free Zone Setup</h3>
              <p className="text-gray-600 text-sm">Establish your business in Dubai's premier free zones with 100% foreign ownership.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 transform hover:scale-[1.03] hover:shadow-yellow-500/20">
              <div className="mb-4">
                <OffshoreIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Offshore Company</h3>
              <p className="text-gray-600 text-sm">International business setup with tax optimization and asset protection benefits.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 transform hover:scale-[1.03] hover:shadow-yellow-500/20">
              <div className="mb-4">
                <LicenseIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">License Processing</h3>
              <p className="text-gray-600 text-sm">Professional, commercial, and industrial license applications and renewals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Stats Section */}
      <section id="expertise-stats" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <PackageIcon className="w-16 h-16" />
            </div>
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold mb-2">
              <i className="fas fa-chart-line mr-2"></i>
              BUSINESS SETUP IN UAE
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2">Get Seamless Business Setup in <span className="text-yellow-500">Dubai</span></h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
              <i className="fas fa-rocket text-yellow-500 mr-2"></i>
              Get seamless business setup in Dubai with tailored guidance. We make company formation in UAE straightforward and efficient.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-10">
              <h3 className="text-3xl md:text-4xl font-extrabold leading-snug text-white mb-6">
                Business Setup Consultants in <span className="text-yellow-500">Dubai</span>
              </h3>
              <p className="text-lg text-gray-300 mb-6">
                <i className="fas fa-user-tie text-yellow-500 mr-2"></i>
                Posh Consultants is committed to empowering aspiring entrepreneurs with effortless business setup in Dubai, offering personalized guidance to meet their unique requirements.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                We adopt innovative strategies to simplify and transform the UAE company formation process, leveraging advanced tools and technologies to elevate the client experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center text-white">
                  <CheckGlyph className="w-5 h-5 mr-2" />
                  <span>100% Success Rate</span>
                </div>
                <div className="flex items-center text-white">
                  <CheckGlyph className="w-5 h-5 mr-2" />
                  <span>Fast Processing</span>
                </div>
                <div className="flex items-center text-white">
                  <CheckGlyph className="w-5 h-5 mr-2" />
                  <span>Expert Guidance</span>
                </div>
                <div className="flex items-center text-white">
                  <CheckGlyph className="w-5 h-5 mr-2" />
                  <span>Post-setup Support</span>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {safeExpertiseStats.map((title, index) => (
                <div key={index} className="mb-8 last:mb-0">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xl font-semibold text-white">
                      <i className="fas fa-star text-yellow-500 mr-2"></i>
                      {title}
                    </h4>
                    <span className="text-lg font-bold text-yellow-500">100%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
                    <div className="h-3 bg-yellow-500 rounded-full transition-all duration-1000 ease-out w-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <PackageIcon className="w-16 h-16" />
            </div>
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
              <i className="fas fa-tags mr-2"></i>
              TRANSPARENT PRICING
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">Choose Your Business <span className="text-yellow-500">Setup Package</span></h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {safePricingPackages.map((pkg, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition duration-300 hover:border-yellow-500 hover:shadow-yellow-500/20">
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <i className={`fas ${index === 0 ? 'fa-crown' : index === 1 ? 'fa-gem' : 'fa-star'} text-yellow-500 text-2xl mr-3`}></i>
                    <h3 className="text-2xl font-bold text-gray-900">{pkg.title}</h3>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-yellow-500">{pkg.price}</span>
                    {pkg.originalPrice && (
                      <span className="text-lg text-gray-500 line-through ml-2">AED {pkg.originalPrice}</span>
                    )}
                  </div>
                  <ul className="space-y-4 mb-8">
                    {pkg.features && pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckGlyph className="w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => handleNavClick('contactpage')} className="w-full py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-400 transition duration-300 border-2 border-yellow-500 flex items-center justify-center">
                    <i className="fas fa-play-circle mr-2"></i>
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Types Section */}
      <section id="company-types" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <CompanyTypesIcon className="w-16 h-16" />
            </div>
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
              <i className="fas fa-sitemap mr-2"></i>
              BUSINESS STRUCTURES
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2">Types of Companies <span className="text-yellow-500">We Form</span></h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mainland Companies */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <MainlandIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Mainland Companies</h3>
              <p className="text-gray-300">Complete mainland business setup with DED licensing for local and international trade operations.</p>
            </div>

            {/* Free Zone Companies */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <FreezoneIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Free Zone Companies</h3>
              <p className="text-gray-300">100% foreign ownership with tax benefits in Dubai's premier free zone locations.</p>
            </div>

            {/* Offshore Companies */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <OffshoreIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Offshore Companies</h3>
              <p className="text-gray-300">International business setup with asset protection and tax optimization benefits.</p>
            </div>

            {/* E-Commerce */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <i className="fas fa-shopping-cart text-yellow-500 text-3xl w-10 h-10"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">E-Commerce</h3>
              <p className="text-gray-300">We specialize in setting up e-commerce companies with comprehensive support and guidance for online retail businesses.</p>
            </div>

            {/* IT Services */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <i className="fas fa-laptop-code text-yellow-500 text-3xl w-10 h-10"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">IT Services</h3>
              <p className="text-gray-300">We specialize in setting up IT services companies with comprehensive support and guidance for technology solutions.</p>
            </div>

            {/* General Trading */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <i className="fas fa-exchange-alt text-yellow-500 text-3xl w-10 h-10"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">General Trading</h3>
              <p className="text-gray-300">We specialize in setting up general trading companies with comprehensive support and guidance for import/export businesses.</p>
            </div>

            {/* Accounting & Auditing */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <i className="fas fa-calculator text-yellow-500 text-3xl w-10 h-10"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Accounting & Auditing</h3>
              <p className="text-gray-300">We specialize in setting up accounting & auditing firms with comprehensive support and guidance for financial services.</p>
            </div>

            {/* Professional Licenses */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <ProfessionalLicenseIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Professional Licenses</h3>
              <p className="text-gray-300">Professional service licenses for consultants, freelancers, and service-based businesses.</p>
            </div>

            {/* Commercial Licenses */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <CommercialLicenseIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Commercial Licenses</h3>
              <p className="text-gray-300">Trading and commercial business licenses for retail, wholesale, and distribution companies.</p>
            </div>

            {/* Industrial Licenses */}
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-yellow-500 transition duration-300 hover:shadow-yellow-500/20">
              <div className="mb-4">
                <IndustrialLicenseIcon className="w-10 h-10 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Industrial Licenses</h3>
              <p className="text-gray-300">Manufacturing and industrial business licenses for production and processing facilities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Posh Consultants */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 uppercase tracking-widest text-sm font-semibold">
              <i className="fas fa-award mr-2"></i>
              OUR ADVANTAGE
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">
              Why Choose <span className="text-yellow-500">Posh Consultants?</span>
            </h2>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ChoosePoshIcons.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 hover:border-yellow-500 transition duration-300 transform hover:scale-[1.03] hover:shadow-yellow-500/20">
                <item.IconComponent className="w-10 h-10 text-3xl mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => handleNavClick('contactpage')} className="inline-flex items-center gap-3 px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500">
              <i className="fas fa-envelope"></i>
              Contact Posh Consultants today
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <FAQIcon className="w-16 h-16" />
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight uppercase">
              Frequently Asked <span className="text-yellow-500">Questions</span>
            </h2>
            <p className="text-lg text-gray-600 mt-4">
              <i className="fas fa-comments text-yellow-500 mr-2"></i>
              Find answers to common questions about business setup in the UAE
            </p>
          </div>
          <div className="space-y-4">
            {safeFaqData && safeFaqData.map((item, index) => (
              <AccordionItem 
                key={index} 
                question={item.q} 
                answer={item.a} 
                isOpen={activeIndex === index} 
                onClick={() => handleFAQClick(index)} 
              />
            ))}
          </div>
          <button onClick={() => handleNavClick('contactpage')} className="block mt-10 text-center text-yellow-500 font-semibold hover:text-yellow-400 transition mx-auto flex items-center justify-center">
            <i className="fas fa-search mr-2"></i>
            Check More Questions Now 
            <ArrowRightIcon className="ml-2" />
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            <i className="fas fa-rocket text-yellow-500 mr-4"></i>
            Ready to Start Your Business in UAE?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            <i className="fas fa-hand-point-right text-yellow-500 mr-2"></i>
            Let Posh Consultants guide you through every step of the business setup process. From company formation to licensing and beyond, we're here to make your entrepreneurial journey seamless.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => handleNavClick('contactpage')}
              className="inline-flex items-center gap-3 px-10 py-4 bg-yellow-500 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-yellow-400 transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-2 border-yellow-500"
            >
              <CalendarIcon />
              Schedule Consultation
            </button>
            <button 
              onClick={() => handleNavClick('contactpage')}
              className="inline-flex items-center gap-3 px-10 py-4 border-2 border-yellow-500 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-yellow-500 hover:text-white transition duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <PhoneIcon />
              Call Us Now
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default BusinessSetupPage;