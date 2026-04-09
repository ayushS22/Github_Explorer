import { useState } from "react"; 
// Import useState hook from React to manage state

const SearchBar = ({ onSearch }) => { 
  // SearchBar is a functional component
  // It receives a prop called onSearch (a function from parent)

  const [input, setInput] = useState(""); 
  // Create state variable 'input' to store user input
  // setInput is used to update the input value
  // Initial value is empty string ""

  const handleChange = (e) => { 
    // Function runs whenever user types in input box

    const value = e.target.value; 
    // Get current value from input field

    setInput(value); 
    // Update state with new input value

    onSearch(value); 
    // Call parent function and pass input value
    // This is used to trigger search logic in parent component
  };

  return (
    <input
      type="text" 
      // Input field of type text

      placeholder="Search GitHub users..." 
      // Placeholder text shown inside input

      value={input} 
      // Bind input field with state (controlled component)

      onChange={handleChange} 
      // Call handleChange function whenever user types
    />
  );
};

export default SearchBar; 
// Export component so it can be used in other files