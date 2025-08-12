import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center px-6 py-12">
      
      {/* Page Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 font-serif text-center mb-6">
        About Us
      </h1>

      {/* Intro Text */}
      <p className="text-gray-700 text-center max-w-3xl mb-12 text-base sm:text-lg">
        Welcome to <span className="font-bold text-yellow-700">TAJ Blogs</span> — a space where ideas, creativity, and knowledge meet. 
        Our mission is to bring you engaging stories, insightful articles, and helpful resources that inspire and inform.
      </p>

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
        
        {/* Our Story */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            TAJ Blogs started with a passion for writing and sharing ideas with the world. 
            We believe in the power of words to connect, inspire, and bring change. 
            What began as a small personal blog has grown into a platform where diverse voices share unique perspectives.
          </p>
        </div>

        {/* Our Mission */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is simple — to create high-quality, meaningful content that resonates with our readers. 
            Whether it's personal growth, technology, lifestyle, or storytelling, we aim to deliver articles worth reading and sharing.
          </p>
        </div>
      </div>

      {/* Closing Line */}
      <p className="mt-12 text-gray-700 font-medium text-center max-w-2xl">
        Thank you for being a part of our journey. We hope you enjoy reading TAJ Blogs as much as we enjoy creating it.
      </p>
    </div>
  );
};

export default AboutUs;
