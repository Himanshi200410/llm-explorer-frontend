import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ onLoginClick, onSignupClick, authToken, userEmail, onLogout, isDark, onThemeToggle }) => {
  return (
    <nav className={`border-b ${
      isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200 shadow-sm'
    }`}>
      <div className="flex items-center justify-between h-16 pl-0 pr-4">
        {/* Logo and Tagline - Left Side (Close Together) */}
        <div className="flex items-center space-x-3">
          <img 
            src="/logo.png" 
            alt="LLM Explorer Logo" 
            className="w-28 h-20 object-contain"
          />
          <p className={`text-lg font-light italic tracking-wide ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`} style={{ fontFamily: 'Poppins' }}>
            Explore, compare, and decode AI responses
          </p>
        </div>
        
        {/* Right Side - Theme Toggle and Auth Buttons */}
        <div className="flex items-center space-x-4">
          <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
          
          {authToken ? (
            <>
              <span className={isDark ? 'text-gray-300' : 'text-gray-200'}>
                Welcome, {userEmail}
              </span>
              <button 
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300 ease-in-out"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={onLoginClick}
                className={`font-semibold py-2 px-4 rounded-md transition duration-300 ease-in-out ${
                  isDark 
                    ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                Login
              </button>
              <button 
                onClick={onSignupClick}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300 ease-in-out"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;