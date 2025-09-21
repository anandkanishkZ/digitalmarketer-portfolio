import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  updatePassword, 
  updateEmail, 
  reauthenticateWithCredential, 
  EmailAuthProvider,
  sendEmailVerification
} from 'firebase/auth';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  User,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Shield,
  AlertTriangle,
  CheckCircle,
  Loader,
  Key,
  RefreshCw
} from 'lucide-react';

const AdminSettings: React.FC = () => {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  
  // Form states
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    newEmail: ''
  });

  // UI states
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  
  const [loading, setLoading] = useState({
    password: false,
    email: false
  });
  
  const [messages, setMessages] = useState({
    password: { type: '', text: '' },
    email: { type: '', text: '' }
  });

  const [activeTab, setActiveTab] = useState<'password' | 'email' | 'profile'>('password');

  // Clear messages after 5 seconds
  const clearMessage = (type: 'password' | 'email') => {
    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [type]: { type: '', text: '' }
      }));
    }, 5000);
  };

  // Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Toggle password visibility
  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  // Reauthenticate user
  const reauthenticateUser = async (password: string) => {
    if (!user || !user.email) throw new Error('User not found');
    
    const credential = EmailAuthProvider.credential(user.email, password);
    await reauthenticateWithCredential(user, credential);
  };

  // Handle password change
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(prev => ({ ...prev, password: true }));
    setMessages(prev => ({ ...prev, password: { type: '', text: '' } }));

    try {
      // Validation
      if (formData.newPassword.length < 6) {
        throw new Error('New password must be at least 6 characters long');
      }
      
      if (formData.newPassword !== formData.confirmPassword) {
        throw new Error('New passwords do not match');
      }

      if (formData.currentPassword === formData.newPassword) {
        throw new Error('New password must be different from current password');
      }

      // Reauthenticate user
      await reauthenticateUser(formData.currentPassword);
      
      // Update password
      await updatePassword(user, formData.newPassword);
      
      setMessages(prev => ({
        ...prev,
        password: { type: 'success', text: 'Password updated successfully!' }
      }));
      
      // Clear form
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      
      clearMessage('password');
      
    } catch (error: any) {
      let errorMessage = 'Failed to update password';
      
      if (error.code === 'auth/wrong-password') {
        errorMessage = 'Current password is incorrect';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'New password is too weak';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessages(prev => ({
        ...prev,
        password: { type: 'error', text: errorMessage }
      }));
      
      clearMessage('password');
    } finally {
      setLoading(prev => ({ ...prev, password: false }));
    }
  };

  // Handle email change
  const handleEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(prev => ({ ...prev, email: true }));
    setMessages(prev => ({ ...prev, email: { type: '', text: '' } }));

    try {
      // Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.newEmail)) {
        throw new Error('Please enter a valid email address');
      }

      if (formData.newEmail === user.email) {
        throw new Error('New email must be different from current email');
      }

      // Reauthenticate user
      await reauthenticateUser(formData.currentPassword);
      
      // Update email
      await updateEmail(user, formData.newEmail);
      
      // Send verification email
      await sendEmailVerification(user);
      
      setMessages(prev => ({
        ...prev,
        email: { 
          type: 'success', 
          text: 'Email updated successfully! Please check your new email for verification.' 
        }
      }));
      
      // Clear form
      setFormData(prev => ({
        ...prev,
        newEmail: '',
        currentPassword: ''
      }));
      
      clearMessage('email');
      
    } catch (error: any) {
      let errorMessage = 'Failed to update email';
      
      if (error.code === 'auth/wrong-password') {
        errorMessage = 'Current password is incorrect';
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already in use by another account';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessages(prev => ({
        ...prev,
        email: { type: 'error', text: errorMessage }
      }));
      
      clearMessage('email');
    } finally {
      setLoading(prev => ({ ...prev, email: false }));
    }
  };

  // Send email verification
  const handleSendVerification = async () => {
    if (!user) return;
    
    try {
      await sendEmailVerification(user);
      setMessages(prev => ({
        ...prev,
        email: { type: 'success', text: 'Verification email sent!' }
      }));
      clearMessage('email');
    } catch (error) {
      setMessages(prev => ({
        ...prev,
        email: { type: 'error', text: 'Failed to send verification email' }
      }));
      clearMessage('email');
    }
  };

  const tabs = [
    { id: 'password', label: 'Password', icon: Lock },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className={`text-3xl font-bold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Admin Settings
        </h1>
        <p className={`mt-2 ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Manage your admin account settings and security preferences
        </p>
      </div>

      {/* Tabs */}
      <div className={`border-b ${
        isDarkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                  activeTab === tab.id
                    ? isDarkMode
                      ? 'border-blue-400 text-blue-400'
                      : 'border-blue-500 text-blue-600'
                    : isDarkMode
                      ? 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'password' && (
          <div className={`rounded-lg shadow-sm p-6 border ${
            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className={`p-2 rounded-lg ${
                isDarkMode ? 'bg-blue-900' : 'bg-blue-100'
              }`}>
                <Lock className={`w-5 h-5 ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`} />
              </div>
              <div>
                <h2 className={`text-xl font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Change Password
                </h2>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Update your account password for better security
                </p>
              </div>
            </div>

            {/* Password Change Form */}
            <form onSubmit={handlePasswordChange} className="space-y-4">
              {/* Current Password */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Current Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? 'text' : 'password'}
                    required
                    value={formData.currentPassword}
                    onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                      isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    } focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                    placeholder="Enter your current password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('current')}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    required
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                      isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    } focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                    placeholder="Enter new password (min. 6 characters)"
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('new')}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                      isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    } focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                    placeholder="Confirm your new password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirm')}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Password Message */}
              {messages.password.text && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex items-center space-x-2 p-3 rounded-lg ${
                    messages.password.type === 'success'
                      ? isDarkMode
                        ? 'bg-green-900/50 border border-green-700 text-green-400'
                        : 'bg-green-50 border border-green-200 text-green-700'
                      : isDarkMode
                        ? 'bg-red-900/50 border border-red-700 text-red-400'
                        : 'bg-red-50 border border-red-200 text-red-700'
                  }`}
                >
                  {messages.password.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">{messages.password.text}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading.password || !formData.currentPassword || !formData.newPassword || !formData.confirmPassword}
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  loading.password || !formData.currentPassword || !formData.newPassword || !formData.confirmPassword
                    ? isDarkMode
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                {loading.password ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <Key className="w-5 h-5" />
                    <span>Update Password</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'email' && (
          <div className={`rounded-lg shadow-sm p-6 border ${
            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className={`p-2 rounded-lg ${
                isDarkMode ? 'bg-green-900' : 'bg-green-100'
              }`}>
                <Mail className={`w-5 h-5 ${
                  isDarkMode ? 'text-green-400' : 'text-green-600'
                }`} />
              </div>
              <div>
                <h2 className={`text-xl font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Change Email Address
                </h2>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Update your account email address
                </p>
              </div>
            </div>

            {/* Current Email Info */}
            <div className={`p-4 rounded-lg mb-6 ${
              isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Current Email
                  </p>
                  <p className={`font-medium ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {user?.email}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {user?.emailVerified ? (
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs">Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1 text-yellow-600">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-xs">Unverified</span>
                      </div>
                      <button
                        onClick={handleSendVerification}
                        className="text-xs px-2 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Verify
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Email Change Form */}
            <form onSubmit={handleEmailChange} className="space-y-4">
              {/* New Email */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  New Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.newEmail}
                  onChange={(e) => handleInputChange('newEmail', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                  } focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                  placeholder="Enter new email address"
                />
              </div>

              {/* Current Password for Email Change */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Current Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? 'text' : 'password'}
                    required
                    value={formData.currentPassword}
                    onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                      isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    } focus:ring-2 focus:ring-blue-500/20 focus:outline-none`}
                    placeholder="Enter your current password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('current')}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Email Message */}
              {messages.email.text && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex items-center space-x-2 p-3 rounded-lg ${
                    messages.email.type === 'success'
                      ? isDarkMode
                        ? 'bg-green-900/50 border border-green-700 text-green-400'
                        : 'bg-green-50 border border-green-200 text-green-700'
                      : isDarkMode
                        ? 'bg-red-900/50 border border-red-700 text-red-400'
                        : 'bg-red-50 border border-red-200 text-red-700'
                  }`}
                >
                  {messages.email.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">{messages.email.text}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading.email || !formData.newEmail || !formData.currentPassword}
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  loading.email || !formData.newEmail || !formData.currentPassword
                    ? isDarkMode
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                      : 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                {loading.email ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Updating Email...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    <span>Update Email</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className={`rounded-lg shadow-sm p-6 border ${
            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className={`p-2 rounded-lg ${
                isDarkMode ? 'bg-purple-900' : 'bg-purple-100'
              }`}>
                <User className={`w-5 h-5 ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-600'
                }`} />
              </div>
              <div>
                <h2 className={`text-xl font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Profile Information
                </h2>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  View and manage your profile details
                </p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${
                isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}>
                <h3 className={`font-medium mb-3 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Account Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      User ID
                    </p>
                    <p className={`font-mono text-sm ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-800'
                    }`}>
                      {user?.uid}
                    </p>
                  </div>
                  
                  <div>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Email
                    </p>
                    <p className={`font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {user?.email}
                    </p>
                  </div>
                  
                  <div>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Email Verified
                    </p>
                    <div className="flex items-center space-x-2">
                      {user?.emailVerified ? (
                        <div className="flex items-center space-x-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Yes</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1 text-yellow-600">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-sm font-medium">No</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Last Sign In
                    </p>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-800'
                    }`}>
                      {user?.metadata?.lastSignInTime 
                        ? new Date(user.metadata.lastSignInTime).toLocaleString()
                        : 'Unknown'
                      }
                    </p>
                  </div>
                  
                  <div>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Account Created
                    </p>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-800'
                    }`}>
                      {user?.metadata?.creationTime 
                        ? new Date(user.metadata.creationTime).toLocaleString()
                        : 'Unknown'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className={`p-4 rounded-lg border ${
                isDarkMode 
                  ? 'bg-blue-900/20 border-blue-700' 
                  : 'bg-blue-50 border-blue-200'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className={`w-5 h-5 ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                  <h3 className={`font-medium ${
                    isDarkMode ? 'text-blue-300' : 'text-blue-800'
                  }`}>
                    Security Recommendations
                  </h3>
                </div>
                <ul className={`text-sm space-y-1 ${
                  isDarkMode ? 'text-blue-200' : 'text-blue-700'
                }`}>
                  <li>• Change your password regularly (at least every 3 months)</li>
                  <li>• Use a strong, unique password for your admin account</li>
                  <li>• Keep your email address verified and secure</li>
                  <li>• Monitor account activity for any suspicious behavior</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminSettings;