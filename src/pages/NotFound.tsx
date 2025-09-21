import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import {
  Home,
  ArrowLeft,
  Search,
  Mail,
  ExternalLink,
  AlertTriangle,
  Compass,
  RefreshCw
} from 'lucide-react';

const NotFound: React.FC = () => {
  const { isDarkMode } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto text-center"
      >
        {/* 404 Illustration */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="mb-8"
        >
          <div className={`relative mx-auto w-64 h-64 rounded-full flex items-center justify-center ${
            isDarkMode
              ? 'bg-gradient-to-br from-blue-900 to-purple-900'
              : 'bg-gradient-to-br from-blue-100 to-purple-100'
          }`}>
            <div className={`absolute inset-4 rounded-full border-4 border-dashed ${
              isDarkMode ? 'border-blue-400' : 'border-blue-500'
            }`}></div>
            <div className="text-center">
              <h1 className={`text-6xl font-bold mb-2 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`}>
                404
              </h1>
              <AlertTriangle className={`w-12 h-12 mx-auto ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-500'
              }`} />
            </div>
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Page Not Found
          </h2>
          <p className={`text-lg mb-2 ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Oops! The page you're looking for doesn't exist.
          </p>
          <p className={`${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="space-y-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Go Home Button */}
            <Link
              to="/"
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
                isDarkMode
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Go Home</span>
            </Link>

            {/* Go Back Button */}
            <button
              onClick={() => window.history.back()}
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium border transition-all transform hover:scale-105 ${
                isDarkMode
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Go Back</span>
            </button>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants} className="mb-8">
          <h3 className={`text-lg font-semibold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { path: '/about', label: 'About', icon: Compass },
              { path: '/services', label: 'Services', icon: ExternalLink },
              { path: '/blog', label: 'Blog', icon: Search },
              { path: '/contact', label: 'Contact', icon: Mail }
            ].map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`group p-3 rounded-lg border transition-all hover:scale-105 ${
                    isDarkMode
                      ? 'border-gray-700 bg-gray-800 hover:bg-gray-700 hover:border-gray-600'
                      : 'border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`w-5 h-5 mx-auto mb-1 transition-colors ${
                    isDarkMode
                      ? 'text-gray-400 group-hover:text-blue-400'
                      : 'text-gray-500 group-hover:text-blue-600'
                  }`} />
                  <span className={`text-sm font-medium ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div
          variants={itemVariants}
          className={`p-6 rounded-lg border ${
            isDarkMode
              ? 'bg-gray-800/50 border-gray-700'
              : 'bg-white/50 border-gray-200'
          }`}
        >
          <div className="flex items-center justify-center space-x-2 mb-3">
            <RefreshCw className={`w-5 h-5 ${
              isDarkMode ? 'text-blue-400' : 'text-blue-600'
            }`} />
            <h3 className={`font-semibold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Still Need Help?
            </h3>
          </div>
          <p className={`text-sm mb-4 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            If you think this is a mistake, please contact us or try refreshing the page.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className={`inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact Support</span>
            </Link>
            <button
              onClick={() => window.location.reload()}
              className={`inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                isDarkMode
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh Page</span>
            </button>
          </div>
        </motion.div>

        {/* Footer Info */}
        <motion.div variants={itemVariants} className="mt-8">
          <p className={`text-xs ${
            isDarkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            Error Code: 404 | Page Not Found
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;