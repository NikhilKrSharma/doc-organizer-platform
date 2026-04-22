import React, { useState } from 'react';
import { Search, Filter, Plus, Tag, Grid3X3, List, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { DocumentCard } from './DocumentCard';
import { DocumentListItem } from './DocumentListItem';
import { UploadModal } from './UploadModal';
import { useDocuments } from '../../contexts/DocumentContext';

type SortField = 'name' | 'date' | 'size' | 'type';
type SortOrder = 'asc' | 'desc';

export const DocumentGrid: React.FC = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const { documents } = useDocuments();

  // Filter out deleted documents for main view
  const activeDocuments = documents.filter(doc => !doc.isDeleted);

  const filteredDocuments = activeDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTag = !selectedTag || doc.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  // Sort documents
  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case 'name':
        comparison = a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        break;
      case 'date':
        comparison = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        break;
      case 'size':
        comparison = a.size - b.size;
        break;
      case 'type':
        comparison = a.type.localeCompare(b.type);
        break;
      default:
        comparison = 0;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const allTags = Array.from(new Set(activeDocuments.flatMap(doc => doc.tags)));

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4" />;
    }
    return sortOrder === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />;
  };

  return (
    <>
      <div className="relative">
        {/* Header Section with Glass Effect */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                {/* Hide title and subtitle on mobile (sm and below), show on larger screens */}
                <h1 className="text-3xl font-bold text-gray-900 mb-2 hidden sm:block">My Documents</h1>
                <p className="text-gray-600 hidden sm:block">Manage and organize your secure documents</p>
              </div>
              <div className="flex items-center space-x-3">
                {/* View Toggle */}
                <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-lg p-1 border border-white/30 shadow-sm">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all duration-200 ${
                      viewMode === 'grid'
                        ? 'bg-blue-600 text-white shadow-md scale-105'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                    title="Grid view"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all duration-200 ${
                      viewMode === 'list'
                        ? 'bg-blue-600 text-white shadow-md scale-105'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                    title="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
                
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105 transform"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">Upload</span>
                </button>
              </div>
            </div>

            {/* Search, Filter, and Sort Section */}
            <div className="flex flex-col gap-4">
              {/* First Row: Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search documents..."
                    className="w-full pl-12 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all duration-200 hover:bg-white/90"
                  />
                </div>
                
                <div className="relative">
                  <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="pl-12 pr-8 py-3 bg-white/80 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none min-w-48 shadow-sm transition-all duration-200 hover:bg-white/90 hover:border-blue-300 hover:scale-105"
                  >
                    <option value="">All tags</option>
                    {allTags.map(tag => (
                      <option key={tag} value={tag}>{tag}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Second Row: Sort Options */}
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-700 flex items-center py-2">
                  Sort by:
                </span>
                <button
                  onClick={() => handleSort('name')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    sortField === 'name'
                      ? 'bg-blue-600 text-white shadow-md scale-105'
                      : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }`}
                >
                  <span>Name</span>
                  {getSortIcon('name')}
                </button>
                <button
                  onClick={() => handleSort('date')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    sortField === 'date'
                      ? 'bg-blue-600 text-white shadow-md scale-105'
                      : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }`}
                >
                  <span>Date</span>
                  {getSortIcon('date')}
                </button>
                <button
                  onClick={() => handleSort('size')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    sortField === 'size'
                      ? 'bg-blue-600 text-white shadow-md scale-105'
                      : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }`}
                >
                  <span>Size</span>
                  {getSortIcon('size')}
                </button>
                <button
                  onClick={() => handleSort('type')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    sortField === 'type'
                      ? 'bg-blue-600 text-white shadow-md scale-105'
                      : 'bg-white/80 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }`}
                >
                  <span>Type</span>
                  {getSortIcon('type')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Documents Section */}
        {sortedDocuments.length === 0 ? (
          <div className="text-center py-16">
            <div className="relative">
              <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/20"></div>
              <div className="relative p-12">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Tag className="h-16 w-16 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {activeDocuments.length === 0 ? 'No documents yet' : 'No documents found'}
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {activeDocuments.length === 0 
                    ? 'Upload your first document to get started with secure document management' 
                    : 'Try adjusting your search or filter criteria to find what you\'re looking for'
                  }
                </p>
                {activeDocuments.length === 0 && (
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform font-medium"
                  >
                    Upload Your First Document
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
          }>
            {sortedDocuments.map(document => (
              viewMode === 'grid' ? (
                <DocumentCard key={document.id} document={document} />
              ) : (
                <DocumentListItem key={document.id} document={document} />
              )
            ))}
          </div>
        )}
      </div>

      {showUploadModal && (
        <UploadModal onClose={() => setShowUploadModal(false)} />
      )}
    </>
  );
};