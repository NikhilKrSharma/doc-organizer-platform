import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { useDocuments } from '../../contexts/DocumentContext';
import { useAuth } from '../../contexts/AuthContext';

interface UploadModalProps {
  onClose: () => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [tags, setTags] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addDocument } = useDocuments();
  const { user } = useAuth();

  const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB in bytes
  const MAX_TAG_LENGTH = 10;

  const validateFile = (file: File): string | null => {
    if (file.size > MAX_FILE_SIZE) {
      return `File "${file.name}" is too large. Maximum size is 25MB.`;
    }
    if (!file.type.match(/^(application\/pdf|image\/.*)$/)) {
      return `File "${file.name}" is not supported. Only PDF and image files are allowed.`;
    }
    return null;
  };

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

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError('');
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    
    // Validate each file
    for (const file of droppedFiles) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
    }
    
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setError('');
      const selectedFiles = Array.from(e.target.files);
      
      // Validate each file
      for (const file of selectedFiles) {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          return;
        }
      }
      
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setError('');
  };

  const createImagePreview = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async () => {
    if (files.length === 0 || !user) return;

    // Validate tags before upload
    const tagValidationError = validateTags(tags);
    if (tagValidationError) {
      setError(tagValidationError);
      return;
    }

    setUploading(true);
    setError('');
    
    // Process each file
    for (const file of files) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let thumbnailUrl = '';
      let documentUrl = '';
      
      if (file.type.startsWith('image/')) {
        // For images, create a preview URL and use it as both thumbnail and document URL
        thumbnailUrl = await createImagePreview(file);
        documentUrl = thumbnailUrl;
      } else {
        // For PDFs, use placeholder images
        thumbnailUrl = 'https://images.pexels.com/photos/6663250/pexels-photo-6663250.jpeg?w=200&h=200&fit=crop';
        documentUrl = 'https://images.pexels.com/photos/6663250/pexels-photo-6663250.jpeg';
      }
      
      // Process tags - filter and validate
      const processedTags = tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0 && tag.length <= MAX_TAG_LENGTH && /^[a-zA-Z0-9]+$/.test(tag));
      
      addDocument({
        name: file.name,
        type: file.type === 'application/pdf' ? 'pdf' : 'image',
        mimeType: file.type,
        size: file.size,
        url: documentUrl,
        thumbnailUrl: thumbnailUrl,
        tags: processedTags,
        extractedText: file.type.startsWith('image/') 
          ? `Sample extracted text from ${file.name}...` 
          : `Sample extracted text from ${file.name}...`,
        uploadedBy: user.id,
      });
    }
    
    setUploading(false);
    onClose();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Upload Documents</h2>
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

          {/* Upload Section - Only show if no files selected */}
          {files.length === 0 && (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors mb-6 ${
                dragActive
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">
                Drop files here or click to upload
              </p>
              <p className="text-sm text-gray-500 mb-2">
                Supports PDF and image files (JPG, PNG, GIF)
              </p>
              <p className="text-xs text-gray-400 mb-4">
                Maximum file size: 25MB
              </p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Choose Files
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          )}

          {files.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Selected Files</h3>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Add More Files
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {file.type === 'application/pdf' ? (
                        <FileText className="h-5 w-5 text-red-500" />
                      ) : (
                        <ImageIcon className="h-5 w-5 text-green-500" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900 truncate max-w-64">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          )}

          <div className="mb-6">
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
              Tags (comma-separated)
            </label>
            <input
              id="tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="work, important, invoice"
            />
            <p className="text-xs text-gray-500 mt-1">
              Max {MAX_TAG_LENGTH} characters per tag. Only letters and numbers allowed. No spaces or special characters.
            </p>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={files.length === 0 || uploading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : `Upload ${files.length} file${files.length !== 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};