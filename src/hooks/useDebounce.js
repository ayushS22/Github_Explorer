import { useState, useEffect } from "react";
// Import React hooks to manage state and side effects firstly

const useDebounce = (value, delay) => {
  // Custom hook that takes:
  // value → the input value we want to debounce
  // delay → time (in ms) to wait before updating

  const [debouncedValue, setDebouncedValue] = useState(value);
  // State to store the debounced (delayed) value
  // Initially same as input value

  useEffect(() => {
    // This effect runs whenever 'value' or 'delay' changes

    const timer = setTimeout(() => {
      setDebouncedValue(value);
      // After delay, update debounced value
    }, delay);

    return () => clearTimeout(timer);
    // Cleanup function:
    // If value changes before delay ends,
    // previous timer is cleared (prevents unnecessary updates)
    
  }, [value, delay]);
  // Dependency array → runs effect when value or delay changes

  return debouncedValue;
  // Return the debounced value to be used in components
};

export default useDebounce;
// Export custom hook for reuse
