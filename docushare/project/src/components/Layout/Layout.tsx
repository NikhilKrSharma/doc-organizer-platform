import React from 'react';
import { Header } from './Header';
import { InteractiveShapes } from './InteractiveShapes';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Interactive Background Shapes */}
      <InteractiveShapes />
      
      {/* Background Graphics */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs - Enhanced visibility */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/3 -left-32 w-64 h-64 bg-gradient-to-br from-indigo-400/25 to-blue-600/25 rounded-full blur-2xl animate-pulse-slow delay-1000"></div>
        <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-2xl animate-pulse-slow delay-2000"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 right-1/3 w-32 h-32 border border-blue-200/40 rounded-lg rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-24 border border-purple-200/30 rounded-full animate-bounce-slow"></div>
        
        {/* Floating Dots - Enhanced visibility */}
        <div className="absolute top-20 left-1/3 w-2 h-2 bg-blue-400/60 rounded-full animate-float"></div>
        <div className="absolute top-1/2 right-1/5 w-3 h-3 bg-purple-400/50 rounded-full animate-float delay-500"></div>
        <div className="absolute bottom-1/4 left-1/5 w-1.5 h-1.5 bg-indigo-400/70 rounded-full animate-float delay-1000"></div>
        <div className="absolute top-3/4 right-1/3 w-2.5 h-2.5 bg-pink-400/40 rounded-full animate-float delay-1500"></div>
        
        {/* Grid Pattern - Enhanced visibility */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
      
      <Header />
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};