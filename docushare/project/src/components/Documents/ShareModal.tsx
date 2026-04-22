import React, { useState } from 'react';
import { X, Copy, Check, Mail, MessageCircle, Calendar, Eye, Edit } from 'lucide-react';
import { Document } from '../../types';
import { useDocuments } from '../../contexts/DocumentContext';

interface ShareModalProps {
  document: Document;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ document, onClose }) => {
  const [accessType, setAccessType] = useState<'view' | 'view-once' | 'edit'>('view');
  const [expirationDays, setExpirationDays] = useState<number | null>(null);
  const [maxViews, setMaxViews] = useState<number | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const { shareDocument } = useDocuments();

  const handleCreateShareLink = () => {
    const settings = {
      documentId: document.id,
      accessType,
      ...(expirationDays && { expiresAt: new Date(Date.now() + expirationDays * 24 * 60 * 60 * 1000) }),
      ...(maxViews && { maxViews }),
    };

    const url = shareDocument(document.id, settings);
    setShareUrl(url);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL');
    }
  };

  const handleShareViaEmail = () => {
    const subject = `Document shared: ${document.name}`;
    const body = `I've shared a document with you: ${document.name}\n\nAccess it here: ${shareUrl}`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const handleShareViaWhatsApp = () => {
    const message = `Document shared: ${document.name}\n${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Share Document</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Document</h3>
            <p className="text-sm text-gray-600">{document.name}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Access Type</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="view"
                  checked={accessType === 'view'}
                  onChange={(e) => setAccessType(e.target.value as 'view')}
                  className="mr-3"
                />
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-sm">View Only</span>
                </div>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="view-once"
                  checked={accessType === 'view-once'}
                  onChange={(e) => setAccessType(e.target.value as 'view-once')}
                  className="mr-3"
                />
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-2 text-orange-500" />
                  <span className="text-sm">View Once</span>
                </div>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="edit"
                  checked={accessType === 'edit'}
                  onChange={(e) => setAccessType(e.target.value as 'edit')}
                  className="mr-3"
                />
                <div className="flex items-center">
                  <Edit className="h-4 w-4 mr-2 text-green-500" />
                  <span className="text-sm">Edit Access</span>
                </div>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Expiration (Optional)</h3>
            <div className="flex items-center space-x-3">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select
                value={expirationDays || ''}
                onChange={(e) => setExpirationDays(e.target.value ? Number(e.target.value) : null)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">No expiration</option>
                <option value="1">1 day</option>
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="90">90 days</option>
              </select>
            </div>
          </div>

          {accessType === 'view-once' && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Max Views</h3>
              <input
                type="number"
                min="1"
                max="100"
                value={maxViews || ''}
                onChange={(e) => setMaxViews(e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter max views"
              />
            </div>
          )}

          {!shareUrl ? (
            <button
              onClick={handleCreateShareLink}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Share Link
            </button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
                <button
                  onClick={handleCopyUrl}
                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={handleShareViaEmail}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </button>
                <button
                  onClick={handleShareViaWhatsApp}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};