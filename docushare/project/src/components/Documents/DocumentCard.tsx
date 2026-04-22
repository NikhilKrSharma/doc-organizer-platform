import React, { useState } from 'react';
import { FileText, Image, Share2, Trash2, Tag, Eye, Edit3 } from 'lucide-react';
import { Document } from '../../types';
import { useDocuments } from '../../contexts/DocumentContext';
import { ShareModal } from './ShareModal';
import { EditDocumentModal } from './EditDocumentModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

interface DocumentCardProps {
  document: Document;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document }) => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { deleteDocument } = useDocuments();

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  const handleDelete = () => {
    deleteDocument(document.id);
    setShowDeleteModal(false);
  };

  // Check if document was uploaded in the last 7 days
  const isRecentlyUploaded = () => {
    const now = new Date();
    const uploadDate = new Date(document.uploadedAt);
    const daysDifference = (now.getTime() - uploadDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysDifference <= 7;
  };

  const isRecent = isRecentlyUploaded();

  return (
    <>
      <div className={`bg-white rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col h-full group cursor-pointer ${
        isRecent 
          ? 'border border-blue-300 animate-glow' 
          : 'border border-gray-200 hover:border-blue-300'
      }`}>
        
        <div className="p-6 flex-1 flex flex-col">
          {/* Header with document info and actions */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              {document.type === 'pdf' ? (
                <FileText className="h-8 w-8 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
              ) : (
                <Image className="h-8 w-8 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 text-sm truncate group-hover:text-blue-600 transition-colors duration-300">
                  {document.name}
                </h3>
                <p className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                  {formatFileSize(document.size)} • {formatDate(document.uploadedAt)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 flex-shrink-0">
              <button
                onClick={() => setShowEditModal(true)}
                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 hover:scale-110 rounded transition-all duration-200"
                title="Edit document"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="p-1 bg-red-50 text-red-500 hover:text-red-600 hover:bg-red-100 hover:scale-110 rounded transition-all duration-200"
                title="Delete document"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Thumbnail */}
          {document.thumbnailUrl && (
            <div className="mb-3 aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={document.thumbnailUrl}
                alt={document.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          )}

          {/* Tags - Minimal bottom margin */}
          {document.tags.length > 0 && (
            <div className="mb-1">
              <div className="flex flex-wrap gap-1">
                {document.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full group-hover:bg-blue-200 group-hover:scale-105 transition-all duration-300"
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share Status */}
          {document.shareSettings && (
            <div className="mt-auto p-3 bg-green-50 border border-green-200 rounded-lg group-hover:bg-green-100 group-hover:border-green-300 transition-all duration-300">
              <div className="flex items-center space-x-2">
                <Share2 className="h-4 w-4 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm font-medium text-green-800">Shared</span>
                <span className="text-xs text-green-600">
                  {document.shareSettings.accessType} access
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons - Always visible at bottom */}
        <div className="px-6 pb-6 pt-3">
          <div className="flex space-x-2">
            <button
              onClick={() => window.open(document.url, '_blank')}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm font-medium"
            >
              <Eye className="h-4 w-4" />
              <span>View</span>
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm font-medium"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {showShareModal && (
        <ShareModal
          document={document}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {showEditModal && (
        <EditDocumentModal
          document={document}
          onClose={() => setShowEditModal(false)}
        />
      )}

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        documentName={document.name}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
};