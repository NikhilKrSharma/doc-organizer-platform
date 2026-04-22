import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { RegisterForm } from '../components/Auth/RegisterForm';
import { InteractiveShapes } from '../components/Layout/InteractiveShapes';

export const RegisterPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Interactive Background Shapes */}
      <InteractiveShapes />
      
      {/* Background Graphics */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/3 -left-32 w-64 h-64 bg-gradient-to-br from-indigo-400/25 to-blue-600/25 rounded-full blur-2xl animate-pulse-slow delay-1000"></div>
        <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-2xl animate-pulse-slow delay-2000"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 right-1/3 w-32 h-32 border border-blue-200/40 rounded-lg rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-24 border border-purple-200/30 rounded-full animate-bounce-slow"></div>
        
        {/* Floating Dots */}
        <div className="absolute top-20 left-1/3 w-2 h-2 bg-blue-400/60 rounded-full animate-float"></div>
        <div className="absolute top-1/2 right-1/5 w-3 h-3 bg-purple-400/50 rounded-full animate-float delay-500"></div>
        <div className="absolute bottom-1/4 left-1/5 w-1.5 h-1.5 bg-indigo-400/70 rounded-full animate-float delay-1000"></div>
        <div className="absolute top-3/4 right-1/3 w-2.5 h-2.5 bg-pink-400/40 rounded-full animate-float delay-1500"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center space-x-2">
          <FileText className="h-12 w-12 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">DocuShare</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Start sharing documents securely
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-white/20">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};