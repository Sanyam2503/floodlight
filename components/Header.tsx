
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
        AI Floodlight Plan Generator
      </h1>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        Enter a website URL to automatically generate a strategic Floodlight marketing plan using Gemini.
      </p>
    </header>
  );
};

export default Header;
