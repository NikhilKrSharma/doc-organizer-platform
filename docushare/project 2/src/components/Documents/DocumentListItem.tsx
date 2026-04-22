import React, { useState } from 'react';
import { FileText, Image, Share2, Trash2, Tag, Eye, Edit3 } from 'lucide-react';
import { Document } from '../../types';
import { useDocuments } from '../../contexts/DocumentContext';
import { ShareModal } from './ShareModal';
import { EditDocumentModal } from './EditDocumentModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

interface DocumentListItemProps {
  document: Document;
}

export const DocumentListItem: React.FC<DocumentListItemProps> = ({ document }) => {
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
      <div className={`bg-white rounded-lg shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 group cursor-pointer ${
        isRecent 
          ? 'border border-blue-300 animate-glow' 
          : 'border border-gray-200 hover:border-blue-300'
      }`}>
        
        <div className="p-4">
          <div className="flex items-center space-x-4">
            {/* Thumbnail */}
            <div className="flex-shrink-0">
              {document.thumbnailUrl ? (
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={document.thumbnailUrl}
                    alt={document.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300">
                  {document.type === 'pdf' ? (
                    <FileText className="h-8 w-8 text-red-500 group-hover:scale-110 transition-transform duration-300" />
                  ) : (
                    <Image className="h-8 w-8 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                  )}
                </div>
              )}
            </div>

            {/* Document Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900 text-sm truncate mb-1 group-hover:text-blue-600 transition-colors duration-300">
                    {document.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-1 group-hover:text-gray-600 transition-colors duration-300">
                    {formatFileSize(document.size)} • {formatDate(document.uploadedAt)}
                  </p>
                  
                  {/* Tags - Minimal bottom margin */}
                  {document.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {document.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full group-hover:bg-blue-200 group-hover:scale-105 transition-all duration-300"
                        >
                          <Tag className="h-2 w-2 mr-1" />
                          {tag}
                        </span>
                      ))}
                      {document.tags.length > 3 && (
                        <span className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors duration-300">+{document.tags.length - 3} more</span>
                      )}
                    </div>
                  )}

                  {/* Share Status */}
                  {document.shareSettings && (
                    <div className="flex items-center space-x-2 text-xs">
                      <Share2 className="h-3 w-3 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-green-800 font-medium">Shared</span>
                      <span className="text-green-600">({document.shareSettings.accessType})</span>
                    </div>
                  )}
                </div>

                {/* Actions - Always visible */}
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => window.open(document.url, '_blank')}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 hover:scale-110 rounded-lg transition-all duration-200"
                    title="View document"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 hover:scale-110 rounded-lg transition-all duration-200"
                    title="Share document"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 hover:scale-110 rounded-lg transition-all duration-200"
                    title="Edit document"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="p-2 bg-red-50 text-red-500 hover:text-red-600 hover:bg-red-100 hover:scale-110 rounded-lg transition-all duration-200"
                    title="Delete document"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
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