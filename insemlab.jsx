import React, { useState } from 'react';

// Main App component to center the counter
export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center font-sans">
      <Counter />
    </div>
  );
}

// The Counter component with state and styled buttons
function Counter() {
  // Initialize the counter state with a default value of 0
  const [count, setCount] = useState(0);

  // Function to increase the counter's value by 1
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Function to decrease the counter's value by 1
  const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  // Function to reset the counter's value to 0
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm w-full text-center">
      <h1 className="text-2xl font-bold text-gray-700 mb-2">React Counter</h1>
      <p className="text-gray-500 mb-6">Using the useState hook</p>
      
      {/* Display the current count */}
      <div className="text-7xl font-extrabold text-gray-900 my-8 tabular-nums">
        {count}
      </div>

      {/* Action buttons */}
      <div className="flex justify-center items-center space-x-4">
        {/* Decrement Button */}
        <button
          onClick={decrement}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
        >
          -
        </button>

        {/* Reset Button */}
        <button
          onClick={reset}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75"
        >
          Reset
        </button>

        {/* Increment Button */}
        <button
          onClick={increment}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
        >
          +
        </button>
      </div>
    </div>
  );
}

