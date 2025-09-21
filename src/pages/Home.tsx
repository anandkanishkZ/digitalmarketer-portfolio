import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import profileImage from '../assets/img/img1.jpg';
import profile2 from '../assets/img/img1 - Copy.png';
import {
  Search,
  Share2,
  Target,
  PenTool,
  Mail,
  BarChart3,
  Star,
  ArrowRight,
  Play,
  Award,
  Users,
  TrendingUp,
} from 'lucide-react';

const Home = () => {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const statsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const portfolioRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isServicesInView = useInView(servicesRef, { once: true });
  const isStatsInView = useInView(statsRef, { once: true });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true });
  const isPortfolioInView = useInView(portfolioRef, { once: true });
  const isCtaInView = useInView(ctaRef, { once: true });

  const services = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Boost your search engine rankings with proven SEO strategies and techniques.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build brand awareness and engage your audience across all social platforms.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'PPC Advertising',
      description: 'Drive targeted traffic and maximize ROI with strategic paid advertising.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'Create compelling content that converts visitors into loyal customers.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture leads and retain customers with personalized email campaigns.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Track performance and optimize campaigns with detailed analytics.',
      color: 'from-teal-500 to-green-500',
    },
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed', icon: Award },
    { number: '200+', label: 'Happy Clients', icon: Users },
    { number: '95%', label: 'Success Rate', icon: TrendingUp },
    { number: '5+', label: 'Years Experience', icon: Star },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      content: 'Shrawan transformed our digital presence completely. Our organic traffic increased by 300% within 6 months.',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop&crop=face',
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director, GrowthCorp',
      content: 'Professional, results-driven, and incredibly knowledgeable. Our ROI has never been better.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, EcoStyle',
      content: 'Shrawan\'s social media strategies helped us build a community of over 100k engaged followers.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=100&h=100&fit=crop&crop=face',
    },
  ];

  const portfolioItems = [
    {
      title: 'E-commerce Growth',
      category: 'SEO & PPC',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?w=400&h=300&fit=crop',
      result: '+400% Revenue',
    },
    {
      title: 'SaaS Platform Launch',
      category: 'Content Marketing',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=400&h=300&fit=crop',
      result: '10K+ Users',
    },
    {
      title: 'Local Business Growth',
      category: 'Local SEO',
      image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?w=400&h=300&fit=crop',
      result: '+250% Leads',
    },
    {
      title: 'Brand Awareness Campaign',
      category: 'Social Media',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?w=400&h=300&fit=crop',
      result: '1M+ Impressions',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section - Professional Corporate Style */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-100 dark:bg-purple-900/20 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Content Column */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                {/* Professional Badge */}
                <motion.div
                  className="inline-flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-full text-blue-700 dark:text-blue-300 text-sm font-medium mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Award className="w-4 h-4 mr-2" />
                  Certified Digital Marketing Professional
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <span className="text-gray-900 dark:text-white block mb-2">
                    Strategic Digital Marketing
                  </span>
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    That Delivers Results
                  </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Partner with a proven digital marketing expert to accelerate your business growth through data-driven strategies, innovative campaigns, and measurable ROI.
                </motion.p>

                {/* Key Benefits */}
                <motion.div
                  className="grid sm:grid-cols-3 gap-6 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">500+ Projects Delivered</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">95% Success Rate</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">5+ Years Experience</span>
                  </div>
                </motion.div>

                {/* Call to Action Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <Link to="/contact">
                    <motion.button
                      className="group inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Schedule Free Consultation
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </Link>

                  <Link to="/services">
                    <motion.button
                      className="group inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Play className="mr-2 w-5 h-5" />
                      View Case Studies
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Visual Column */}
            <div className="lg:col-span-5">
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              >
                {/* Professional Card Layout */}
                <div className="relative">
                  {/* Main Profile Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700">
                    <div className="text-center">
                      <div className="relative inline-block mb-6">
                        <img
                          src={profile2}
                          alt="Shrawan Yadav - Digital Marketing Expert"
                          className="w-32 h-32 object-cover rounded-full border-4 border-blue-100 dark:border-blue-900 shadow-lg"
                        />
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-800">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Shrawan Yadav</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4">Digital Marketing Strategist</p>
                      <div className="flex items-center justify-center space-x-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">(4.9/5 • 200+ reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Stats Cards */}
                  <motion.div
                    className="absolute -top-4 -left-4 bg-blue-600 text-white p-4 rounded-xl shadow-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">500+</div>
                      <div className="text-xs opacity-90">Projects</div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -right-4 bg-purple-600 text-white p-4 rounded-xl shadow-lg"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">95%</div>
                      <div className="text-xs opacity-90">Success Rate</div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 -right-8 bg-green-600 text-white p-3 rounded-xl shadow-lg"
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  >
                    <div className="text-center">
                      <TrendingUp className="w-6 h-6 mx-auto mb-1" />
                      <div className="text-xs opacity-90">Growth</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-6">Trusted by leading companies worldwide</p>
            <div className="flex items-center justify-center space-x-8 opacity-60 grayscale">
              <div className="text-2xl font-bold text-gray-400">Google</div>
              <div className="text-2xl font-bold text-gray-400">Meta</div>
              <div className="text-2xl font-bold text-gray-400">HubSpot</div>
              <div className="text-2xl font-bold text-gray-400">Shopify</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
              Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-gray-900 dark:text-white">Services that Drive </span>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Results</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive digital marketing solutions tailored to your business goals and target audience.
            </p>
            <div className="mt-6 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent max-w-2xl mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-8 shadow-sm hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="absolute inset-x-0 -top-px h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -inset-px rounded-2xl pointer-events-none bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-blue-500/[0.06] group-hover:via-blue-500/[0.03] group-hover:to-purple-500/[0.06] transition-colors duration-500"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-blue-600/10 ring-1 ring-blue-200 dark:ring-blue-800 text-blue-700 dark:text-blue-300 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                    <service.icon className="w-7 h-7 transition-transform duration-300 group-hover:rotate-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
  <section ref={statsRef} className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center text-white"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isStatsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <stat.icon className="w-8 h-8" />
                </motion.div>
                <motion.h3
                  className="text-4xl font-bold mb-2"
                  initial={{ opacity: 0 }}
                  animate={isStatsInView ? { opacity: 1 } : {}}
                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                >
                  {stat.number}
                </motion.h3>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isTestimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              What Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real results from real businesses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isTestimonialsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={portfolioRef} className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Portfolio of transformative campaigns
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isPortfolioInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-sm font-medium bg-blue-600 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold mt-2">{item.title}</h3>
                  <p className="text-green-400 font-semibold">{item.result}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Clean Professional */}
      <section ref={ctaRef} className="relative overflow-hidden py-24 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-black/10 blur-3xl"></div>
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.25)_0,rgba(255,255,255,0)_60%)]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur">
              Free 30‑min strategy session
            </div>
            <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Ready to accelerate your growth?
            </h2>
            <p className="mt-4 text-lg lg:text-xl text-white/90 max-w-3xl mx-auto">
              Get a tailored action plan to improve your acquisition, retention, and ROI—no obligations, no hard sell.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  className="group inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-blue-700 font-semibold shadow-lg shadow-black/10 hover:shadow-xl transition-all hover:-translate-y-0.5"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Schedule free consultation
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  className="inline-flex items-center justify-center rounded-lg border-2 border-white/60 px-8 py-4 text-white/90 font-semibold hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore services
                </motion.button>
              </Link>
            </div>

            <div className="mt-6 text-white/75 text-sm">No credit card required • No commitment</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;