import React from 'react';
import { motion } from 'framer-motion';

// Base Skeleton Component
interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', animate = true }) => (
  <div 
    className={`bg-gray-200 dark:bg-gray-700 rounded ${animate ? 'animate-pulse' : ''} ${className}`}
  />
);

// Card Skeleton
export const CardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <motion.div 
    className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="space-y-4">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </motion.div>
);

// Stats Card Skeleton
export const StatsCardSkeleton: React.FC = () => (
  <motion.div 
    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-12 w-12 rounded-lg" />
    </div>
  </motion.div>
);

// Table Row Skeleton
export const TableRowSkeleton: React.FC<{ columns?: number }> = ({ columns = 5 }) => (
  <motion.tr 
    className="hover:bg-gray-50 dark:hover:bg-gray-700"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
  >
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="px-6 py-4 whitespace-nowrap">
        <Skeleton className={`h-4 ${i === 0 ? 'w-32' : i === columns - 1 ? 'w-20' : 'w-24'}`} />
      </td>
    ))}
  </motion.tr>
);

// Table Skeleton
export const TableSkeleton: React.FC<{ 
  headers: string[];
  rows?: number;
  className?: string;
}> = ({ headers, rows = 5, className = '' }) => (
  <motion.div 
    className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {headers.map((header, i) => (
              <th 
                key={i}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
          {Array.from({ length: rows }).map((_, i) => (
            <TableRowSkeleton key={i} columns={headers.length} />
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

// Post Card Skeleton
export const PostCardSkeleton: React.FC = () => (
  <motion.div 
    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="space-y-2 flex-1">
        <Skeleton className="h-5 w-3/4" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-8 w-8 rounded" />
        <Skeleton className="h-8 w-8 rounded" />
        <Skeleton className="h-8 w-8 rounded" />
      </div>
    </div>
    <Skeleton className="h-16 w-full" />
    <div className="mt-4 flex items-center justify-between">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
  </motion.div>
);

// Media Grid Skeleton
export const MediaGridSkeleton: React.FC<{ items?: number }> = ({ items = 12 }) => (
  <motion.div 
    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    {Array.from({ length: items }).map((_, i) => (
      <motion.div 
        key={i}
        className="relative group border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, delay: i * 0.05 }}
      >
        <Skeleton className="w-full h-28" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-2 right-2 flex gap-1">
            <Skeleton className="w-6 h-6 rounded" />
            <Skeleton className="w-6 h-6 rounded" />
          </div>
        </div>
      </motion.div>
    ))}
  </motion.div>
);

// Comment Card Skeleton
export const CommentCardSkeleton: React.FC = () => (
  <motion.div 
    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="space-y-1">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-3/4" />
    <div className="mt-3 flex gap-2">
      <Skeleton className="h-6 w-16 rounded" />
      <Skeleton className="h-6 w-16 rounded" />
      <Skeleton className="h-6 w-16 rounded" />
    </div>
  </motion.div>
);

// Category Card Skeleton
export const CategoryCardSkeleton: React.FC = () => (
  <motion.div 
    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="space-y-2 flex-1">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-8 w-8 rounded" />
        <Skeleton className="h-8 w-8 rounded" />
      </div>
    </div>
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-2/3" />
    <div className="mt-4 flex items-center justify-between">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-6 w-12 rounded-full" />
    </div>
  </motion.div>
);

// Overview Grid Skeleton
export const OverviewSkeleton: React.FC = () => (
  <motion.div 
    className="space-y-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <StatsCardSkeleton key={i} />
      ))}
    </div>

    {/* Recent Activity */}
    <div className="grid lg:grid-cols-2 gap-6">
      <CardSkeleton />
      <CardSkeleton />
    </div>
  </motion.div>
);

// Form Skeleton
export const FormSkeleton: React.FC<{ fields?: number }> = ({ fields = 5 }) => (
  <motion.div 
    className="space-y-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    {Array.from({ length: fields }).map((_, i) => (
      <div key={i} className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full rounded-md" />
      </div>
    ))}
    <div className="flex gap-3 pt-4">
      <Skeleton className="h-10 w-20 rounded-md" />
      <Skeleton className="h-10 w-20 rounded-md" />
    </div>
  </motion.div>
);

// Loading Spinner with Text
export const LoadingSpinner: React.FC<{ 
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ 
  text = 'Loading...', 
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <motion.div 
      className={`flex items-center justify-center gap-3 text-gray-600 dark:text-gray-300 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div 
        className={`border-2 border-blue-500 border-t-transparent rounded-full animate-spin ${sizeClasses[size]}`} 
      />
      <span className="text-sm font-medium">{text}</span>
    </motion.div>
  );
};

// Full Page Loading
export const FullPageLoading: React.FC<{ text?: string }> = ({ text = 'Loading Dashboard...' }) => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
    <LoadingSpinner text={text} size="lg" />
  </div>
);

// Grid Skeleton Wrapper
export const GridSkeleton: React.FC<{
  children: React.ReactNode;
  columns?: string;
  gap?: string;
  className?: string;
}> = ({ 
  children, 
  columns = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  gap = 'gap-6',
  className = ''
}) => (
  <motion.div 
    className={`grid ${columns} ${gap} ${className}`}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3, staggerChildren: 0.1 }}
  >
    {children}
  </motion.div>
);

export default Skeleton;
