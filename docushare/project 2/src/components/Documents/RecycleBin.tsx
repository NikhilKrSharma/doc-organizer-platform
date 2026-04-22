import React, { useState } from 'react';
import { Trash2, RotateCcw, X, AlertTriangle, Calendar, FileText, Image } from 'lucide-react';
import { useDocuments } from '../../contexts/DocumentContext';

export const RecycleBin: React.FC = () => {
  const { documents, restoreDocument, permanentlyDeleteDocument } = useDocuments();
  const [showConfirmDialog, setShowConfirmDialog] = useState<string | null>(null);

  const deletedDocuments = documents.filter(doc => doc.isDeleted);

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
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getDaysUntilPermanentDeletion = (deletedAt: Date): number => {
    const now = new Date();
    const deletionDate = new Date(deletedAt.getTime() + 30 * 24 * 60 * 60 * 1000);
    const diffTime = deletionDate.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleRestore = (documentId: string) => {
    restoreDocument(documentId);
  };

  const handlePermanentDelete = (documentId: string) => {
    permanentlyDeleteDocument(documentId);
    setShowConfirmDialog(null);
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Trash2 className="h-8 w-8 text-red-600" />
          <h1 className="text-2xl font-bold text-gray-900">Recycle Bin</h1>
        </div>
        <p className="text-gray-600">
          Deleted documents are kept for 30 days before being permanently removed.
        </p>
      </div>

      {deletedDocuments.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Trash2 className="h-12 w-12 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Recycle bin is empty</h3>
          <p className="text-gray-500">
            Deleted documents will appear here and be automatically removed after 30 days.
          </p>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Deleted Documents ({deletedDocuments.length})
              </h2>
              <div className="flex items-center space-x-2 text-sm text-orange-600">
                <AlertTriangle className="h-4 w-4" />
                <span>Auto-delete after 30 days</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {deletedDocuments.map((document) => {
              const daysLeft = getDaysUntilPermanentDeletion(document.deletedAt!);
              const isExpiringSoon = daysLeft <= 7;

              return (
                <div key={document.id} className="p-6 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      {document.thumbnailUrl ? (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden opacity-60">
                          <img
                            src={document.thumbnailUrl}
                            alt={document.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center opacity-60">
                          {document.type === 'pdf' ? (
                            <FileText className="h-8 w-8 text-red-500" />
                          ) : (
                            <Image className="h-8 w-8 text-green-500" />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Document Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm truncate mb-1">
                        {document.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-2">
                        {formatFileSize(document.size)} • Deleted on {formatDate(document.deletedAt!)}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-xs">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className={`${isExpiringSoon ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                            {daysLeft > 0 
                              ? `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left`
                              : 'Expires today'
                            }
                          </span>
                        </div>
                        {isExpiringSoon && (
                          <div className="flex items-center space-x-1 text-red-600">
                            <AlertTriangle className="h-3 w-3" />
                            <span className="font-medium">Expiring soon</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleRestore(document.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 hover:scale-105 transition-all duration-300 text-sm shadow-md"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Restore</span>
                      </button>
                      <button
                        onClick={() => setShowConfirmDialog(document.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-300 text-sm shadow-md"
                      >
                        <X className="h-4 w-4" />
                        <span>Delete Forever</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-xl max-w-md w-full border border-white/20">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Permanently Delete Document</h3>
                  <p className="text-sm text-gray-600">This action cannot be undone</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">
                Are you sure you want to permanently delete this document? This action cannot be reversed.
              </p>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowConfirmDialog(null)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handlePermanentDelete(showConfirmDialog)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete Forever
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};