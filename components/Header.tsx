
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
        Art & Craft with Asma
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
        Your personal AI assistant for creative crafting ideas and support.
      </p>
    </header>
  );
};
