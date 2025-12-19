import React, { createContext, useContext, useEffect, useState } from 'react';
import { debounce } from 'lodash';

// Default breakpoints (matching Bootstrap's breakpoints)
const defaultBreakpoints = {
  xs: 0,      // Extra small devices (portrait phones, less than 576px)
  sm: 576,    // Small devices (landscape phones, 576px and up)
  md: 768,    // Medium devices (tablets, 768px and up)
  lg: 992,    // Large devices (desktops, 992px and up)
  xl: 1200,   // Extra large devices (large desktops, 1200px and up)
  xxl: 1400   // Extra extra large devices (larger desktops, 1400px and up)
};

// Create context
const ResponsiveContext = createContext({
  breakpoint: 'xs',
  isMobile: true,
  isTablet: false,
  isDesktop: false,
  isLargeDesktop: false,
  windowWidth: 0,
  windowHeight: 0,
  breakpoints: defaultBreakpoints
});

export const ResponsiveProvider = ({ children, customBreakpoints }) => {
  const [responsiveState, setResponsiveState] = useState({
    breakpoint: 'xs',
    isMobile: true,
    isTablet: false,
    isDesktop: false,
    isLargeDesktop: false,
    windowWidth: typeof window !== 'undefined' ? window.innerWidth : 0,
    windowHeight: typeof window !== 'undefined' ? window.innerHeight : 0,
    breakpoints: { ...defaultBreakpoints, ...customBreakpoints }
  });

  useEffect(() => {
    // Set initial breakpoint
    updateBreakpoint();

    // Add event listener for window resize
    const handleResize = debounce(() => {
      updateBreakpoint();
    }, 100);

    window.addEventListener('resize', handleResize);
    
    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      handleResize.cancel();
    };
  }, []);

  const updateBreakpoint = () => {
    if (typeof window === 'undefined') return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const { breakpoints } = responsiveState;
    
    let breakpoint = 'xs';
    let isMobile = true;
    let isTablet = false;
    let isDesktop = false;
    let isLargeDesktop = false;

    if (width >= breakpoints.xxl) {
      breakpoint = 'xxl';
      isMobile = false;
      isTablet = false;
      isDesktop = true;
      isLargeDesktop = true;
    } else if (width >= breakpoints.xl) {
      breakpoint = 'xl';
      isMobile = false;
      isTablet = false;
      isDesktop = true;
      isLargeDesktop = false;
    } else if (width >= breakpoints.lg) {
      breakpoint = 'lg';
      isMobile = false;
      isTablet = false;
      isDesktop = true;
      isLargeDesktop = false;
    } else if (width >= breakpoints.md) {
      breakpoint = 'md';
      isMobile = false;
      isTablet = true;
      isDesktop = false;
      isLargeDesktop = false;
    } else if (width >= breakpoints.sm) {
      breakpoint = 'sm';
      isMobile = true;
      isTablet = true;
      isDesktop = false;
      isLargeDesktop = false;
    } else {
      breakpoint = 'xs';
      isMobile = true;
      isTablet = false;
      isDesktop = false;
      isLargeDesktop = false;
    }

    setResponsiveState(prev => ({
      ...prev,
      breakpoint,
      isMobile,
      isTablet,
      isDesktop,
      isLargeDesktop,
      windowWidth: width,
      windowHeight: height
    }));
  };

  return (
    <ResponsiveContext.Provider value={responsiveState}>
      {children}
    </ResponsiveContext.Provider>
  );
};

export const useResponsive = () => {
  const context = useContext(ResponsiveContext);
  if (context === undefined) {
    throw new Error('useResponsive must be used within a ResponsiveProvider');
  }
  return context;
};

export default ResponsiveContext;
