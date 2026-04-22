import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FileText, Download, Eye, Clock } from 'lucide-react';
import { useDocuments } from '../contexts/DocumentContext';
import { Document } from '../types';

export const SharedDocumentPage: React.FC = () => {
  const { shareId } = useParams<{ shareId: string }>();
  const { getSharedDocument } = useDocuments();
  const [document, setDocument] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (shareId) {
      const sharedDoc = getSharedDocument(shareId);
      if (sharedDoc) {
        setDocument(sharedDoc);
      } else {
        setError('Document not found or link has expired');
      }
    }
    setLoading(false);
  }, [shareId, getSharedDocument]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading document...</p>
        </div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="h-12 w-12 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Document Not Found</h1>
          <p className="text-gray-600 mb-4">
            {error || 'This document may have been removed or the link may have expired.'}
          </p>
        </div>
      </div>
    );
  }

  const shareSettings = document.shareSettings;
  const isExpired = shareSettings?.expiresAt && new Date() > shareSettings.expiresAt;
  const hasReachedMaxViews = shareSettings?.maxViews && shareSettings.currentViews >= shareSettings.maxViews;

  if (isExpired || hasReachedMaxViews) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-12 w-12 text-orange-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Expired</h1>
          <p className="text-gray-600">
            {isExpired ? 'This shared link has expired.' : 'This document has reached its maximum view limit.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">DocuShare</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Shared Document</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {document.type === 'pdf' ? (
                  <FileText className="h-8 w-8 text-red-500" />
                ) : (
                  <FileText className="h-8 w-8 text-green-500" />
                )}
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{document.name}</h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{document.type.toUpperCase()}</span>
                    <span>•</span>
                    <span>{Math.round(document.size / 1024)} KB</span>
                    {shareSettings && (
                      <>
                        <span>•</span>
                        <span className="capitalize">{shareSettings.accessType} access</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.open(document.url, '_blank')}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  <span>View</span>
                </button>
                {shareSettings?.accessType !== 'view-once' && (
                  <button
                    onClick={() => window.open(document.url, '_blank')}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                )}
              </div>
            </div>
            
            {shareSettings?.expiresAt && (
              <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-800">
                  <Clock className="h-4 w-4 inline mr-1" />
                  This link expires on {new Date(shareSettings.expiresAt).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          <div className="p-6">
            {document.thumbnailUrl && (
              <div className="mb-6">
                <img
                  src={document.thumbnailUrl}
                  alt={document.name}
                  className="max-w-full h-auto rounded-lg shadow-sm border border-gray-200"
                />
              </div>
            )}

            {document.extractedText && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Extracted Text</h3>
                <div className="prose prose-sm max-w-none text-gray-700">
                  <p className="whitespace-pre-wrap">{document.extractedText}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};