import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Shield, Share2, Search, Upload, Users, CheckCircle, Star, ArrowRight, Zap, Lock, Cloud } from 'lucide-react';
import { InteractiveShapes } from '../components/Layout/InteractiveShapes';

export const LandingPage: React.FC = () => {
  const features = [
    {
      icon: Upload,
      title: 'Instant Upload & OCR',
      description: 'Drag, drop, and instantly extract text from PDFs and images with our advanced OCR technology. No waiting, no hassle.'
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Military-grade encryption, secure cloud storage, and compliance with GDPR, HIPAA, and SOC 2 standards.'
    },
    {
      icon: Share2,
      title: 'Smart Sharing Controls',
      description: 'Share with precision - set view-only, view-once, or edit permissions with expiration dates and view limits.'
    },
    {
      icon: Search,
      title: 'AI-Powered Search',
      description: 'Find any document instantly with intelligent search across content, tags, and metadata. Never lose a file again.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration with role-based access controls, activity tracking, and seamless team workflows.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Cloud-native architecture ensures instant access, real-time sync, and 99.9% uptime for your critical documents.'
    },
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: 'Save 10+ Hours Weekly',
      description: 'Eliminate time spent searching for documents and managing file versions'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Protect sensitive data with advanced encryption and access controls'
    },
    {
      icon: Cloud,
      title: 'Access Anywhere',
      description: 'Work from any device with seamless cloud synchronization'
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Operations Manager',
      company: 'TechCorp Inc.',
      content: 'DocuShare transformed our document workflow. We reduced file search time by 80% and improved team collaboration significantly.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Legal Director',
      company: 'LawFirm Partners',
      content: 'The security features and compliance standards make DocuShare perfect for handling sensitive legal documents.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Project Manager',
      company: 'Creative Agency',
      content: 'The smart sharing controls and real-time collaboration features have revolutionized how our team works together.',
      rating: 5
    },
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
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

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">DocuShare</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-300 px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 hover:shadow-lg transition-all duration-300 transform"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50/80 to-indigo-100/80 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4 mr-2" />
              Trusted by 50,000+ professionals worldwide
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              The Future of
              <span className="text-blue-600"> Document</span>
              <br />Management is Here
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform your document workflow with AI-powered search, military-grade security, 
              and seamless collaboration. Join thousands of teams who've revolutionized their productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/register"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 hover:scale-105 hover:shadow-xl transition-all duration-300 text-lg font-semibold transform flex items-center justify-center"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg border-2 border-blue-600 hover:bg-blue-50 hover:border-blue-700 hover:scale-105 hover:shadow-xl transition-all duration-300 text-lg font-semibold transform"
              >
                Sign In
              </Link>
            </div>
            
            {/* Social Proof */}
            <div className="flex items-center justify-center space-x-8 text-gray-500">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="ml-2 text-sm font-medium">4.9/5 from 2,000+ reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Teams Choose DocuShare
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50/80 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Teams
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage, secure, and collaborate on documents 
              in one intelligent platform.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-lg border border-gray-200 hover:shadow-xl hover:border-blue-300 hover:-translate-y-2 hover:scale-105 transition-all duration-300 group cursor-pointer bg-white/60 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loved by Professionals Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers say about their DocuShare experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-6 rounded-lg border border-gray-200 bg-white/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-blue-600">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600/90 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Document Workflow?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who've revolutionized their productivity with DocuShare. 
            Start your journey today - no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 hover:scale-105 hover:shadow-xl transition-all duration-300 text-lg font-semibold inline-flex items-center justify-center transform"
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 hover:scale-105 hover:shadow-xl transition-all duration-300 text-lg font-semibold inline-block transform"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/90 backdrop-blur-sm text-white py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <FileText className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold">DocuShare</span>
          </div>
          <div className="text-center text-gray-400">
            <p>&copy; 2025 DocuShare. All rights reserved. Transforming document management worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
