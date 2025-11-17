import React, { useState } from 'react';
import { registerUser } from '../api'; // Import our new API function

// We now accept an onSignupSuccess prop to notify the parent on success
const SignupModal = ({ isOpen, onClose, onSignupSuccess }) => {
  // State for form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)
    setError(''); // Clear previous errors

    try {
      const message = await registerUser({ name, email, password });
      console.log('Registration successful:', message);
      onSignupSuccess(); // Notify the App component
    } catch (err) {
      console.error('Registration failed:', err.message);
      setError(err.message); // Display the error to the user
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
      <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl">&times;</button>
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
        
        {/* Pass the handleSubmit function to the form's onSubmit event */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2" htmlFor="signup-name">Name</label>
            <input 
              type="text" 
              id="signup-name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2" htmlFor="signup-email">Email</label>
            <input 
              type="email" 
              id="signup-email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-300 mb-2" htmlFor="signup-password">Password</label>
            <input 
              type="password" 
              id="signup-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-700 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          {/* Display error message if there is one */}
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-md transition duration-300">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupModal;