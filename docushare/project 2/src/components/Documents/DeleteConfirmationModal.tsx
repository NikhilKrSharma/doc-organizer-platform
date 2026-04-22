import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Calculator, Trash2, Shield } from 'lucide-react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  documentName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  documentName,
  onConfirm,
  onCancel,
}) => {
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathQuestion, setMathQuestion] = useState({ num1: 0, num2: 0, answer: 0 });
  const [isCorrect, setIsCorrect] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Generate random math question
  const generateMathQuestion = () => {
    const num1 = Math.floor(Math.random() * 50) + 10; // 10-59
    const num2 = Math.floor(Math.random() * 50) + 10; // 10-59
    const answer = num1 + num2;
    
    setMathQuestion({ num1, num2, answer });
    setMathAnswer('');
    setIsCorrect(false);
    setShowError(false);
  };

  // Generate new question when modal opens
  useEffect(() => {
    if (isOpen) {
      generateMathQuestion();
    }
  }, [isOpen]);

  // Check answer when user types
  useEffect(() => {
    if (mathAnswer) {
      const userAnswer = parseInt(mathAnswer);
      if (userAnswer === mathQuestion.answer) {
        setIsCorrect(true);
        setShowError(false);
      } else if (mathAnswer.length >= mathQuestion.answer.toString().length) {
        setIsCorrect(false);
        setShowError(true);
      } else {
        setIsCorrect(false);
        setShowError(false);
      }
    } else {
      setIsCorrect(false);
      setShowError(false);
    }
  }, [mathAnswer, mathQuestion.answer]);

  const handleConfirm = async () => {
    if (!isCorrect) {
      setShowError(true);
      return;
    }

    setIsDeleting(true);
    
    // Simulate deletion process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onConfirm();
    setIsDeleting(false);
  };

  const handleCancel = () => {
    setMathAnswer('');
    setIsCorrect(false);
    setShowError(false);
    setIsDeleting(false);
    onCancel();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl max-w-md w-full border border-white/20 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="relative p-6 border-b border-gray-200/50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Confirm Deletion</h3>
              <p className="text-sm text-gray-600">This action cannot be undone</p>
            </div>
          </div>
          <button
            onClick={handleCancel}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:scale-110 transition-all duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Document Info */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <Trash2 className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm font-medium text-red-800">You are about to delete:</p>
                <p className="text-lg font-bold text-red-900 truncate">{documentName}</p>
              </div>
            </div>
          </div>

          {/* Security Verification */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Shield className="h-5 w-5 text-blue-600" />
              <h4 className="font-semibold text-blue-900">Security Verification</h4>
            </div>
            <p className="text-sm text-blue-700 mb-4">
              To prevent accidental deletion, please solve this math problem:
            </p>
            
            {/* Math Question */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Calculator className="h-6 w-6 text-blue-600" />
                <div className="text-2xl font-bold text-gray-900">
                  {mathQuestion.num1} + {mathQuestion.num2} = ?
                </div>
              </div>
              
              <div className="relative">
                <input
                  type="number"
                  value={mathAnswer}
                  onChange={(e) => setMathAnswer(e.target.value)}
                  placeholder="Enter your answer"
                  className={`w-full px-4 py-3 text-center text-xl font-bold border-2 rounded-lg transition-all duration-300 ${
                    isCorrect
                      ? 'border-green-500 bg-green-50 text-green-900 focus:ring-green-500'
                      : showError
                      ? 'border-red-500 bg-red-50 text-red-900 focus:ring-red-500 animate-shake'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                  }`}
                  disabled={isDeleting}
                />
                
                {/* Answer Status */}
                {isCorrect && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </div>
                )}
                
                {showError && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✗</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Error Message */}
              {showError && (
                <p className="text-red-600 text-sm mt-2 text-center animate-in slide-in-from-top-2 duration-300">
                  Incorrect answer. Please try again.
                </p>
              )}
              
              {/* Success Message */}
              {isCorrect && (
                <p className="text-green-600 text-sm mt-2 text-center animate-in slide-in-from-top-2 duration-300">
                  Correct! You can now proceed with deletion.
                </p>
              )}
            </div>
          </div>

          {/* Warning */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">Warning:</p>
                <p className="text-sm text-amber-700">
                  This document will be moved to the recycle bin and automatically deleted after 30 days.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-200/50 bg-gray-50/50 rounded-b-2xl">
          <div className="flex space-x-3">
            <button
              onClick={handleCancel}
              disabled={isDeleting}
              className="flex-1 px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!isCorrect || isDeleting}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                isCorrect && !isDeleting
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 hover:scale-105 hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isDeleting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Deleting...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Document</span>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};