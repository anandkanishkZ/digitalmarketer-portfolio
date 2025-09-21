// Performance monitoring utilities
interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  entries?: PerformanceEntry[];
}

export const reportWebVitals = (onPerfEntry?: (metric: PerformanceMetric) => void) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then((vitals) => {
      if (vitals.onCLS) vitals.onCLS(onPerfEntry);
      if (vitals.onINP) vitals.onINP(onPerfEntry); // FID is deprecated, replaced with INP
      if (vitals.onFCP) vitals.onFCP(onPerfEntry);
      if (vitals.onLCP) vitals.onLCP(onPerfEntry);
      if (vitals.onTTFB) vitals.onTTFB(onPerfEntry);
    }).catch(() => {
      // Silently fail if web-vitals is not available
    });
  }
};

// Image loading performance helper
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

// Critical resource preloader
export const preloadCriticalResources = () => {
  // Preload critical fonts
  const fontLinks = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
  ];
  
  fontLinks.forEach(href => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    document.head.appendChild(link);
  });
};

// Performance observer for monitoring
export const observePerformance = () => {
  if ('PerformanceObserver' in window) {
    try {
      // Monitor Long Tasks
      const longTaskObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn('Long Task detected:', entry.duration + 'ms');
          }
        }
      });
      longTaskObserver.observe({ entryTypes: ['longtask'] });

      // Monitor Layout Shifts
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const layoutShift = entry as PerformanceEntry & { value: number };
          if (layoutShift.value > 0.1) {
            console.warn('Layout Shift detected:', layoutShift.value);
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

    } catch {
      // Silently fail if observers are not supported
    }
  }
};

// Memory usage monitoring
export const monitorMemory = () => {
  if ('memory' in performance) {
    const memory = (performance as Performance & { 
      memory: { 
        usedJSHeapSize: number; 
        totalJSHeapSize: number; 
        jsHeapSizeLimit: number; 
      } 
    }).memory;
    console.log('Memory usage:', {
      used: Math.round(memory.usedJSHeapSize / 1048576) + ' MB',
      total: Math.round(memory.totalJSHeapSize / 1048576) + ' MB',
      limit: Math.round(memory.jsHeapSizeLimit / 1048576) + ' MB'
    });
  }
};

// Bundle analysis helper
export const logBundleInfo = () => {
  console.log('Performance monitoring initialized');
  observePerformance();
  
  // Log initial performance metrics
  window.addEventListener('load', () => {
    setTimeout(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      console.log('Page Load Metrics:', {
        'DNS Lookup': navigation.domainLookupEnd - navigation.domainLookupStart,
        'TCP Connection': navigation.connectEnd - navigation.connectStart,
        'Request Time': navigation.responseStart - navigation.requestStart,
        'Response Time': navigation.responseEnd - navigation.responseStart,
        'DOM Processing': navigation.domComplete - navigation.responseEnd,
        'Total Load Time': navigation.loadEventEnd - navigation.fetchStart
      });
      
      monitorMemory();
    }, 0);
  });
};