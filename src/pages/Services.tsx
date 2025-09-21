import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Search,
  Share2,
  Target,
  PenTool,
  Mail,
  BarChart3,
  Check,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isServicesInView = useInView(servicesRef, { once: true });

  // packages are static; no local state needed

  const services = [
    {
      icon: Search,
      title: 'Search Engine Optimization',
      description: 'Comprehensive SEO strategies to improve your search rankings and organic visibility.',
      features: [
        'Technical SEO Audit & Optimization',
        'Keyword Research & Strategy',
        'On-Page & Off-Page Optimization',
        'Local SEO for Business Listings',
        'Content Strategy & Creation',
        'Performance Tracking & Reporting',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build brand awareness and engage your audience across all major social platforms.',
      features: [
        'Social Media Strategy Development',
        'Content Creation & Curation',
        'Community Management',
        'Influencer Partnerships',
        'Social Media Advertising',
        'Performance Analytics',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Pay-Per-Click Advertising',
      description: 'Strategic paid advertising campaigns that maximize ROI and drive qualified traffic.',
      features: [
        'Google Ads Management',
        'Facebook & Instagram Ads',
        'LinkedIn Advertising',
        'Campaign Strategy & Setup',
        'Ad Copy & Creative Development',
        'Conversion Tracking & Optimization',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'Create compelling content that attracts, engages, and converts your target audience.',
      features: [
        'Content Strategy Development',
        'Blog Writing & Management',
        'Video Content Creation',
        'Infographic Design',
        'Content Distribution',
        'Performance Measurement',
      ],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture leads and retain customers with personalized email campaigns.',
      features: [
        'Email Campaign Strategy',
        'List Building & Segmentation',
        'Automated Email Sequences',
        'Newsletter Design & Creation',
        'A/B Testing & Optimization',
        'Performance Analytics',
      ],
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Track performance and optimize campaigns with detailed analytics and insights.',
      features: [
        'Google Analytics Setup',
        'Conversion Tracking',
        'Custom Dashboard Creation',
        'Monthly Performance Reports',
        'ROI Analysis & Insights',
        'Recommendation Strategies',
      ],
      color: 'from-teal-500 to-green-500',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
  <section ref={heroRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gray-900 dark:text-white">Digital Marketing</span>
              <br />
              <span className="text-blue-600 dark:text-blue-400">Services</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Comprehensive digital marketing solutions designed to grow your business, 
              increase your online presence, and drive measurable results.
            </p>
            <Link to="/contact">
              <motion.button
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Today
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              What I Offer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Full-service digital marketing solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="group bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-start space-x-6">
                  <div className={`flex-shrink-0 w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                          <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
    </div>
  );
};

export default Services;