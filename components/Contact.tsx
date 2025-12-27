
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-8 space-y-8">
      <header className="text-center">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-500">
          Welcome to Art & Craft with Asma!
        </h3>
      </header>
      
      <div className="text-center text-gray-300 space-y-4 max-w-3xl mx-auto">
        <p className="text-lg">
          Hello everyone! I'm Asma, the creative mind behind this app. It's wonderful to have you here! 👋
        </p>
        <p>
          You'll find lots of fun art projects, handmade gift ideas, and learning activities perfect for kids, parents, and beginners. I started this with a simple dream: to share my love for creating beautiful things with my hands.
        </p>
        <p>
          My mission is to teach creativity (<em>sikhana</em>) and help improve your skills, so you can easily learn right from your home (<em>ghar baithkar</em>).
        </p>
        <p className="font-semibold text-indigo-300 text-lg pt-2">
            Let's make something beautiful together. Your creative journey starts now! 🎨
        </p>
      </div>

      <div className="border-t border-gray-700 pt-6 text-center">
        <p className="text-gray-400">Have a question or want to share your creation? You can reach me at:</p>
        <div className="mt-2 inline-block bg-gray-900/50 text-indigo-400 px-4 py-2 rounded-lg font-mono">
          your email here
        </div>
      </div>
      
      <footer className="text-center pt-6 border-t border-gray-700">
        <p className="text-gray-400 italic mb-3">Thank you for being part of our creative family.</p>
        <p className="font-semibold text-gray-200">Create with Love ✨ — Asma</p>
      </footer>
    </div>
  );
};

export default Contact;
