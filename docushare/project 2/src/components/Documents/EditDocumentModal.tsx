import React, { useState } from 'react';
import { X, FileText, Image as ImageIcon, Save, Tag, AlertCircle } from 'lucide-react';
import { Document } from '../../types';
import { useDocuments } from '../../contexts/DocumentContext';

interface EditDocumentModalProps {
  document: Document;
  onClose: () => void;
}

export const EditDocumentModal: React.FC<EditDocumentModalProps> = ({ document, onClose }) => {
  const [name, setName] = useState(document.name);
  const [tags, setTags] = useState(document.tags.join(', '));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>('');
  const { updateDocument } = useDocuments();

  const MAX_TAG_LENGTH = 10;

  const validateTags = (tagString: string): string | null => {
    if (!tagString.trim()) return null;
    
    const tagList = tagString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    for (const tag of tagList) {
      if (tag.length > MAX_TAG_LENGTH) {
        return `Tag "${tag}" is too long. Maximum length is ${MAX_TAG_LENGTH} characters.`;
      }
      if (!/^[a-zA-Z0-9]+$/.test(tag)) {
        return `Tag "${tag}" contains invalid characters. Only letters and numbers are allowed.`;
      }
    }
    return null;
  };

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

  const handleSave = async () => {
    setError('');
    
    // Validate tags
    const tagValidationError = validateTags(tags);
    if (tagValidationError) {
      setError(tagValidationError);
      return;
    }

    setSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Process tags - filter and validate
    const newTags = tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0 && tag.length <= MAX_TAG_LENGTH && /^[a-zA-Z0-9]+$/.test(tag));
    
    updateDocument(document.id, {
      name: name.trim(),
      tags: newTags,
    });
    
    setSaving(false);
    onClose();
  };

  const handleCancel = () => {
    setName(document.name);
    setTags(document.tags.join(', '));
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Edit Document</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Document Preview */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {document.thumbnailUrl ? (
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={document.thumbnailUrl}
                      alt={document.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    {document.type === 'pdf' ? (
                      <FileText className="h-8 w-8 text-red-500" />
                    ) : (
                      <ImageIcon className="h-8 w-8 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Original: {document.name}</p>
                <p className="text-xs text-gray-500">
                  {document.type.toUpperCase()} • {formatFileSize(document.size)}
                </p>
                <p className="text-xs text-gray-500">
                  Uploaded: {formatDate(document.uploadedAt)}
                </p>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="space-y-6">
            <div>
              <label htmlFor="documentName" className="block text-sm font-medium text-gray-700 mb-2">
                Document Name
              </label>
              <input
                id="documentName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter document name"
              />
            </div>

            <div>
              <label htmlFor="documentTags" className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma-separated)
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="documentTags"
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="work, important, invoice"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Max {MAX_TAG_LENGTH} characters per tag. Only letters and numbers allowed. No spaces or special characters.
              </p>
            </div>

            {/* Current Tags Preview */}
            {tags.trim() && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tag Preview
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags
                    .split(',')
                    .map(tag => tag.trim())
                    .filter(tag => tag.length > 0)
                    .map((tag, index) => {
                      const isValid = tag.length <= MAX_TAG_LENGTH && /^[a-zA-Z0-9]+$/.test(tag);
                      return (
                        <span
                          key={index}
                          className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                            isValid 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                          {!isValid && <X className="h-3 w-3 ml-1" />}
                        </span>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleCancel}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !name.trim()}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};