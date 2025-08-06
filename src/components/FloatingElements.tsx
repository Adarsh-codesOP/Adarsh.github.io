import React from 'react';

const FloatingElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full animate-float-slow"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-teal-500/10 rounded-lg rotate-45 animate-float-medium"></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-purple-500/10 rounded-full animate-float-fast"></div>
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-pink-500/10 rounded-lg animate-float-slow"></div>
      <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-yellow-500/10 rounded-full animate-float-medium"></div>
      <div className="absolute top-3/4 right-1/4 w-14 h-14 bg-green-500/10 rounded-lg rotate-12 animate-float-fast"></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-gradient-to-r from-teal-600/20 to-blue-600/20 rounded-full blur-xl animate-pulse-slower"></div>
    </div>
  );
};

export default FloatingElements;