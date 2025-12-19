// Breakpoint sizes (in pixels)
export const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400
};

// Media query helpers
export const mediaQueries = {
  xs: `@media (min-width: ${breakpoints.xs}px)`,
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  xxl: `@media (min-width: ${breakpoints.xxl}px)`,
  // Max width queries
  maxXs: `@media (max-width: ${breakpoints.sm - 0.02}px)`,
  maxSm: `@media (max-width: ${breakpoints.md - 0.02}px)`,
  maxMd: `@media (max-width: ${breakpoints.lg - 0.02}px)`,
  maxLg: `@media (max-width: ${breakpoints.xl - 0.02}px)`,
  maxXl: `@media (max-width: ${breakpoints.xxl - 0.02}px)`,
  // Range queries
  smOnly: `@media (min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.md - 0.02}px)`,
  mdOnly: `@media (min-width: ${breakpoints.md}px) and (max-width: ${breakpoints.lg - 0.02}px)`,
  lgOnly: `@media (min-width: ${breakpoints.lg}px) and (max-width: ${breakpoints.xl - 0.02}px)`,
  xlOnly: `@media (min-width: ${breakpoints.xl}px) and (max-width: ${breakpoints.xxl - 0.02}px)`,
};

// Helper function to check if current viewport matches a breakpoint
export const isViewport = (size) => {
  if (typeof window === 'undefined') return false;
  
  const width = window.innerWidth;
  
  switch (size) {
    case 'xs':
      return width >= breakpoints.xs && width < breakpoints.sm;
    case 'sm':
      return width >= breakpoints.sm && width < breakpoints.md;
    case 'md':
      return width >= breakpoints.md && width < breakpoints.lg;
    case 'lg':
      return width >= breakpoints.lg && width < breakpoints.xl;
    case 'xl':
      return width >= breakpoints.xl && width < breakpoints.xxl;
    case 'xxl':
      return width >= breakpoints.xxl;
    default:
      return false;
  }
};

// Get current breakpoint name
export const getCurrentBreakpoint = () => {
  if (typeof window === 'undefined') return 'xs';
  
  const width = window.innerWidth;
  
  if (width < breakpoints.sm) return 'xs';
  if (width < breakpoints.md) return 'sm';
  if (width < breakpoints.lg) return 'md';
  if (width < breakpoints.xl) return 'lg';
  if (width < breakpoints.xxl) return 'xl';
  return 'xxl';
};

// Hook to get current breakpoint
let resizeTimer;

export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = React.useState(getCurrentBreakpoint());

  React.useEffect(() => {
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setBreakpoint(getCurrentBreakpoint());
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return breakpoint;
};

// Responsive value generator
export const responsiveValue = (values, defaultValue) => {
  if (typeof window === 'undefined') return defaultValue || (Array.isArray(values) ? values[0] : values);
  
  const currentBreakpoint = getCurrentBreakpoint();
  const breakpointOrder = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs'];
  
  if (Array.isArray(values)) {
    // Handle array syntax: [xs, sm, md, lg, xl, xxl]
    const index = breakpointOrder.reverse().indexOf(currentBreakpoint);
    return values[Math.min(index, values.length - 1)] || defaultValue;
  } else if (typeof values === 'object' && values !== null) {
    // Handle object syntax: { sm: 'value', md: 'value' }
    for (let i = 0; i < breakpointOrder.length; i++) {
      const bp = breakpointOrder[i];
      if (values[bp] !== undefined && window.innerWidth >= breakpoints[bp]) {
        return values[bp];
      }
    }
    return defaultValue;
  }
  
  return values || defaultValue;
};
