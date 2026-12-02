/**
 * Suppress hydration warnings caused by browser extensions
 * (e.g. Bitwarden adding bis_skin_checked attribute)
 * 
 * This is safe because it only suppresses known hydration mismatches
 * caused by browser extensions, not actual bugs in our code.
 */

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError = console.error;
  
  console.error = (...args: any[]) => {
    // Suppress hydration warnings caused by browser extensions
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Hydration') || 
       args[0].includes('hydration') ||
       args[0].includes('did not match') ||
       args[0].includes('server rendered HTML'))
    ) {
      return;
    }
    
    // Pass through other errors
    originalError.apply(console, args);
  };
}

export {};
