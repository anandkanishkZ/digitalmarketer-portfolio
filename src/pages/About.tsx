import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, TrendingUp, Users, Target, Zap, Quote } from 'lucide-react';
import profileImage from '../assets/img/img1.jpg';

const About = () => {
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const skillsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isTimelineInView = useInView(timelineRef, { once: true });
  const isSkillsInView = useInView(skillsRef, { once: true });

  const timeline = [
    {
      year: '2019',
      title: 'Started Digital Marketing Journey',
      description: 'Began freelancing and helping small businesses establish their online presence.',
      icon: BookOpen,
    },
    {
      year: '2020',
      title: 'First Major Success',
      description: 'Helped an e-commerce client achieve 400% growth in organic traffic within 8 months.',
      icon: TrendingUp,
    },
    {
      year: '2021',
      title: 'Team Expansion',
      description: 'Built a team of specialists and started handling enterprise-level campaigns.',
      icon: Users,
    },
    {
      year: '2022',
      title: 'Industry Recognition',
      description: 'Won "Digital Marketing Expert of the Year" award from Marketing Excellence Awards.',
      icon: Award,
    },
    {
      year: '2023',
      title: 'Advanced Certifications',
      description: 'Completed advanced certifications in Google Analytics, Facebook Blueprint, and HubSpot.',
      icon: Target,
    },
    {
      year: '2024',
      title: 'Innovation Leader',
      description: 'Leading the adoption of AI-driven marketing strategies for maximum efficiency.',
      icon: Zap,
    },
  ];

  const skills = [
    { name: 'SEO & Content Strategy', level: 95 },
    { name: 'PPC & Paid Advertising', level: 92 },
    { name: 'Social Media Marketing', level: 88 },
    { name: 'Email Marketing', level: 90 },
    { name: 'Analytics & Data Analysis', level: 94 },
    { name: 'Marketing Automation', level: 85 },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section - Professional Profile */}
      <section ref={heroRef} className="relative overflow-hidden py-20 bg-white dark:bg-gray-900">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-16 h-80 w-80 rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-100 dark:bg-purple-900/20 blur-3xl"></div>
          <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-5">
                About
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="text-gray-900 dark:text-white">Shrawan Yadav</span>
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Digital Marketing Expert</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl">
                A results-driven strategist with 5+ years of experience helping brands grow through SEO, PPC, content, and data-led campaigns. I build systems that scale.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">200+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Clients</div>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-center col-span-2 sm:col-span-1">
                  <div className="text-2xl font-bold text-green-600">95%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Success</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-blue-500/10 blur-2xl"></div>
                <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-xl">
                  <img
                    src={profileImage}
                    alt="Shrawan Yadav portrait"
                    className="w-full rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-3 right-8 rounded-xl bg-blue-600 text-white px-4 py-2 shadow-lg">
                    5+ Years Experience
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isTimelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">Timeline</div>
            <h2 className="text-4xl font-bold mb-3 text-gray-900 dark:text-white">My Journey</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">From startup enthusiast to digital marketing expert</p>
            <div className="mt-6 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent max-w-xl mx-auto"></div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative flex items-center mb-12 last:mb-0"
                initial={{ opacity: 0, x: -30 }}
                animate={isTimelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white dark:bg-gray-800 ring-2 ring-blue-200 dark:ring-blue-800 flex items-center justify-center shadow-sm z-10">
                  <item.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-8 flex-1 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-2">
                    <span className="text-xl font-semibold text-blue-600 mr-4">{item.year}</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isSkillsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">Skills</div>
            <h2 className="text-4xl font-bold mb-3 text-gray-900 dark:text-white">Expertise & Skills</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">Mastering the art and science of digital marketing</p>
            <div className="mt-6 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent max-w-xl mx-auto"></div>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm"
                initial={{ opacity: 0, y: 40 }}
                animate={isSkillsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="text-sm font-medium text-blue-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                    initial={{ width: 0 }}
                    animate={isSkillsInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.5, delay: index * 0.2 + 0.5, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement - Professional Glassmorphism */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800">
        {/* Soft lighting and pattern */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-black/10 blur-3xl"></div>
          <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur mb-4">Mission</div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">My Mission</h2>

            {/* Glass card with gradient border glow */}
            <div className="relative mx-auto max-w-3xl">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-white/40 via-white/10 to-transparent opacity-60"></div>
              <blockquote className="relative rounded-2xl border border-white/20 bg-white/10 p-8 sm:p-10 text-white/90 backdrop-blur-xl ring-1 ring-white/10 shadow-2xl">
                <div className="absolute -top-4 -left-4 sm:-top-5 sm:-left-5 h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg">
                  <Quote className="h-5 w-5 sm:h-6 sm:w-6 text-white/90" />
                </div>
                <p className="text-xl lg:text-2xl leading-relaxed italic">
                  "To empower businesses with innovative digital marketing strategies that not only drive growth but create lasting connections with their audiences. I believe in the power of data-driven decisions, creative storytelling, and authentic brand experiences to transform businesses in the digital age."
                </p>
              </blockquote>
            </div>

            <div className="mt-8 text-white/80 text-sm">Data-led • Outcome-focused • Customer-first</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;