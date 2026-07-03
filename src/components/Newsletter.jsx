import React from 'react';

export default function Newsletter() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    // Static behavior: just show a message without backend handling
    alert("Subscribed! (Static Mode)");
  };

  return (
    <div className="w-full h-auto py-8 gap-y-4 bg-[#EFF2F4] flex flex-col justify-center items-center px-4 text-center">
      <div className="flex flex-col justify-center items-center gap-1">
        <h1 className="text-[20px] font-semibold text-gray-800">
          Subscribe to our newsletter
        </h1>
        <p className="text-[12px] sm:text-[16px] text-gray-600 max-w-md">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>
      </div>

      {/* Changed to an actual form container */}
      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full justify-center items-center max-w-[400px]">
        
        {/* Input Wrapper Container */}
        <div className="relative flex items-center w-full max-w-[274px]">
          {/* Mail SVG Icon positioned absolutely inside the input bar */}
          <svg
            className="h-5 w-5 opacity-50 absolute left-3 text-gray-500 pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          
          <input 
            type="email" 
            placeholder="haroon@gmail.com" 
            required 
            className="w-full pl-10 pr-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <button 
          type="submit" 
          className="w-full sm:w-auto px-5 py-2 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium rounded-md text-sm"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}